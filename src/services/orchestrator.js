import fs from 'fs';
import path from 'path';

const schemesPath = path.resolve('data/schemes.json');
const schemesData = JSON.parse(fs.readFileSync(schemesPath, 'utf-8'));
const getSchemeById = (id) => schemesData.find(s => s.scheme_id === id);

// --- i18n: LANGUAGE DICTIONARIES ---
const UI = {
  en: {
    welcome: "👋 *Welcome to the Digital Welfare Assistant!*\n\n👉 *Reply with a NUMBER to select your category:*\n\n",
    invalidMenu: "⚠️ *Invalid choice.* Please reply with a valid number from the menu.\n\n",
    goBack: "\nType *0* to go back to the Main Menu.",
    selected: "✅ You selected:",
    startCheck: "Let's check if you are eligible. I will ask you a few quick questions.\n\n",
    invalidAnswer: "⚠️ I didn't understand that.",
    notEligible: "❌ *Not Eligible*\nBased on your answers, you do not meet the government criteria for this scheme.\n\nType *0* to explore other schemes!",
    congrats: "🎉 *Congratulations! You are ELIGIBLE for*",
    checklistTitle: "\n\n--- 📋 *YOUR SMS DOCUMENT CHECKLIST* ---\n_Please collect these documents:_\n",
    nextStep: "\n📍 *Next Step:* Visit your nearest CSC center or Gram Panchayat with these documents. Type *0* to check another scheme!"
  },
  hi: {
    welcome: "👋 *सरकारी योजना सहायक में आपका स्वागत है!*\n\n👉 *अपना वर्ग चुनने के लिए नंबर लिखकर भेजें:*\n\n",
    invalidMenu: "⚠️ *गलत विकल्प।* कृपया मेनू से सही नंबर चुनें।\n\n",
    goBack: "\nमुख्य मेनू पर वापस जाने के लिए *0* टाइप करें।",
    selected: "✅ आपने चुना है:",
    startCheck: "आइए आपकी पात्रता की जांच करें। मैं आपसे कुछ आसान सवाल पूछूंगा।\n\n",
    invalidAnswer: "⚠️ मुझे यह समझ नहीं आया।",
    notEligible: "❌ *पात्र नहीं हैं*\nआपके उत्तरों के आधार पर, आप इस योजना के सरकारी मानदंडों को पूरा नहीं करते हैं।\n\nअन्य योजनाएं देखने के लिए *0* टाइप करें!",
    congrats: "🎉 *बधाई हो! आप इस योजना के लिए पात्र (ELIGIBLE) हैं:*",
    checklistTitle: "\n\n--- 📋 *आपके दस्तावेज़ों की चेकलिस्ट* ---\n_कृपया ये कागजात तैयार रखें:_\n",
    nextStep: "\n📍 *अगला कदम:* इन दस्तावेज़ों के साथ अपने नजदीकी CSC केंद्र या ग्राम पंचायत जाएं। अन्य योजना जांचने के लिए *0* टाइप करें!"
  }
};

const CATEGORIES = {
  "1": { en: "Agriculture and Farming 🌾", hi: "कृषि और खेती 🌾", schemes: ["SCH001", "SCH010"] },
  "2": { en: "Housing and Shelter 🏠", hi: "आवास और घर 🏠", schemes: ["SCH003"] },
  "3": { en: "Students and Education 🎓", hi: "छात्र और शिक्षा 🎓", schemes: ["SCH009"] },
  "4": { en: "Health and Insurance 🏥", hi: "स्वास्थ्य और बीमा 🏥", schemes: ["SCH002", "SCH007", "SCH008"] },
  "5": { en: "Women and Children 👩‍👧", hi: "महिलाएं और बच्चे 👩‍👧", schemes: ["SCH005", "SCH006"] },
  "6": { en: "Employment 💼", hi: "रोजगार 💼", schemes: ["SCH004"] }
};

const QUESTION_BANK = {
  owns_land: { en: "Do you own agricultural land? (Reply Yes/No) 🌾", hi: "क्या आपके पास खेती योग्य ज़मीन है? (हाँ/नहीं) 🌾" },
  is_govt_employee: { en: "Is anyone in your family a government employee? (Reply Yes/No) 🏢", hi: "क्या आपके परिवार में कोई सरकारी कर्मचारी है? (हाँ/नहीं) 🏢" },
  is_income_tax_payer: { en: "Do you pay income tax? (Reply Yes/No) 💰", hi: "क्या आप इनकम टैक्स देते हैं? (हाँ/नहीं) 💰" },
  is_bpl_or_secc_listed: { en: "Do you have a BPL card or are in the SECC list? (Reply Yes/No) 🪪", hi: "क्या आपके पास BPL कार्ड है? (हाँ/नहीं) 🪪" },
  owns_pucca_house: { en: "Do you already own a pucca (concrete) house? (Reply Yes/No) 🏠", hi: "क्या आपके पास पहले से पक्का मकान है? (हाँ/नहीं) 🏠" },
  max_family_income: { en: "What is your total family annual income? (Reply with a number) 💵", hi: "आपके परिवार की कुल वार्षिक आय कितनी है? (केवल संख्या लिखें) 💵" },
  is_rural_resident: { en: "Do you live in a rural (village) area? (Reply Yes/No) 🏡", hi: "क्या आप ग्रामीण इलाके में रहते हैं? (हाँ/नहीं) 🏡" },
  min_age: { en: "Are you 18 years or older? (Reply Yes/No) 🔞", hi: "क्या आपकी उम्र 18 वर्ष या उससे अधिक है? (हाँ/नहीं) 🔞" },
  willing_to_do_unskilled_manual_work: { en: "Are you willing to do manual labor work? (Reply Yes/No) ⛏️", hi: "क्या आप मजदूरी करने के इच्छुक हैं? (हाँ/नहीं) ⛏️" },
  gender: { en: "Are you female? (Reply Yes/No) 👩", hi: "क्या आप महिला हैं? (हाँ/नहीं) 👩" },
  has_existing_lpg_connection: { en: "Do you already have an LPG gas connection? (Reply Yes/No) 🍳", hi: "क्या आपके पास पहले से गैस कनेक्शन है? (हाँ/नहीं) 🍳" },
  is_bpl_or_specific_category: { en: "Do you belong to BPL or SC/ST category? (Reply Yes/No) 📋", hi: "क्या आप BPL या SC/ST श्रेणी में आते हैं? (हाँ/नहीं) 📋" },
  has_girl_child: { en: "Do you have a daughter? (Reply Yes/No) 👧", hi: "क्या आपकी कोई बेटी है? (हाँ/नहीं) 👧" },
  girl_max_age: { en: "What is the age of your daughter? (Reply with a number) 🎂", hi: "आपकी बेटी की उम्र कितनी है? (केवल संख्या लिखें) 🎂" },
  max_age: { en: "Are you under 50 years of age? (Reply Yes/No) ⏳", hi: "क्या आपकी उम्र 50 वर्ष से कम है? (हाँ/नहीं) ⏳" },
  has_bank_account: { en: "Do you have an active bank account? (Reply Yes/No) 🏦", hi: "क्या आपके पास बैंक खाता है? (हाँ/नहीं) 🏦" },
  is_student: { en: "Are you currently a student? (Reply Yes/No) 🎓", hi: "क्या आप अभी पढ़ाई कर रहे हैं? (हाँ/नहीं) 🎓" },
  is_farmer_or_tenant: { en: "Are you a farmer or tenant farmer? (Reply Yes/No) 🚜", hi: "क्या आप किसान हैं? (हाँ/नहीं) 🚜" }
};

// --- CORE LOGIC ---
function cleanLocalExtraction(paramKey, text) {
  const clean = text.toLowerCase().trim();
  if (['min_age', 'max_age', 'is_student', 'is_farmer_or_tenant', 'has_bank_account', 'has_girl_child', 'is_bpl_or_specific_category', 'has_existing_lpg_connection', 'gender', 'willing_to_do_unskilled_manual_work', 'is_rural_resident', 'owns_pucca_house', 'is_bpl_or_secc_listed', 'is_income_tax_payer', 'is_govt_employee', 'owns_land'].includes(paramKey)) {
    if (['yes', 'haa', 'haan', 'y', 'हाँ', 'हा', '1'].some(k => clean === k || clean.includes(k))) {
      if (paramKey === 'gender') return { matched: true, value: "Female" };
      return { matched: true, value: true };
    }
    if (['no', 'nahi', 'na', 'n', 'नहीं', '0'].some(k => clean === k || clean.includes(k))) return { matched: true, value: false };
  }
  if (paramKey === 'max_family_income' || paramKey === 'girl_max_age') {
    const numbers = clean.match(/\d+/);
    if (numbers) return { matched: true, value: parseInt(numbers[0], 10) };
  }
  return { matched: false, value: null };
}

function generateMainMenu(lang) {
  let menu = UI[lang].welcome;
  for (const [key, value] of Object.entries(CATEGORIES)) {
    menu += `*${key}*. ${value[lang]}\n`;
  }
  return menu;
}

export async function processUserMessage(session, userMessage) {
  const cleanMessage = userMessage.trim().toLowerCase();

  // HARD RESET: Starts over and asks for language
  const resetKeywords = ['hi', 'hii', 'hello', 'hey', 'reset', 'start', 'language'];
  if (resetKeywords.includes(cleanMessage) || !session.stage) {
    session.stage = 'LANGUAGE_SELECT';
    session.language = 'en'; // Default fallback
    session.answers = {};
    session.pendingParam = null;
    session.matchedSchemes = [];
    return "🌐 *Welcome! Please select your language:*\n🌐 *कृपया अपनी भाषा चुनें:*\n\n*1*. English\n*2*. हिंदी (Hindi)";
  }

  // STAGE 0: LANGUAGE SELECTOR
  if (session.stage === 'LANGUAGE_SELECT') {
    if (cleanMessage === '1' || cleanMessage === 'english') session.language = 'en';
    else if (cleanMessage === '2' || cleanMessage === 'hindi' || cleanMessage === 'हिंदी') session.language = 'hi';
    else return "⚠️ Please reply with 1 for English, or 2 for Hindi.";

    session.stage = 'CATEGORY_SELECT';
    return generateMainMenu(session.language);
  }

  const lang = session.language; // Shorthand for active language

  // SOFT RESET: Goes back to categories without asking language
  if (cleanMessage === '0' || cleanMessage === 'menu') {
    session.stage = 'CATEGORY_SELECT';
    session.answers = {};
    session.pendingParam = null;
    session.matchedSchemes = [];
    return generateMainMenu(lang);
  }

  // STAGE 1: CATEGORY SELECTION
  if (session.stage === 'CATEGORY_SELECT') {
    if (CATEGORIES[cleanMessage]) {
      session.currentCategory = CATEGORIES[cleanMessage];
      session.stage = 'SCHEME_SELECT';
      
      let schemeMenu = `📑 *${session.currentCategory[lang]}*\n\n${UI[lang].welcome.split('\n\n')[1]}\n\n`;
      session.currentCategory.schemes.forEach((schemeId, index) => {
        const scheme = getSchemeById(schemeId);
        schemeMenu += `*${index + 1}*. ${lang === 'en' ? scheme.name_en : scheme.name_hi}\n`;
      });
      return schemeMenu + UI[lang].goBack;
    } else {
      return UI[lang].invalidMenu + generateMainMenu(lang);
    }
  }

  // STAGE 2: SCHEME SELECTION
  if (session.stage === 'SCHEME_SELECT') {
    const schemeIndex = parseInt(cleanMessage, 10) - 1;
    const schemeIds = session.currentCategory.schemes;

    if (!isNaN(schemeIndex) && schemeIndex >= 0 && schemeIndex < schemeIds.length) {
      const selectedScheme = getSchemeById(schemeIds[schemeIndex]);
      session.matchedSchemes = [selectedScheme];
      session.currentSchemeIndex = 0;
      session.stage = 'SCREENING';
      
      const schemeName = lang === 'en' ? selectedScheme.name_en : selectedScheme.name_hi;
      return `${UI[lang].selected} *${schemeName}*.\n${UI[lang].startCheck}` + await processUserMessage(session, '_start_screening_');
    } else {
      let errorMenu = UI[lang].invalidMenu;
      session.currentCategory.schemes.forEach((schemeId, index) => {
        const scheme = getSchemeById(schemeId);
        errorMenu += `*${index + 1}*. ${lang === 'en' ? scheme.name_en : scheme.name_hi}\n`;
      });
      return errorMenu + UI[lang].goBack;
    }
  }

  // STAGE 3: SCREENING
  if (session.stage === 'SCREENING') {
    const currentScheme = session.matchedSchemes[0];
    
    if (session.pendingParam && cleanMessage !== '_start_screening_') {
      const localExtract = cleanLocalExtraction(session.pendingParam, userMessage);
      if (localExtract.matched) {
        session.answers[session.pendingParam] = localExtract.value;
        session.pendingParam = null;
      } else {
        return `${UI[lang].invalidAnswer} ${QUESTION_BANK[session.pendingParam][lang]}`;
      }
    }

    const rules = currentScheme.eligibility_parameters;
    for (const key of Object.keys(rules)) {
      if (session.answers[key] === undefined) {
        session.pendingParam = key;
        return `📋 ${QUESTION_BANK[key][lang]}`;
      }
    }

    let isEligible = true;
    for (const [key, requiredValue] of Object.entries(rules)) {
      const userValue = session.answers[key];
      if (typeof requiredValue === 'boolean' && userValue !== requiredValue) isEligible = false;
      else if (key === 'gender' && userValue !== requiredValue) isEligible = false;
      else if (key === 'max_family_income' && Number(userValue) > requiredValue) isEligible = false;
      else if (key === 'girl_max_age' && Number(userValue) > requiredValue) isEligible = false;
    }

    session.stage = 'COMPLETED';
    if (isEligible) {
      const schemeName = lang === 'en' ? currentScheme.name_en : currentScheme.name_hi;
      const docsArray = lang === 'en' ? currentScheme.documents_required_en : currentScheme.documents_required_hi;
      
      // CREATE THE SMS-ABLE CHECKLIST
      const checklist = docsArray.map(doc => `✔️ ${doc}`).join('\n');
      
      return `${UI[lang].congrats} *${schemeName}*! \n${UI[lang].checklistTitle}${checklist}\n${UI[lang].nextStep}`;
    } else {
      return UI[lang].notEligible;
    }
  }

  if (session.stage === 'COMPLETED') {
    return UI[lang].goBack;
  }
}