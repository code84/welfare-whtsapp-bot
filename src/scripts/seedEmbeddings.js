import fs from 'fs';
import path from 'path';
import { getEmbedding } from '../services/vectorStore.js';

const SCHEMES_FILE = path.resolve('data/schemes.json');
const OUTPUT_FILE = path.resolve('data/vector_store.json');

async function seed() {
  console.log('🚀 Starting embedding generation for scheme database...');

  if (!fs.existsSync(SCHEMES_FILE)) {
    console.error('❌ Error: data/schemes.json file not found!');
    return;
  }

  const schemes = JSON.parse(fs.readFileSync(SCHEMES_FILE, 'utf-8'));
  const vectorStore = [];

  for (const scheme of schemes) {
    console.log(`📦 Processing: ${scheme.name_en}`);

    // Combine parameters, descriptions, and rules into a dense text block for semantic indexing
    const searchableText = `
      Scheme ID: ${scheme.scheme_id}
      Name English: ${scheme.name_en}
      Name Hindi: ${scheme.name_hi}
      Description English: ${scheme.description_en}
      Description Hindi: ${scheme.description_hi}
      Required Documents English: ${scheme.documents_required_en.join(', ')}
      Required Documents Hindi: ${scheme.documents_required_hi.join(', ')}
      Rules: ${JSON.stringify(scheme.eligibility_parameters)}
    `.trim();

    try {
      const embedding = await getEmbedding(searchableText);
      vectorStore.push({
        scheme_id: scheme.scheme_id,
        scheme: scheme,
        embedding: embedding
      });
      // Sleep slightly to respect rate limits during setup
      await new Promise(resolve => setTimeout(resolve, 400));
    } catch (err) {
      console.error(`❌ Failed to process ${scheme.name_en}:`, err.message);
    }
  }

  fs.writeFileSync(OUTPUT_FILE, JSON.stringify(vectorStore, null, 2));
  console.log(`\n✨ Success! Local vector database built and saved to: ${OUTPUT_FILE}`);
}

seed();