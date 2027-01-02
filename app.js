/* =====================================================================
   HisaabOS v2 — Smart Khata, Inline Quick Party, Scroll-Safe Modal, UPPERCASE Units
   Pure Vanilla JS • Zero External Dependencies • 100% Client-Side Private
   ===================================================================== */
(function () {
  "use strict";

  const DATA_KEY = "hisaabos_data_v1";
  const THEME_KEY = "hisaabos_theme_v1";
  const LANG_KEY = "hisaabos_lang_v1";
  const MASK_KEY = "hisaabos_mask_v1";

  /* ---------- RELATIONS & CONSTANTS ---------- */
  const RELATIONS = [
    { id: "customer",   color: "#2563eb", en: "Customer",      hi: "ग्राहक",          hinglish: "Customer" },
    { id: "supplier",   color: "#7c3aed", en: "Supplier",      hi: "सप्लायर / थोक",   hinglish: "Supplier" },
    { id: "shopkeeper", color: "#d97706", en: "Shopkeeper",    hi: "दुकानदार",        hinglish: "Shopkeeper" },
    { id: "friend",     color: "#059669", en: "Friend/Family", hi: "दोस्त / परिवार",  hinglish: "Dost / Family" },
    { id: "staff",      color: "#4f46e5", en: "Staff",         hi: "स्टाफ",           hinglish: "Staff" },
    { id: "other",      color: "#475569", en: "Other",         hi: "अन्य / किराया",   hinglish: "Other / Rent" }
  ];

  const UNITS = ["PC", "KG", "G", "ML", "L", "PKT", "BOX", "DOZEN", "BAG", "SET", "MTR", "BTL"];

  const ACRONYMS = new Set([
    "UPI", "GST", "GSTIN", "EMI", "PDF", "ATM", "MRP", "COD", "SMS",
    "OTP", "PAN", "ID", "PIN", "RO", "TV", "AC", "LED", "A4", "HD",
    "NEFT", "IMPS", "RTGS", "IFSC", "NOC", "B2B", "B2C"
  ]);

  /* ---------- FULL MULTILINGUAL DICTIONARY (EN / HI / HINGLISH) ---------- */
  const I18N = {
    en: {
      brandSub: "Smart Khata & Ledger",
      installApp: "App",
      navHome: "Overview",
      navLedger: "Daybook",
      navInsights: "Analytics",
      navSettings: "Settings",
      btnNewEntry: "New Entry",
      btnAddParty: "+ Party",
      heroNetLbl: "Net Balance Position",
      metricGet: "To Receive (Lena)",
      metricGive: "To Pay (Dena)",
      smartTitle: "Smart Voice / Text Entry",
      smartParse: "Parse",
      smartPh: "e.g. Raju ko 500 diya • 2 PKT biscuit 40",
      viewAll: "View",
      sortRecent: "Recent",
      sortHigh: "Highest Due",
      sortOld: "Oldest Unpaid",
      sortName: "Name A–Z",
      secParties: "Accounts & Contacts",
      lblTotalGave: "Total Gave",
      lblTotalGot: "Total Got",
      actCall: "Call",
      actRemind: "Remind",
      actSettle: "Settle",
      actStatement: "Statement",
      fltAll: "All",
      fltGave: "Gave",
      fltGot: "Got",
      fltItems: "Itemized Bills",
      fltPhoto: "With Photo",
      ledgerTitle: "Daybook & All Entries",
      ledgerSub: "Every single cash, UPI, bank & itemized bill across all parties.",
      lblMonthGave: "Total Gave",
      lblMonthGot: "Total Got",
      lblEntries: "Entries",
      anTitle: "Insights & Due Tracker",
      anSub: "Cash flow trends, relation breakdown, overdue alerts & interest helper.",
      anChartTitle: "6-Month Flow (Gave vs Got)",
      anRelTitle: "Balance by Relation",
      anDueTitle: "Upcoming & Overdue Dues",
      anTopGet: "Top To Receive",
      anTopGive: "Top To Pay",
      anCalcTitle: "Quick Interest (Byaj) Helper",
      lblPrincipal: "Principal (₹)",
      lblRate: "Rate (% / Month)",
      lblMonths: "Months",
      setTitle: "Settings, Security & Vault",
      setSub: "Business details, App Lock password, auto-capitalization, language & backups.",
      secBiz: "Business / Personal Header",
      lblBizName: "Shop / Business / Your Name",
      lblBizPhone: "Mobile / WhatsApp",
      lblBizUpi: "UPI ID (For Payment Slips)",
      lblBizGst: "GSTIN / Reg No. (Optional)",
      lblBizAddr: "Address (Optional)",
      btnUploadQr: "Upload UPI QR",
      btnRemove: "Remove",
      btnSaveBiz: "Save Profile",
      secPref: "Smart Preferences",
      prefCapTitle: "Auto-Capitalize Every Word",
      prefCapSub: "Automatically capitalizes the first letter of each word when typing or speaking (e.g. \"raju dost\" → \"Raju Dost\").",
      prefLangTitle: "App & Slip Language",
      prefLangSub: "UI, Voice mic & WhatsApp slips follow this language while preserving your saved text.",
      secSecurity: "Password & App Lock",
      secLockDesc: "Protect your private Khata with a hashed password or PIN stored locally on this device (never uploaded).",
      btnSetPass: "Enable Password Lock",
      btnChangePass: "Change Password",
      btnDisablePass: "Turn Off Lock",
      secData: "Data & Backup",
      btnBackupJson: "Download Full Backup (JSON)",
      btnRestoreJson: "Restore Backup (JSON)",
      btnExportCsv: "Export All Entries (CSV / Excel)",
      btnLoadDemo: "Load Sample Khata Data",
      btnShareApp: "Share HisaabOS",
      btnResetAll: "Reset / Delete All Data",
      secAbout: "About & Ecosystem",
      accPrivacyTitle: "Privacy & Important Note",
      accP1: "All accounts, itemized bills, photos, passwords (salted SHA-256 hash) & signatures stay strictly on your device.",
      accP2: "Download a JSON backup regularly before clearing browser data or switching phones.",
      accP3: "Voice recognition works best in Chrome/Edge with internet; Smart Text typing works offline too.",
      btnGave: "You Gave",
      btnGot: "You Got",
      lblPartyName: "Full Name *",
      lblRelation: "Who Is This? (Relation) *",
      lblPhone: "WhatsApp / Phone",
      lblCreditLimit: "Credit Limit (₹)",
      lblAddress: "Shop / Area / Note",
      btnDelete: "Delete",
      btnCancel: "Cancel",
      btnSaveParty: "Save Party",
      dirGaveFull: "I Gave (To Receive)",
      dirGotFull: "I Got (To Pay / Recd)",
      lblParty: "Party / Contact *",
      quickPartyTitle: "No party yet — add directly here:",
      quickPartyBtn: "Add & Select",
      quickPartyMore: "Full Form (Phone/Limit)",
      modeQuick: "Quick Amount",
      modeItems: "Itemized Bill (Samaan)",
      lblAmount: "Amount (₹) *",
      lblItemsList: "Items / Samaan List",
      lblDiscount: "Discount (₹)",
      lblGst: "GST / Tax (%)",
      lblDate: "Date *",
      lblMode: "Payment Mode",
      lblDueDate: "Due / Return Date",
      lblBillPhoto: "Bill / Slip Photo",
      lblNote: "Details / Remark (Auto Title-Case)",
      btnSaveEntry: "Save Entry",
      stmtTitle: "Account Statement",
      lockTitle: "HisaabOS Locked",
      lockSub: "Enter your password or PIN to unlock your private ledger.",
      lockUnlockBtn: "Unlock Vault",
      lockHintBtn: "Show Hint",
      lblOldPass: "Current Password / PIN *",
      lblNewPass: "New Password / PIN (min 4 chars) *",
      lblConfirmPass: "Confirm Password / PIN *",
      lblPassHint: "Memory Hint (Optional)",
      passWarnNote: "Stored as a salted SHA-256 hash on your device. If forgotten, only your hint can help recover access.",
      btnSavePass: "Save Lock",
      toReceive: "To Receive",
      toPay: "To Pay",
      settled: "Settled",
      accounts: "accounts",
      allSettled: "All accounts settled cleanly",
      netGetSub: "Overall you will receive",
      netGiveSub: "Overall you need to pay",
      emptyPartiesTitle: "Start Your Smart Khata",
      emptyPartiesDesc: "Speak or type above, add your first customer/friend/supplier, or load sample data to explore all features.",
      confirmSave: "Confirm & Save",
      editFull: "Edit Details",
      cancel: "Cancel",
      overdueBanner: (n) => `${n} account(s) have overdue payment due date(s)`
    },
    hi: {
      brandSub: "स्मार्ट खाता व बहीखाता",
      installApp: "ऐप",
      navHome: "मुख्य",
      navLedger: "रोज़नामचा",
      navInsights: "रिपोर्ट",
      navSettings: "सेटिंग्स",
      btnNewEntry: "नई एंट्री",
      btnAddParty: "+ पार्टी",
      heroNetLbl: "कुल नेट हिसाब",
      metricGet: "लेना है (आना)",
      metricGive: "देना है (बाकी)",
      smartTitle: "बोलकर या लिखकर स्मार्ट एंट्री",
      smartParse: "समझें",
      smartPh: "जैसे: राजू को 500 दिया • 2 PKT बिस्किट 40",
      viewAll: "देखें",
      sortRecent: "हाल ही का",
      sortHigh: "ज़्यादा बाकी",
      sortOld: "सबसे पुराना बाकी",
      sortName: "नाम A–Z",
      secParties: "सभी खाते व संपर्क",
      lblTotalGave: "कुल दिया",
      lblTotalGot: "कुल लिया",
      actCall: "कॉल",
      actRemind: "रिमाइंडर",
      actSettle: "हिसाब चुकता",
      actStatement: "स्टेटमेंट",
      fltAll: "सभी",
      fltGave: "दिया",
      fltGot: "लिया",
      fltItems: "सामान वाले बिल",
      fltPhoto: "फोटो सहित",
      ledgerTitle: "रोज़नामचा व सभी एंट्री",
      ledgerSub: "हर नकद, UPI, बैंक और सामान-वार बिल का पूरा रिकॉर्ड।",
      lblMonthGave: "कुल दिया",
      lblMonthGot: "कुल लिया",
      lblEntries: "कुल एंट्री",
      anTitle: "रिपोर्ट व बकाया अलर्ट",
      anSub: "कैश फ्लो चार्ट, रिश्ता-वार हिसाब, ड्यू डेट और ब्याज कैलकुलेटर।",
      anChartTitle: "6 महीने का लेन-देन (दिया vs लिया)",
      anRelTitle: "रिश्ते के अनुसार बैलेंस",
      anDueTitle: "आने वाली व बीती ड्यू डेट",
      anTopGet: "सबसे ज़्यादा लेना है",
      anTopGive: "सबसे ज़्यादा देना है",
      anCalcTitle: "झटपट ब्याज कैलकुलेटर",
      lblPrincipal: "मूलधन (₹)",
      lblRate: "ब्याज दर (% / महीना)",
      lblMonths: "महीने",
      setTitle: "सेटिंग्स, पासवर्ड और बैकअप",
      setSub: "दुकान जानकारी, पासवर्ड लॉक, ऑटो कैपिटल, भाषा और डेटा बैकअप।",
      secBiz: "दुकान / व्यक्तिगत हेडर",
      lblBizName: "दुकान / व्यापार / आपका नाम",
      lblBizPhone: "मोबाइल / व्हाट्सएप",
      lblBizUpi: "UPI ID (पर्ची के लिए)",
      lblBizGst: "GSTIN / रजि. नंबर (वैकल्पिक)",
      lblBizAddr: "पता / शहर (वैकल्पिक)",
      btnUploadQr: "UPI QR जोड़ें",
      btnRemove: "हटाएं",
      btnSaveBiz: "प्रोफ़ाइल सेव करें",
      secPref: "स्मार्ट प्राथमिकताएं",
      prefCapTitle: "हर शब्द का पहला अक्षर बड़ा (Capital)",
      prefCapSub: "टाइप या बोलकर लिखते समय हर अंग्रेजी/हिंग्लिश शब्द का पहला अक्षर अपने-आप बड़ा होगा।",
      prefLangTitle: "ऐप व पर्ची की भाषा",
      prefLangSub: "मेनू, माइक और व्हाट्सएप स्लिप इस भाषा में खुलेंगे — आपकी लिखी एंट्री सुरक्षित रहेगी।",
      secSecurity: "पासवर्ड व ऐप लॉक",
      secLockDesc: "अपना निजी खाता सुरक्षित पासवर्ड या पिन से लॉक करें (हैश होकर सिर्फ फोन में सेव रहता है)।",
      btnSetPass: "पासवर्ड लॉक चालू करें",
      btnChangePass: "पासवर्ड बदलें",
      btnDisablePass: "लॉक बंद करें",
      secData: "डेटा व बैकअप",
      btnBackupJson: "पूरा बैकअप डाउनलोड करें (JSON)",
      btnRestoreJson: "बैकअप रीस्टोर करें (JSON)",
      btnExportCsv: "CSV / Excel शीट डाउनलोड करें",
      btnLoadDemo: "सैंपल डेटा लोड करें",
      btnShareApp: "HisaabOS शेयर करें",
      btnResetAll: "पूरा डेटा मिटाएं / रीसेट",
      secAbout: "ऐप जानकारी व प्राइवेसी",
      accPrivacyTitle: "प्राइवेसी व ज़रूरी सूचना",
      accP1: "सभी खाते, बिल, फोटो, पासवर्ड (SHA-256 हैश) और साइन सिर्फ आपके फोन के ब्राउज़र में रहते हैं।",
      accP2: "ब्राउज़र डेटा साफ करने या फोन बदलने से पहले JSON बैकअप ज़रूर सेव कर लें।",
      accP3: "आवाज़ से एंट्री (Mic) ऑनलाइन Chrome/Edge में बेहतर चलती है; स्मार्ट टेक्स्ट ऑफ़लाइन भी चलता है।",
      btnGave: "मैंने दिया",
      btnGot: "मैंने लिया",
      lblPartyName: "पूरा नाम *",
      lblRelation: "ये कौन हैं? (रिश्ता) *",
      lblPhone: "व्हाट्सएप / मोबाइल",
      lblCreditLimit: "उधार लिमिट (₹)",
      lblAddress: "दुकान / पता / नोट",
      btnDelete: "हटाएं",
      btnCancel: "रद्द करें",
      btnSaveParty: "पार्टी सेव करें",
      dirGaveFull: "मैंने दिया (लेना है)",
      dirGotFull: "मैंने लिया (देना है / मिला)",
      lblParty: "पार्टी / संपर्क चुनें *",
      quickPartyTitle: "अभी कोई पार्टी नहीं है — यहीं जोड़ें:",
      quickPartyBtn: "जोड़ें और चुनें",
      quickPartyMore: "पूरा फॉर्म (फोन/लिमिट)",
      modeQuick: "सीधी रकम",
      modeItems: "सामान-वार बिल",
      lblAmount: "रकम (₹) *",
      lblItemsList: "सामान की सूची",
      lblDiscount: "छूट / डिस्काउंट (₹)",
      lblGst: "GST / टैक्स (%)",
      lblDate: "तारीख *",
      lblMode: "पेमेंट माध्यम",
      lblDueDate: "वापसी / ड्यू तारीख",
      lblBillPhoto: "बिल / पर्ची फोटो",
      lblNote: "विवरण / नोट",
      btnSaveEntry: "एंट्री सेव करें",
      stmtTitle: "खाता स्टेटमेंट",
      lockTitle: "HisaabOS लॉक है",
      lockSub: "अपना निजी खाता खोलने के लिए पासवर्ड या पिन डालें।",
      lockUnlockBtn: "खाता खोलें",
      lockHintBtn: "हिंट देखें",
      lblOldPass: "वर्तमान पासवर्ड / पिन *",
      lblNewPass: "नया पासवर्ड / पिन (कम से कम 4) *",
      lblConfirmPass: "पासवर्ड दोबारा लिखें *",
      lblPassHint: "याद रखने का हिंट (वैकल्पिक)",
      passWarnNote: "पासवर्ड आपके फोन में सुरक्षित SHA-256 हैश रूप में सेव होता है।",
      btnSavePass: "लॉक सेव करें",
      toReceive: "लेना है",
      toPay: "देना है",
      settled: "बराबर",
      accounts: "खाते",
      allSettled: "सभी खाते बराबर हैं",
      netGetSub: "कुल मिलाकर आपको लेना है",
      netGiveSub: "कुल मिलाकर आपको देना है",
      emptyPartiesTitle: "अपना स्मार्ट खाता शुरू करें",
      emptyPartiesDesc: "ऊपर माइक दबाकर बोलें, नया ग्राहक/दोस्त जोड़ें, या सैंपल डेटा से ऐप आज़माएं।",
      confirmSave: "पक्का करें व सेव",
      editFull: "पूरा फॉर्म खोलें",
      cancel: "रद्द करें",
      overdueBanner: (n) => `${n} खाते की वापसी तारीख निकल चुकी है`
    },
    hinglish: {
      brandSub: "Smart Khata & Hisaab",
      installApp: "App",
      navHome: "Overview",
      navLedger: "Daybook",
      navInsights: "Reports",
      navSettings: "Settings",
      btnNewEntry: "New Entry",
      btnAddParty: "+ Party",
      heroNetLbl: "Net Balance Hisaab",
      metricGet: "Lena Hai (Aayega)",
      metricGive: "Dena Hai (Baaki)",
      smartTitle: "Bolkar Ya Likhkar Smart Entry",
      smartParse: "Parse",
      smartPh: "e.g. Raju ko 500 diya • 2 PKT biscuit 40",
      viewAll: "Dekho",
      sortRecent: "Recent",
      sortHigh: "Zyada Baaki",
      sortOld: "Sabse Purana",
      sortName: "Name A–Z",
      secParties: "Saare Accounts & Contacts",
      lblTotalGave: "Total Diya",
      lblTotalGot: "Total Liya",
      actCall: "Call",
      actRemind: "Remind",
      actSettle: "Settle",
      actStatement: "Statement",
      fltAll: "Sab",
      fltGave: "Diya",
      fltGot: "Liya",
      fltItems: "Samaan Bills",
      fltPhoto: "Photo Wale",
      ledgerTitle: "Daybook & Saari Entries",
      ledgerSub: "Cash, UPI, bank aur itemized bill ka poora record ek jagah.",
      lblMonthGave: "Total Diya",
      lblMonthGot: "Total Liya",
      lblEntries: "Entries",
      anTitle: "Reports & Due Tracker",
      anSub: "Cash flow graph, relation wise balance, overdue alerts & byaj calc.",
      anChartTitle: "6-Month Flow (Diya vs Liya)",
      anRelTitle: "Relation Wise Balance",
      anDueTitle: "Upcoming & Overdue Dates",
      anTopGet: "Top Lena Hai",
      anTopGive: "Top Dena Hai",
      anCalcTitle: "Quick Interest (Byaj) Calc",
      lblPrincipal: "Amount (₹)",
      lblRate: "Rate (% / Month)",
      lblMonths: "Months",
      setTitle: "Settings, Password & Vault",
      setSub: "Shop details, password lock, auto-capital words, bhasha & backup.",
      secBiz: "Shop / Personal Header",
      lblBizName: "Shop / Business / Aapka Naam",
      lblBizPhone: "Mobile / WhatsApp",
      lblBizUpi: "UPI ID (Slip Ke Liye)",
      lblBizGst: "GSTIN / Reg No. (Optional)",
      lblBizAddr: "Address / City (Optional)",
      btnUploadQr: "Upload UPI QR",
      btnRemove: "Hatao",
      btnSaveBiz: "Profile Save Karo",
      secPref: "Smart Preferences",
      prefCapTitle: "Auto-Capitalize Har Word",
      prefCapSub: "Type ya bolne par har word ka pehla letter automatic Capital ho jayega (jaise \"raju dost\" → \"Raju Dost\").",
      prefLangTitle: "App & Slip Bhasha",
      prefLangSub: "UI, Mic aur WhatsApp slip is bhasha mein save honge — purana text safe rahega.",
      secSecurity: "Password & App Lock",
      secLockDesc: "Apne private khata ko password ya PIN se lock rakho (hashed form mein sirf device par save).",
      btnSetPass: "Password Lock Lagao",
      btnChangePass: "Password Badlo",
      btnDisablePass: "Lock Band Karo",
      secData: "Data & Backup",
      btnBackupJson: "Full Backup Save Karo (JSON)",
      btnRestoreJson: "Backup Restore Karo (JSON)",
      btnExportCsv: "CSV / Excel Export Karo",
      btnLoadDemo: "Sample Data Load Karo",
      btnShareApp: "HisaabOS Share Karo",
      btnResetAll: "Saara Data Reset Karo",
      secAbout: "About & Privacy",
      accPrivacyTitle: "Privacy & Zaroori Note",
      accP1: "Saare accounts, bills, photos, password (SHA-256 hash) aur sign sirf aapke device browser mein safe rehte hain.",
      accP2: "Browser clear karne ya phone badalne se pehle JSON backup zaroor save rakho.",
      accP3: "Voice Mic Chrome/Edge online mein best chalta hai; Smart Text offline bhi kaam karta hai.",
      btnGave: "Maine Diya",
      btnGot: "Maine Liya",
      lblPartyName: "Poora Naam *",
      lblRelation: "Ye Kaun Hain? (Relation) *",
      lblPhone: "WhatsApp / Phone",
      lblCreditLimit: "Udhaar Limit (₹)",
      lblAddress: "Shop / Area / Note",
      btnDelete: "Delete",
      btnCancel: "Cancel",
      btnSaveParty: "Party Save Karo",
      dirGaveFull: "Maine Diya (Lena Hai)",
      dirGotFull: "Maine Liya (Dena / Mila)",
      lblParty: "Party / Contact Chuno *",
      quickPartyTitle: "Abhi koi party nahi — yahin seedha jodo:",
      quickPartyBtn: "Add & Select",
      quickPartyMore: "Full Form (Phone/Limit)",
      modeQuick: "Direct Amount",
      modeItems: "Itemized Bill (Samaan)",
      lblAmount: "Amount (₹) *",
      lblItemsList: "Samaan Ki List",
      lblDiscount: "Discount (₹)",
      lblGst: "GST / Tax (%)",
      lblDate: "Date *",
      lblMode: "Payment Mode",
      lblDueDate: "Due / Return Date",
      lblBillPhoto: "Bill / Slip Photo",
      lblNote: "Details / Remark (Auto Capital)",
      btnSaveEntry: "Entry Save Karo",
      stmtTitle: "Account Statement",
      lockTitle: "HisaabOS Locked Hai",
      lockSub: "Apna private khata kholne ke liye password ya PIN daalo.",
      lockUnlockBtn: "Unlock Karo",
      lockHintBtn: "Hint Dekho",
      lblOldPass: "Purana Password / PIN *",
      lblNewPass: "Naya Password / PIN (min 4) *",
      lblConfirmPass: "Password Confirm Karo *",
      lblPassHint: "Yaad Rakhne Ka Hint (Optional)",
      passWarnNote: "Password salted SHA-256 hash bankar sirf aapke device mein save hota hai.",
      btnSavePass: "Lock Save Karo",
      toReceive: "Lena Hai",
      toPay: "Dena Hai",
      settled: "Clear",
      accounts: "accounts",
      allSettled: "Saare accounts clear hain",
      netGetSub: "Overall aapko lena hai",
      netGiveSub: "Overall aapko dena hai",
      emptyPartiesTitle: "Apna Smart Khata Shuru Karo",
      emptyPartiesDesc: "Upar mic dabakar bolo, pehla dost/customer/supplier jodo, ya sample data se test karo.",
      confirmSave: "Confirm & Save",
      editFull: "Full Form Kholo",
      cancel: "Cancel",
      overdueBanner: (n) => `${n} account(s) ki return due date nikal chuki hai`
    }
  };

  /* ---------- STATE ---------- */
  let state = loadState();
  let activeLang = "en";
  let activeView = "home";
  let activeRelationFilter = "all";
  let activePartyId = null;
  let activePtFilter = "all";
  let activeDaybookMonth = localDateStr().slice(0, 7);
  let activeDaybookDir = "all";
  let txModalDir = "gave";
  let txModalMode = "quick"; // "quick" | "items"
  let txDraftPhoto = "";
  let txEditItems = [];
  let selectedPmRel = "customer";
  let pendingSmartParsed = null;
  let privacyMasked = false;
  let isUnlocked = true;
  let lastActivityAt = Date.now();
  let deferredInstallPrompt = null;
  let recognition = null;
  let isListening = false;
  let listeningTarget = "smart"; // "smart" | "note"

  // Sign pad state
  let activeSignRole = "owner";
  let signDrawing = false;
  let signHasInk = false;
  let signCanvasW = 360;
  let signCanvasH = 180;

  // History modal stack (Android Back button safe)
  const modalStack = [];
  let ignoreNextPop = false;

  /* ---------- HELPERS ---------- */
  const $ = (id) => document.getElementById(id);
  const on = (el, ev, fn) => { if (el) el.addEventListener(ev, fn); };

  function round2(v) {
    const n = Number(v) || 0;
    const r = Math.sign(n) * Math.round((Math.abs(n) + 1e-9) * 100) / 100;
    return Math.abs(r) < 0.004 ? 0 : r;
  }

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function makeId(prefix) {
    return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
  }

  function localDateStr(d = new Date()) {
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }

  function shiftDate(iso, deltaDays) {
    const [y, m, day] = String(iso || localDateStr()).split("-").map(Number);
    const d = new Date(y, (m || 1) - 1, day || 1);
    d.setDate(d.getDate() + deltaDays);
    return localDateStr(d);
  }

  function shiftMonth(ym, delta) {
    const [y, m] = String(ym || localDateStr().slice(0, 7)).split("-").map(Number);
    const d = new Date(y, (m || 1) - 1 + delta, 1);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
  }

  function daysBetween(isoStart, isoEnd) {
    if (!isoStart || !isoEnd) return 0;
    const [y1, m1, d1] = isoStart.split("-").map(Number);
    const [y2, m2, d2] = isoEnd.split("-").map(Number);
    const t1 = new Date(y1, m1 - 1, d1).getTime();
    const t2 = new Date(y2, m2 - 1, d2).getTime();
    return Math.round((t2 - t1) / 86400000);
  }

  function fmtDateIN(iso) {
    if (!iso || typeof iso !== "string") return "";
    const p = iso.split("-");
    return p.length === 3 ? `${p[2]}/${p[1]}/${p[0]}` : iso;
  }

  function fmtMonthLbl(ym, shortMon = false) {
    if (!ym || !/^\d{4}-\d{2}$/.test(ym)) return ym || "";
    const [y, m] = ym.split("-").map(Number);
    return new Date(y, m - 1, 1).toLocaleDateString("en-IN", {
      month: shortMon ? "short" : "long",
      year: "numeric"
    });
  }

  function fmtINR(val) {
    const n = round2(val);
    const abs = Math.abs(n);
    const whole = Math.abs(abs - Math.round(abs)) < 0.005;
    const s = whole
      ? Math.round(abs).toLocaleString("en-IN")
      : abs.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    return (n < -0.004 ? "−₹" : "₹") + s;
  }

  function fmtCompact(val) {
    const n = round2(val);
    const abs = Math.abs(n);
    const sign = n < -0.004 ? "−" : "";
    if (abs >= 10000000) return `${sign}₹${(abs / 10000000).toFixed(1)}Cr`;
    if (abs >= 100000) return `${sign}₹${(abs / 100000).toFixed(1)}L`;
    if (abs >= 1000) return `${sign}₹${(abs / 1000).toFixed(abs >= 10000 ? 0 : 1)}k`;
    return `${sign}₹${Math.round(abs)}`;
  }

  function fmtNum(v) {
    const n = round2(v);
    return Number.isInteger(n) ? String(n) : String(n).replace(/\.?0+$/, "");
  }

  /* ---------- SMART AUTO TITLE-CASE ("First letter of every word Capital") ---------- */
  function toTitleCaseSmart(str) {
    const raw = String(str || "").trim().replace(/\s+/g, " ");
    if (!raw) return "";
    if (state.settings && state.settings.autoCap === false) return raw;

    return raw.split(" ").map((tok) => {
      // Handle leading punctuation like (word or "word
      const m = tok.match(/^([("'\[{]*)(.+?)([)"'\]}.,;:!?/]*)$/);
      if (!m) return tok;
      const [, pre, core, post] = m;
      const up = core.toUpperCase();
      if (ACRONYMS.has(up)) return pre + up + post;
      // Capitalize after hyphen or slash too (e.g., ram-lal -> Ram-Lal)
      const capCore = core.split(/(-)/).map((part) => {
        if (part === "-" || !part) return part;
        const pUp = part.toUpperCase();
        if (ACRONYMS.has(pUp)) return pUp;
        // Only change ASCII Latin letters; keep Devanagari/Unicode intact
        if (/^[a-zA-Z]/.test(part)) {
          return part.charAt(0).toUpperCase() + part.slice(1).toLowerCase();
        }
        return part;
      }).join("");
      return pre + capCore + post;
    }).join(" ");
  }

  function safeImgDataUrl(val) {
    const s = String(val || "");
    return /^data:image\/(png|jpeg|jpg|webp);base64,[A-Za-z0-9+/=]+$/.test(s) ? s : "";
  }

  function initials(name) {
    const parts = String(name || "P").trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return "P";
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  function relObj(relId) {
    return RELATIONS.find((r) => r.id === relId) || RELATIONS[RELATIONS.length - 1];
  }

  function relLabel(relId) {
    const r = relObj(relId);
    return r[activeLang] || r.en;
  }

  function toast(msg) {
    const el = $("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => el.classList.remove("show"), 2600);
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).catch(() => fallbackCopy(text));
    }
    return Promise.resolve(fallbackCopy(text));
  }

  function fallbackCopy(text) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); } catch (_) {}
    document.body.removeChild(ta);
  }

  function waUrl(phone, text) {
    const d = String(phone || "").replace(/\D/g, "");
    let target = "";
    if (d.length === 10) target = "91" + d;
    else if (d.length >= 11 && d.length <= 13) target = d;
    return target
      ? `https://wa.me/${target}?text=${encodeURIComponent(text)}`
      : `https://wa.me/?text=${encodeURIComponent(text)}`;
  }

  /* ---------- CRYPTO HASHING FOR PASSWORD LOCK (Salted SHA-256 + Fallback) ---------- */
  function fallbackHash(str) {
    // Simple deterministic non-reversible hash strictly for file:// contexts without crypto.subtle
    let h1 = 0xdeadbeef ^ str.length, h2 = 0x41c6ce57 ^ str.length;
    for (let i = 0; i < str.length; i++) {
      const ch = str.charCodeAt(i);
      h1 = Math.imul(h1 ^ ch, 2654435761);
      h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return "fb_" + (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(16);
  }

  async function hashPassword(password, salt) {
    const payload = `${salt}::hisaabos::${password}`;
    if (window.crypto && window.crypto.subtle) {
      const buf = new TextEncoder().encode(payload);
      const digest = await window.crypto.subtle.digest("SHA-256", buf);
      return Array.from(new Uint8Array(digest)).map((b) => b.toString(16).padStart(2, "0")).join("");
    }
    return fallbackHash(payload);
  }

  function makeSalt() {
    if (window.crypto && window.crypto.getRandomValues) {
      const arr = new Uint8Array(12);
      window.crypto.getRandomValues(arr);
      return Array.from(arr).map((b) => b.toString(16).padStart(2, "0")).join("");
    }
    return Math.random().toString(36).slice(2) + Date.now().toString(36);
  }

  /* ---------- IMAGE COMPRESSION (Bill Photo & UPI QR) ---------- */
  function compressImageFile(file, maxSide = 900, quality = 0.68) {
    return new Promise((resolve, reject) => {
      if (!file || !file.type.startsWith("image/")) { reject(new Error("Not an image")); return; }
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
          const w = Math.max(1, Math.round(img.width * scale));
          const h = Math.max(1, Math.round(img.height * scale));
          const canvas = document.createElement("canvas");
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext("2d");
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, w, h);
          ctx.drawImage(img, 0, 0, w, h);
          resolve(canvas.toDataURL("image/jpeg", quality));
        };
        img.onerror = reject;
        img.src = String(reader.result);
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  /* ---------- STORAGE ---------- */
  function defaultState() {
    return {
      meta: { bizName: "", bizPhone: "", bizUpi: "", bizGst: "", bizAddress: "", bizQr: "", ownerSign: "" },
      settings: { autoCap: true, lock: { enabled: false, salt: "", hash: "", hint: "", autoLockMin: "open" } },
      parties: [],
      transactions: [],
      itemCatalog: {}, // { "Cheeni": { rate: 45, unit: "KG" } }
      partySigns: {}   // { partyId: dataUrl }
    };
  }

  function normalizeState(p) {
    const def = defaultState();
    const lock = (p && p.settings && p.settings.lock) || {};
    return {
      meta: {
        bizName: String((p && p.meta && p.meta.bizName) || ""),
        bizPhone: String((p && p.meta && p.meta.bizPhone) || ""),
        bizUpi: String((p && p.meta && p.meta.bizUpi) || ""),
        bizGst: String((p && p.meta && p.meta.bizGst) || ""),
        bizAddress: String((p && p.meta && p.meta.bizAddress) || ""),
        bizQr: safeImgDataUrl(p && p.meta && p.meta.bizQr),
        ownerSign: safeImgDataUrl(p && p.meta && p.meta.ownerSign)
      },
      settings: {
        autoCap: !(p && p.settings && p.settings.autoCap === false),
        lock: {
          enabled: !!(lock.enabled && lock.hash && lock.salt),
          salt: String(lock.salt || ""),
          hash: String(lock.hash || ""),
          hint: String(lock.hint || ""),
          autoLockMin: lock.autoLockMin !== undefined ? String(lock.autoLockMin) : "open"
        }
      },
      parties: Array.isArray(p && p.parties) ? p.parties.map((pt) => ({
        id: pt.id || makeId("p"),
        name: String(pt.name || "Unnamed"),
        relation: RELATIONS.some((r) => r.id === pt.relation) ? pt.relation : "other",
        phone: String(pt.phone || ""),
        address: String(pt.address || ""),
        creditLimit: Math.max(0, round2(pt.creditLimit || 0)),
        createdAt: pt.createdAt || localDateStr()
      })) : def.parties,
      transactions: Array.isArray(p && p.transactions) ? p.transactions.map((t) => ({
        id: t.id || makeId("t"),
        partyId: t.partyId || "",
        dir: t.dir === "got" ? "got" : "gave",
        amount: Math.max(0, round2(t.amount || 0)),
        date: t.date || localDateStr(),
        dueDate: t.dueDate || "",
        mode: t.mode || "Cash",
        note: String(t.note || ""),
        lang: t.lang || "en",
        items: Array.isArray(t.items) ? t.items.map((it) => ({
          name: String(it.name || ""),
          qty: Math.max(0, round2(it.qty || 1)),
          unit: normUnit(it.unit || "PC"),
          rate: Math.max(0, round2(it.rate || 0)),
          total: round2(it.total !== undefined ? it.total : (it.qty || 1) * (it.rate || 0))
        })) : [],
        discount: Math.max(0, round2(t.discount || 0)),
        taxPct: Math.max(0, round2(t.taxPct || 0)),
        photo: safeImgDataUrl(t.photo),
        createdAt: Number(t.createdAt) || Date.now()
      })).filter((t) => t.partyId && t.amount > 0) : def.transactions,
      itemCatalog: (() => {
        const out = {};
        if (p && p.itemCatalog && typeof p.itemCatalog === "object") {
          Object.keys(p.itemCatalog).forEach((k) => {
            const v = p.itemCatalog[k] || {};
            out[k] = { rate: round2(v.rate || 0), unit: normUnit(v.unit || "PC") };
          });
        }
        return out;
      })(),
      partySigns: (() => {
        const out = {};
        if (p && p.partySigns && typeof p.partySigns === "object") {
          Object.keys(p.partySigns).forEach((k) => {
            const safe = safeImgDataUrl(p.partySigns[k]);
            if (safe) out[k] = safe;
          });
        }
        return out;
      })()
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(DATA_KEY);
      return raw ? normalizeState(JSON.parse(raw)) : defaultState();
    } catch (_) {
      return defaultState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(DATA_KEY, JSON.stringify(state));
      return true;
    } catch (_) {
      toast("Storage full! Download JSON backup & remove old photos.");
      return false;
    }
  }

  function getParty(id) {
    return state.parties.find((p) => p.id === id) || null;
  }

  /* ---------- LEDGER CALCULATIONS ---------- */
  function calcPartyStats(partyId) {
    const txs = state.transactions
      .filter((t) => t.partyId === partyId)
      .sort((a, b) => a.date.localeCompare(b.date) || a.createdAt - b.createdAt);

    let sumGave = 0, sumGot = 0, lastDate = "", lastTs = 0;
    let oldestDueDate = "", oldestTxDate = "";
    const today = localDateStr();

    // Compute running balance chronologically
    let running = 0;
    const withRun = txs.map((t) => {
      if (t.dir === "gave") { sumGave += t.amount; running = round2(running + t.amount); }
      else { sumGot += t.amount; running = round2(running - t.amount); }
      if (t.date > lastDate || (t.date === lastDate && t.createdAt > lastTs)) {
        lastDate = t.date;
        lastTs = t.createdAt;
      }
      if (t.dueDate && (!oldestDueDate || t.dueDate < oldestDueDate)) oldestDueDate = t.dueDate;
      return { ...t, running };
    });

    sumGave = round2(sumGave);
    sumGot = round2(sumGot);
    const balance = round2(sumGave - sumGot); // +ve => Lena Hai, -ve => Dena Hai

    // FIFO estimate of oldest unpaid transaction date for ageing badge
    if (Math.abs(balance) > 0.009) {
      const domDir = balance > 0 ? "gave" : "got";
      const oppSum = balance > 0 ? sumGot : sumGave;
      let covered = oppSum;
      for (const t of txs) {
        if (t.dir !== domDir) continue;
        if (covered >= t.amount - 0.005) {
          covered = round2(covered - t.amount);
        } else {
          oldestTxDate = t.date;
          break;
        }
      }
    }

    const ageDays = oldestTxDate ? Math.max(0, daysBetween(oldestTxDate, today)) : 0;
    const activeDueDate = Math.abs(balance) > 0.009
      ? (withRun.filter((t) => t.dueDate && (balance > 0 ? t.dir === "gave" : t.dir === "got")).map((t) => t.dueDate).sort()[0] || "")
      : "";
    const isOverdue = !!(activeDueDate && activeDueDate < today && Math.abs(balance) > 0.009);

    return {
      txs: withRun,
      sumGave,
      sumGot,
      balance,
      lastDate,
      lastTs,
      oldestTxDate,
      ageDays,
      activeDueDate,
      isOverdue,
      count: txs.length
    };
  }

  function rememberCatalogItems(items) {
    if (!Array.isArray(items)) return;
    items.forEach((it) => {
      const nm = toTitleCaseSmart(it.name);
      if (!nm) return;
      state.itemCatalog[nm] = { rate: round2(it.rate || 0), unit: normUnit(it.unit || "PC") };
    });
  }

  /* ---------- SMART VOICE & NATURAL LANGUAGE PARSER (EN / HI / HINGLISH) ---------- */
  function convertDevanagariDigits(s) {
    const map = { "०":"0","१":"1","२":"2","३":"3","४":"4","५":"5","६":"6","७":"7","८":"8","९":"9" };
    return String(s || "").replace(/[०-९]/g, (ch) => map[ch] || ch);
  }

  function detectRelationFromText(lower) {
    if (/(dost|friend|bhai|yaar|mama|chacha|uncle|aunty|family|rishte|दोस्त|भाई|मित्र|परिवार)/.test(lower)) return "friend";
    if (/(supplier|wholesal|distributor|dealer|agency|thok|सप्लायर|थोक|डीलर)/.test(lower)) return "supplier";
    if (/(shopkeeper|shop|dukan|dukaan|kirana|store|merchant|दुकानदार|दुकान|किराना)/.test(lower)) return "shopkeeper";
    if (/(staff|worker|karigar|helper|driver|employee|स्टाफ|कारीगर|वर्कर)/.test(lower)) return "staff";
    if (/(makan|landlord|rent|kiraya|owner|मालिक|किराया)/.test(lower)) return "other";
    if (/(customer|grahak|client|buyer|ग्राहक|कस्टमर)/.test(lower)) return "customer";
    return "";
  }

  function parseSmartEntry(rawInput) {
    const original = convertDevanagariDigits(String(rawInput || "").trim());
    if (!original) return null;
    const lower = original.toLowerCase();

    // 1. Date detection
    let date = localDateStr();
    if (/(?:^|\s)(parso|parson|परसों)(?=\s|$|[.,])/i.test(lower)) date = shiftDate(date, -2);
    else if (/(?:^|\s)(kal|yesterday|कल)(?=\s|$|[.,])/i.test(lower)) date = shiftDate(date, -1);

    // 2. Payment Mode detection
    let mode = "Cash";
    if (/(upi|gpay|google pay|phonepe|phone pe|paytm|online|qr|ऑनलाइन|यूपीआई)/i.test(lower)) mode = "UPI";
    else if (/(bank|neft|imps|rtgs|transfer|cheque|बैंक)/i.test(lower)) mode = "Bank";
    else if (/(udhaar|udhar|credit|baaki|baki|उधार|बाकी)/i.test(lower)) mode = "Credit";

    // 3. Direction detection (gave = Lena Hai / I gave, got = Dena Hai / I received)
    let dir = "gave";
    const gotPattern = /((?:^|\s)(liya|liye|li|mila|mile|mili|received|got|aaya|aaye|aayi|jama|vasool|returned|kharida|kharide|khareed|borrow)(?=\s|$|[.,])|लिया|लिए|मिला|मिले|आया|आए|खरीदा|जमा|वसूल)/i;
    const gavePattern = /((?:^|\s)(diya|diye|di|de|bheja|bheje|gave|given|paid|pay|sent|lent|becha|beche|sold)(?=\s|$|[.,])|दिया|दिये|दी|भेजा|भेजे|बेचा|पेमेंट किया)/i;
    const hasGot = gotPattern.test(lower);
    const hasGave = gavePattern.test(lower);
    if (hasGot && !hasGave) dir = "got";
    else if (hasGave && !hasGot) dir = "gave";
    else if (/(?:^|\s)(se|से)(?=\s|$|[.,])/i.test(lower) && !hasGave) dir = "got";
    else if (/(?:^|\s)(ko|को)(?=\s|$|[.,])/i.test(lower) && !hasGot) dir = "gave";

    // 4. Relation detection
    const detectedRel = detectRelationFromText(lower);

    // 5. Extract party name (look for text before "ko"/"se"/"to"/"from"/"को"/"से")
    let partyName = "";
    const partyMatch = original.match(/^([^\d,]+?)\s+(?:ko|se|to|from|को|से)(?=\s|$)/i);
    if (partyMatch && partyMatch[1]) {
      const stopRe = /(?:^|\s)(aaj|kal|parso|today|yesterday|maine|mene|i|paid|gave|got|from|to|bhai|mr|mrs|ji|shri|dost|friend|customer|grahak|supplier|shopkeeper|dukaan|dukan|kirana|staff|worker|owner|landlord|udhaar|udhar|दोस्त|ग्राहक|दुकानदार|सप्लायर|स्टाफ|भाई|जी|आज|कल|परसों|मैंने)(?=\s|$)/gi;
      let cleaned = partyMatch[1];
      for (let pass = 0; pass < 3; pass++) cleaned = cleaned.replace(stopRe, " ");
      cleaned = cleaned.replace(/\s+/g, " ").trim();
      if (cleaned.length >= 2) partyName = toTitleCaseSmart(cleaned);
    }

    // Fallback: match against existing saved party names in text
    let matchedParty = null;
    if (partyName) {
      matchedParty = state.parties.find((p) => p.name.toLowerCase() === partyName.toLowerCase())
        || state.parties.find((p) => p.name.toLowerCase().includes(partyName.toLowerCase()) || partyName.toLowerCase().includes(p.name.toLowerCase()));
    }
    if (!matchedParty) {
      for (const p of state.parties) {
        if (lower.includes(p.name.toLowerCase())) {
          matchedParty = p;
          partyName = p.name;
          break;
        }
      }
    }
    if (matchedParty && !partyName) partyName = matchedParty.name;
    if (!partyName) {
      // Take first word(s) if no connector keyword found
      const firstChunk = original.replace(/\d+.*$/, "").replace(/(udhaar|cash|upi|diya|liya|दिया|लिया)/gi, "").trim();
      partyName = firstChunk ? toTitleCaseSmart(firstChunk.split(/\s+/).slice(0, 2).join(" ")) : "New Contact";
    }

    // 6. Itemized parsing (e.g., "2 kg cheeni 90 ki aur tel 150 ka" OR "500 chai, 200 petrol")
    const afterParty = partyMatch ? original.slice(partyMatch[0].length).trim() : original;
    const itemChunks = afterParty
      .replace(/(?:kal|aaj|parso|today|yesterday|udhaar|udhar|cash|upi|gpay|phonepe|paytm|online|bank|nakad|neft|diya|diye|liya|liye|mila|mile|bheja|bheje|gave|paid|got|received|rs\.?|rupaye|rupees|rupee|रुपये|रुपए|रुपया|दिया|लिए|लिया|मिला|उधार|नकद|₹)/gi, " ")
      .split(/(?:\s+(?:aur|and|और)\s+|[,+])/i)
      .map((s) => s.trim())
      .filter(Boolean);

    const parsedItems = [];
    itemChunks.forEach((chunk) => {
      // Pattern A: "2 kg cheeni 90" or "2 kg sugar 90 ki"
      const mA = chunk.match(/(\d+(?:\.\d+)?)\s*(kg|kgs|kilo|g|gm|gms|gram|l|ltr|litre|liter|ml|pc|pcs|piece|pkt|pkts|pack|packet|box|dozen|dzn|bag|set|m|mtr|meter|btl|bottle|किलो|ग्राम|लीटर|मिली|पीस|पैकेट|पाकेट|दर्जन|मीटर|बोतल|बोरा)?\s+([^\d]+?)\s+(\d+(?:\.\d+)?)(?:\s*(?:ka|ki|ke|का|की|के))?$/i);
      if (mA) {
        const qty = round2(parseFloat(mA[1]));
        const uRaw = (mA[2] || "PC").toLowerCase();
        const unit = normUnit(uRaw);
        const nm = toTitleCaseSmart(mA[3].replace(/(?:^|\s)(ka|ki|ke|for|of|का|की|के)(?=\s|$)/gi, " ").trim());
        const total = round2(parseFloat(mA[4]));
        if (nm && total > 0 && qty > 0) {
          parsedItems.push({ name: nm, qty, unit, rate: round2(total / qty), total });
          return;
        }
      }
      // Pattern B: "tel 150 ka" or "chai patti 120"
      const mB = chunk.match(/^([^\d]+?)\s+(\d+(?:\.\d+)?)\s*(?:ka|ki|ke|का|की|के)?$/i);
      if (mB) {
        const nm = toTitleCaseSmart(mB[1].replace(/(?:^|\s)(ka|ki|ke|for|of|का|की|के)(?=\s|$)/gi, " ").trim());
        const total = round2(parseFloat(mB[2]));
        if (nm && nm.length >= 2 && total > 0 && !/^(rs|inr|rp)$/i.test(nm)) {
          parsedItems.push({ name: nm, qty: 1, unit: "PC", rate: total, total });
          return;
        }
      }
      // Pattern C: "150 tel" or "500 chai"
      const mC = chunk.match(/^(\d+(?:\.\d+)?)\s*(?:ka|ki|ke|का|की|के)?\s+([^\d]+)$/i);
      if (mC) {
        const total = round2(parseFloat(mC[1]));
        const nm = toTitleCaseSmart(mC[2].replace(/(?:^|\s)(ka|ki|ke|for|of|का|की|के)(?=\s|$)/gi, " ").trim());
        if (nm && nm.length >= 2 && total > 0 && !/^(rs|inr|rp|kg|g|gm|l|ltr|ml|pc|pcs|pkt|pack|mtr|btl)$/i.test(nm)) {
          parsedItems.push({ name: nm, qty: 1, unit: "PC", rate: total, total });
        }
      }
    });

    // 7. Total Amount extraction
    let amount = 0;
    let items = [];
    if (parsedItems.length >= 2 || (parsedItems.length === 1 && /kg|kilo|gm|gram|ltr|litre|liter|ml|pkt|pack|packet|box|dozen|dzn|bag|set|mtr|meter|btl|bottle|किलो|ग्राम|लीटर|मिली|पैकेट|पाकेट|दर्जन|मीटर|बोतल/i.test(afterParty))) {
      items = parsedItems;
      amount = round2(items.reduce((s, x) => s + x.total, 0));
    } else {
      const nums = (afterParty.match(/\d+(?:,\d{3})*(?:\.\d+)?/g) || [])
        .map((n) => parseFloat(n.replace(/,/g, "")))
        .filter((n) => Number.isFinite(n) && n > 0);
      if (nums.length) amount = round2(nums[nums.length - 1]);
      else if (parsedItems.length === 1) {
        amount = parsedItems[0].total;
        items = parsedItems;
      }
    }

    if (amount <= 0) return null;

    let note = "";
    if (!items.length) {
      if (parsedItems.length === 1) note = parsedItems[0].name;
      else {
        note = afterParty
          .replace(/\d+(?:,\d{3})*(?:\.\d+)?/g, "")
          .replace(/(?:^|\s)(rs\.?|rupaye|rupees|rupee|inr|ka|ki|ke|ko|se|diya|diye|liya|liye|mila|mile|bheja|bheje|gave|paid|got|received|kal|aaj|parso|today|yesterday|रुपये|रुपए|का|की|के|को|से|दिया|लिए|लिया|मिला|आज|कल)(?=\s|$)/gi, " ")
          .replace(/\s+/g, " ")
          .trim();
        note = toTitleCaseSmart(note);
      }
    } else {
      note = items.map((x) => x.name).join(", ");
    }

    return {
      partyId: matchedParty ? matchedParty.id : "",
      partyName: matchedParty ? matchedParty.name : partyName,
      relation: matchedParty ? matchedParty.relation : (detectedRel || "customer"),
      isNewParty: !matchedParty,
      dir,
      amount,
      date,
      mode,
      items,
      note: note || (dir === "gave" ? toTitleCaseSmart("Given") : toTitleCaseSmart("Received")),
      raw: original
    };
  }

  function normUnit(u) {
    const raw = String(u || "").trim().toLowerCase();
    if (!raw) return "PC";
    if (["pc", "pcs", "piece", "pieces", "पीस", "नग"].includes(raw)) return "PC";
    if (["kg", "kgs", "kilo", "किलो"].includes(raw)) return "KG";
    if (["g", "gm", "gms", "gram", "grams", "ग्राम"].includes(raw)) return "G";
    if (["ml", "मिली", "एमएल"].includes(raw)) return "ML";
    if (["l", "ltr", "ltrs", "litre", "litres", "liter", "लीटर"].includes(raw)) return "L";
    if (["pkt", "pkts", "pack", "packs", "packet", "packets", "पैकेट", "पाकेट", "पैक"].includes(raw)) return "PKT";
    if (["box", "boxes", "डिब्बा", "बॉक्स"].includes(raw)) return "BOX";
    if (["dozen", "dzn", "doz", "दर्जन"].includes(raw)) return "DOZEN";
    if (["bag", "bags", "बोरा", "कट्टा"].includes(raw)) return "BAG";
    if (["set", "sets", "सेट"].includes(raw)) return "SET";
    if (["m", "mtr", "mtrs", "meter", "meters", "मीटर"].includes(raw)) return "MTR";
    if (["btl", "btls", "bottle", "bottles", "बोतल"].includes(raw)) return "BTL";
    const up = raw.toUpperCase();
    return UNITS.includes(up) ? up : "PC";
  }

  /* ---------- THEME, LANGUAGE & PRIVACY MASK ---------- */
  function applyTheme(mode) {
    const m = mode === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", m);
    $("themeToggleBtn").innerHTML = `<svg class="ico sm" viewBox="0 0 24 24"><use href="${m === "dark" ? "#i-sun" : "#i-moon"}"/></svg>`;
    $("metaThemeColor").setAttribute("content", m === "dark" ? "#050811" : "#1e1b4b");
    try { localStorage.setItem(THEME_KEY, m); } catch (_) {}
  }

  function applyMask(flag) {
    privacyMasked = !!flag;
    document.body.classList.toggle("privacy-masked", privacyMasked);
    $("privacyMaskBtn").innerHTML = `<svg class="ico sm" viewBox="0 0 24 24"><use href="${privacyMasked ? "#i-eye-off" : "#i-eye"}"/></svg>`;
    try { localStorage.setItem(MASK_KEY, privacyMasked ? "1" : "0"); } catch (_) {}
  }

  function applyLanguage(lang) {
    activeLang = I18N[lang] ? lang : "en";
    const dict = I18N[activeLang];
    document.documentElement.lang = activeLang === "hi" ? "hi" : "en";
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (typeof dict[k] === "string") el.textContent = dict[k];
    });
    if ($("smartInput")) $("smartInput").placeholder = dict.smartPh;
    if ($("langSelect")) $("langSelect").value = activeLang;
    if ($("prefLangSelect")) $("prefLangSelect").value = activeLang;
    if ($("voiceLangBadge")) $("voiceLangBadge").textContent = activeLang === "en" ? "EN-IN / HI" : "HI-IN / EN";
    renderSmartHints();
    if ($("txModal") && $("txModal").classList.contains("open")) syncTxPartyUI($("tmPartySelect") ? $("tmPartySelect").value : "");
    try { localStorage.setItem(LANG_KEY, activeLang); } catch (_) {}
    renderActiveView();
    updateSecurityUI();
  }

  function renderSmartHints() {
    const hints = activeLang === "hi"
      ? [
          "राजू दोस्त को 500 उधार दिया",
          "गुप्ता से 2 PKT बिस्किट 40 और 500 ML दूध 30 लिया",
          "मोहन ग्राहक से 1200 UPI मिला"
        ]
      : activeLang === "hinglish"
        ? [
            "Raju dost ko 500 udhaar diya",
            "Gupta se 2 PKT biscuit 40 aur 500 ML doodh 30 liya",
            "Mohan customer se 1200 UPI mila"
          ]
        : [
            "Raju friend ko 500 udhaar diya",
            "Gupta shopkeeper 2 PKT Biscuit 40 and 500 ML Milk 30 got",
            "Mohan customer 1200 UPI received"
          ];
    $("smartHintChips").innerHTML = hints.map((h) => `<button type="button" class="hint-chip" data-hint="${esc(h)}">${esc(h)}</button>`).join("");
  }

  /* ---------- NAVIGATION & MODAL STACK (Android Back Safe) ---------- */
  function switchView(name, partyId = null, fromPop = false) {
    const valid = ["home", "party", "ledger", "insights", "settings"];
    const next = valid.includes(name) ? name : "home";
    const nextParty = next === "party" && partyId ? partyId : activePartyId;

    if (!fromPop && next !== activeView) {
      try {
        if (next === "home") history.replaceState({ app: "hos", view: "home" }, "");
        else if (next === "party") history.pushState({ app: "hos", view: "party", partyId: nextParty }, "");
        else if (activeView === "home") history.pushState({ app: "hos", view: next }, "");
        else history.replaceState({ app: "hos", view: next }, "");
      } catch (_) {}
    }

    activeView = next;
    if (next === "party" && partyId) activePartyId = partyId;

    document.body.classList.toggle("in-party-view", activeView === "party");
    document.querySelectorAll(".view").forEach((v) => v.classList.toggle("active", v.id === `view-${activeView}`));
    document.querySelectorAll(".nav-item").forEach((b) => {
      const target = activeView === "party" ? "home" : activeView;
      b.classList.toggle("active", b.getAttribute("data-view") === target);
    });

    renderActiveView();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function openModal(id) {
    const el = $(id);
    if (!el || el.classList.contains("open")) return;
    el.classList.add("open");
    modalStack.push(id);
    document.body.classList.add("modal-open");
    try { history.pushState({ app: "hos", modal: id, view: activeView, partyId: activePartyId }, ""); } catch (_) {}
  }

  function closeModal(id, fromPop = false) {
    const el = $(id);
    if (!el) return;
    el.classList.remove("open");
    const i = modalStack.indexOf(id);
    if (i >= 0) modalStack.splice(i, 1);
    if (!modalStack.length) document.body.classList.remove("modal-open");

    if (!fromPop && history.state && history.state.modal === id) {
      ignoreNextPop = true;
      try { history.back(); } catch (_) { ignoreNextPop = false; }
    }
  }

  function renderActiveView() {
    if (activeView === "home") renderHome();
    else if (activeView === "party") renderPartyView();
    else if (activeView === "ledger") renderDaybook();
    else if (activeView === "insights") renderInsights();
    else if (activeView === "settings") renderSettings();
  }

  /* ---------- VIEW 1: OVERVIEW ---------- */
  function renderHome() {
    const dict = I18N[activeLang];
    $("heroBizLabel").textContent = state.meta.bizName.trim() || "HisaabOS Vault";
    $("heroPartyCount").textContent = `${state.parties.length} ${activeLang === "hi" ? "पार्टी" : "Parties"}`;

    let totalGet = 0, getCnt = 0, totalGive = 0, giveCnt = 0, overdueCnt = 0;
    const enriched = state.parties.map((p) => {
      const st = calcPartyStats(p.id);
      if (st.balance > 0.009) { totalGet += st.balance; getCnt++; }
      else if (st.balance < -0.009) { totalGive += Math.abs(st.balance); giveCnt++; }
      if (st.isOverdue) overdueCnt++;
      return { party: p, stats: st };
    });

    totalGet = round2(totalGet);
    totalGive = round2(totalGive);
    const net = round2(totalGet - totalGive);

    $("heroNetValue").textContent = fmtINR(net);
    $("heroNetValue").style.color = net > 0.009 ? "#6ee7b7" : net < -0.009 ? "#fda4af" : "#f8fafc";
    $("heroNetSub").textContent = Math.abs(net) <= 0.009 ? dict.allSettled : net > 0 ? dict.netGetSub : dict.netGiveSub;
    $("heroGetTotal").textContent = fmtINR(totalGet);
    $("heroGetCount").textContent = `${getCnt} ${dict.accounts}`;
    $("heroGiveTotal").textContent = fmtINR(totalGive);
    $("heroGiveCount").textContent = `${giveCnt} ${dict.accounts}`;

    const odStrip = $("overdueStrip");
    if (overdueCnt > 0) {
      odStrip.hidden = false;
      $("overdueStripText").textContent = dict.overdueBanner(overdueCnt);
    } else {
      odStrip.hidden = true;
    }

    // Relation Filter Pills
    const relCounts = { all: state.parties.length };
    RELATIONS.forEach((r) => { relCounts[r.id] = 0; });
    state.parties.forEach((p) => { relCounts[p.relation] = (relCounts[p.relation] || 0) + 1; });
    $("relationPills").innerHTML = [
      `<button type="button" class="chip${activeRelationFilter === "all" ? " active" : ""}" data-rel-flt="all">${esc(dict.fltAll)} (${relCounts.all})</button>`,
      ...RELATIONS.map((r) => `<button type="button" class="chip${activeRelationFilter === r.id ? " active" : ""}" data-rel-flt="${r.id}">${esc(r[activeLang])} (${relCounts[r.id] || 0})</button>`)
    ].join("");

    // Search + Filter + Sort
    const q = ($("homeSearch").value || "").trim().toLowerCase();
    const sortBy = $("homeSort").value || "recent";
    let list = enriched.filter(({ party, stats }) => {
      if (activeRelationFilter !== "all" && party.relation !== activeRelationFilter) return false;
      if (!q) return true;
      const itemsText = stats.txs.flatMap((t) => [...(t.items || []).map((i) => i.name), t.note]).join(" ");
      const hay = `${party.name} ${party.phone} ${party.address} ${relLabel(party.relation)} ${itemsText}`.toLowerCase();
      return hay.includes(q);
    });

    if (sortBy === "highest") list.sort((a, b) => Math.abs(b.stats.balance) - Math.abs(a.stats.balance));
    else if (sortBy === "oldest") list.sort((a, b) => (b.stats.ageDays || 0) - (a.stats.ageDays || 0));
    else if (sortBy === "name") list.sort((a, b) => a.party.name.localeCompare(b.party.name));
    else list.sort((a, b) => (b.stats.lastTs || 0) - (a.stats.lastTs || 0) || b.party.createdAt.localeCompare(a.party.createdAt));

    $("showingPartyMeta").textContent = `${list.length} / ${state.parties.length}`;

    const grid = $("partyGrid");
    if (!state.parties.length) {
      grid.innerHTML = `
        <div class="empty-state">
          <strong>${esc(dict.emptyPartiesTitle)}</strong>
          <p>${esc(dict.emptyPartiesDesc)}</p>
          <div class="empty-actions">
            <button type="button" class="btn btn-primary" id="empAddPartyBtn"><svg class="ico sm" viewBox="0 0 24 24"><use href="#i-plus"/></svg> ${esc(dict.btnAddParty)}</button>
            <button type="button" class="btn" id="empLoadDemoBtn"><svg class="ico sm" viewBox="0 0 24 24"><use href="#i-bolt"/></svg> ${esc(dict.btnLoadDemo)}</button>
          </div>
        </div>
      `;
      on($("empAddPartyBtn"), "click", () => openPartyModal(null));
      on($("empLoadDemoBtn"), "click", loadDemoData);
      return;
    }

    if (!list.length) {
      grid.innerHTML = `
        <div class="empty-state">
          <strong>No matching account found</strong>
          <p>Try clearing search or selecting All relations.</p>
          <button type="button" class="btn btn-sm" id="empClearSearchBtn">Reset Filters</button>
        </div>
      `;
      on($("empClearSearchBtn"), "click", () => {
        $("homeSearch").value = "";
        activeRelationFilter = "all";
        renderHome();
      });
      return;
    }

    grid.innerHTML = list.map(({ party, stats }) => {
      const r = relObj(party.relation);
      const balCls = stats.balance > 0.009 ? "gave" : stats.balance < -0.009 ? "got" : "zero";
      const balLbl = stats.balance > 0.009 ? dict.toReceive : stats.balance < -0.009 ? dict.toPay : dict.settled;
      const ageBadge = stats.isOverdue
        ? `<span class="age-pill overdue">Overdue ${fmtDateIN(stats.activeDueDate).slice(0, 5)}</span>`
        : stats.ageDays >= 7 && Math.abs(stats.balance) > 0.009
          ? `<span class="age-pill">${stats.ageDays}d pending</span>`
          : "";
      const limitWarn = party.creditLimit > 0 && stats.balance > party.creditLimit
        ? `<span class="age-pill overdue">Limit Crossed</span>`
        : "";

      return `
        <article class="party-card" data-open-party="${esc(party.id)}" role="button" tabindex="0">
          <div class="avatar" style="background:linear-gradient(135deg,${r.color},#0f172a);">${esc(initials(party.name))}</div>
          <div class="party-info">
            <div class="party-name-row">
              <strong>${esc(party.name)}</strong>
              <span class="rel-badge ${esc(party.relation)}">${esc(relLabel(party.relation))}</span>
            </div>
            <div class="party-sub">
              <span>${stats.lastDate ? fmtDateIN(stats.lastDate) : "No entries"}</span>
              <span>&bull; ${stats.count} ${stats.count === 1 ? "tx" : "txs"}</span>
              ${ageBadge}${limitWarn}
            </div>
          </div>
          <div class="party-right">
            <div class="party-bal ${balCls} maskable">${fmtINR(Math.abs(stats.balance))}</div>
            <div class="party-bal-lbl">${esc(balLbl)}</div>
          </div>
        </article>
      `;
    }).join("");
  }

  /* ---------- VIEW 2: PARTY DETAIL ---------- */
  function renderPartyView() {
    const dict = I18N[activeLang];
    const pt = getParty(activePartyId);
    if (!pt) { switchView("home", null, true); return; }

    const st = calcPartyStats(pt.id);
    $("ptName").textContent = pt.name;
    $("ptRelChip").textContent = relLabel(pt.relation);
    $("ptMetaLine").textContent = [pt.phone, pt.address, pt.creditLimit > 0 ? `Limit ${fmtINR(pt.creditLimit)}` : ""].filter(Boolean).join(" • ") || "Tap edit to add mobile or address";

    $("ptBalLabel").textContent = st.balance > 0.009 ? dict.toReceive : st.balance < -0.009 ? dict.toPay : dict.settled;
    $("ptBalVal").textContent = fmtINR(Math.abs(st.balance));
    $("ptBalVal").style.color = st.balance > 0.009 ? "#6ee7b7" : st.balance < -0.009 ? "#fda4af" : "#f8fafc";
    $("ptSumGave").textContent = fmtINR(st.sumGave);
    $("ptSumGot").textContent = fmtINR(st.sumGot);

    const ageEl = $("ptAgeChip");
    if (st.isOverdue) {
      ageEl.hidden = false;
      ageEl.textContent = `Overdue since ${fmtDateIN(st.activeDueDate)}`;
    } else if (st.ageDays >= 1 && Math.abs(st.balance) > 0.009) {
      ageEl.hidden = false;
      ageEl.textContent = `Pending ${st.ageDays} day(s) • oldest ${fmtDateIN(st.oldestTxDate)}`;
    } else {
      ageEl.hidden = true;
    }

    document.querySelectorAll("#ptFilterPills .chip").forEach((b) => {
      b.classList.toggle("active", b.getAttribute("data-pt-filter") === activePtFilter);
    });

    const filtered = st.txs.slice().reverse().filter((t) => {
      if (activePtFilter === "gave") return t.dir === "gave";
      if (activePtFilter === "got") return t.dir === "got";
      if (activePtFilter === "items") return t.items && t.items.length > 0;
      if (activePtFilter === "photo") return !!t.photo;
      return true;
    });

    const wrap = $("ptTxList");
    if (!filtered.length) {
      wrap.innerHTML = `<div class="empty-state"><strong>No entries here yet</strong><p>Use the "You Gave" or "You Got" buttons below to record cash, UPI, or itemized bills.</p></div>`;
      return;
    }

    wrap.innerHTML = filtered.map((t) => renderTxCardHtml(t, pt, true)).join("");
  }

  function renderTxCardHtml(t, pt, showRunBal) {
    const dirLbl = t.dir === "gave" ? (activeLang === "hi" ? "दिया" : activeLang === "hinglish" ? "Diya" : "Gave") : (activeLang === "hi" ? "लिया" : activeLang === "hinglish" ? "Liya" : "Got");
    const itemsHtml = (t.items && t.items.length)
      ? `<div class="tx-items-box">
          ${t.items.map((it) => `<div class="tx-item-line"><span>${esc(it.name)} (${fmtNum(it.qty)} ${esc(it.unit)} × ${fmtINR(it.rate)})</span><strong>${fmtINR(it.total)}</strong></div>`).join("")}
          ${t.discount > 0 ? `<div class="tx-item-line"><span>Discount</span><strong>−${fmtINR(t.discount)}</strong></div>` : ""}
          ${t.taxPct > 0 ? `<div class="tx-item-line"><span>GST (${fmtNum(t.taxPct)}%)</span><strong>Incl.</strong></div>` : ""}
         </div>`
      : "";
    const dueBadge = t.dueDate ? `<span class="due-tag">Due ${fmtDateIN(t.dueDate).slice(0, 5)}</span>` : "";
    const title = !showRunBal && pt ? `${pt.name} — ${t.note || dirLbl}` : (t.note || `${dirLbl} Entry`);
    const photoThumb = t.photo ? `<img src="${t.photo}" class="tx-photo-thumb" data-view-photo="${esc(t.id)}" alt="Bill" />` : `<span></span>`;
    const runText = showRunBal ? `<div class="tx-run-bal maskable">Bal ${fmtINR(Math.abs(t.running))} ${t.running > 0 ? "L" : t.running < 0 ? "D" : ""}</div>` : "";

    return `
      <div class="tx-card ${t.dir}" data-tx-id="${esc(t.id)}">
        <div class="tx-top">
          <div class="tx-left">
            <div class="tx-title">${esc(title)}</div>
            <div class="tx-meta-row">
              <span>${fmtDateIN(t.date)}</span>
              <span class="mode-tag">${esc(t.mode)}</span>
              <span class="mode-tag" style="color:var(--${t.dir});">${esc(dirLbl)}</span>
              ${!showRunBal && pt ? `<span class="rel-badge ${esc(pt.relation)}">${esc(relLabel(pt.relation))}</span>` : ""}
              ${dueBadge}
            </div>
          </div>
          <div class="tx-right">
            <div class="tx-amt ${t.dir} maskable">${t.dir === "gave" ? "+" : "−"}${fmtINR(t.amount)}</div>
            ${runText}
          </div>
        </div>
        ${itemsHtml}
        <div class="tx-foot">
          ${photoThumb}
          <div class="tx-foot-btns">
            <button type="button" class="btn btn-sm" data-edit-tx="${esc(t.id)}"><svg class="ico sm" viewBox="0 0 24 24"><use href="#i-edit"/></svg></button>
            <button type="button" class="btn btn-danger btn-sm" data-del-tx="${esc(t.id)}"><svg class="ico sm" viewBox="0 0 24 24"><use href="#i-trash"/></svg></button>
          </div>
        </div>
      </div>
    `;
  }

  /* ---------- VIEW 3: DAYBOOK ---------- */
  function renderDaybook() {
    $("lbMonthLabel").textContent = fmtMonthLbl(activeDaybookMonth);
    const q = ($("lbSearch").value || "").trim().toLowerCase();
    const prefix = activeDaybookMonth + "-";

    const list = state.transactions
      .filter((t) => {
        if (!t.date.startsWith(prefix)) return false;
        if (activeDaybookDir !== "all" && t.dir !== activeDaybookDir) return false;
        if (!q) return true;
        const pt = getParty(t.partyId);
        const hay = `${pt ? pt.name : ""} ${t.note} ${t.mode} ${(t.items || []).map((i) => i.name).join(" ")}`.toLowerCase();
        return hay.includes(q);
      })
      .sort((a, b) => b.date.localeCompare(a.date) || b.createdAt - a.createdAt);

    let g = 0, r = 0;
    list.forEach((t) => { if (t.dir === "gave") g += t.amount; else r += t.amount; });
    $("lbSumGave").textContent = fmtINR(g);
    $("lbSumGot").textContent = fmtINR(r);
    $("lbCount").textContent = String(list.length);

    const wrap = $("lbTxList");
    if (!list.length) {
      wrap.innerHTML = `<div class="empty-state"><strong>No entries in ${esc(fmtMonthLbl(activeDaybookMonth))}</strong><p>Record an entry or switch month using the arrows above.</p></div>`;
      return;
    }
    wrap.innerHTML = list.map((t) => renderTxCardHtml(t, getParty(t.partyId), false)).join("");
  }

  /* ---------- VIEW 4: ANALYTICS & INSIGHTS ---------- */
  function renderInsights() {
    // 1. 6-month Cash Flow SVG Chart
    const months = [];
    const curYm = localDateStr().slice(0, 7);
    for (let i = 5; i >= 0; i--) {
      const ym = shiftMonth(curYm, -i);
      const pref = ym + "-";
      let gave = 0, got = 0;
      state.transactions.forEach((t) => {
        if (!t.date.startsWith(pref)) return;
        if (t.dir === "gave") gave += t.amount;
        else got += t.amount;
      });
      months.push({ ym, lbl: fmtMonthLbl(ym, true).split(" ")[0], gave: round2(gave), got: round2(got) });
    }
    const maxVal = Math.max(1, ...months.map((m) => Math.max(m.gave, m.got)));
    const barW = 18, groupW = 86, startX = 48, baseY = 148, chartH = 114;

    const barsSvg = months.map((m, idx) => {
      const cx = startX + idx * groupW;
      const gH = m.gave > 0 ? Math.max(4, Math.round((m.gave / maxVal) * chartH)) : 2;
      const rH = m.got > 0 ? Math.max(4, Math.round((m.got / maxVal) * chartH)) : 2;
      return `
        <rect x="${cx}" y="${baseY - gH}" width="${barW}" height="${gH}" rx="5" fill="var(--gave)"/>
        <rect x="${cx + barW + 5}" y="${baseY - rH}" width="${barW}" height="${rH}" rx="5" fill="var(--got)"/>
        <text x="${cx + barW + 2}" y="${baseY + 18}" text-anchor="middle" fill="var(--muted)" font-size="11" font-weight="600" font-family="var(--sans)">${esc(m.lbl)}</text>
      `;
    }).join("");

    $("anFlowChart").innerHTML = `
      <svg viewBox="0 0 560 180" width="100%" height="180" role="img" aria-label="6-month Gave vs Got bar chart">
        <line x1="24" y1="${baseY}" x2="540" y2="${baseY}" stroke="var(--line-strong)" stroke-width="1.2"/>
        <line x1="24" y1="${baseY - chartH / 2}" x2="540" y2="${baseY - chartH / 2}" stroke="var(--line)" stroke-dasharray="4 4"/>
        <line x1="24" y1="${baseY - chartH}" x2="540" y2="${baseY - chartH}" stroke="var(--line)" stroke-dasharray="4 4"/>
        ${barsSvg}
      </svg>
    `;

    // 2. Balance by Relation
    const relTotals = {};
    RELATIONS.forEach((r) => { relTotals[r.id] = 0; });
    const partyStats = state.parties.map((p) => ({ p, st: calcPartyStats(p.id) }));
    partyStats.forEach(({ p, st }) => { relTotals[p.relation] = round2((relTotals[p.relation] || 0) + Math.abs(st.balance)); });
    const maxRel = Math.max(1, ...Object.values(relTotals));

    $("anRelBreakdown").innerHTML = RELATIONS.map((r) => {
      const val = relTotals[r.id] || 0;
      const pct = val > 0 ? Math.max(4, Math.round((val / maxRel) * 100)) : 0;
      return `
        <div class="rel-bar-row">
          <div class="rel-bar-top">
            <span>${esc(r[activeLang])}</span>
            <span class="mono-meta maskable">${fmtINR(val)}</span>
          </div>
          <div class="rel-bar-track"><div class="rel-bar-fill" style="width:${pct}%;background:${r.color};"></div></div>
        </div>
      `;
    }).join("");

    // 3. Upcoming & Overdue Dues
    const dues = partyStats
      .filter(({ st }) => st.activeDueDate && Math.abs(st.balance) > 0.009)
      .sort((a, b) => a.st.activeDueDate.localeCompare(b.st.activeDueDate));
    const today = localDateStr();
    $("anDueList").innerHTML = dues.length
      ? dues.slice(0, 6).map(({ p, st }) => `
          <div class="due-row">
            <div>
              <strong>${esc(p.name)}</strong>
              <small>${st.activeDueDate < today ? "Overdue • " : "Due • "}${fmtDateIN(st.activeDueDate)} • ${fmtINR(Math.abs(st.balance))}</small>
            </div>
            <button type="button" class="btn btn-wa btn-sm" data-due-wa="${esc(p.id)}">Remind</button>
          </div>
        `).join("")
      : `<p class="muted-note">No pending due dates set yet. Add a due date when creating an entry to get reminders here.</p>`;

    // 4. Top Receive & Top Pay
    const topGet = partyStats.filter((x) => x.st.balance > 0.009).sort((a, b) => b.st.balance - a.st.balance).slice(0, 5);
    const topGive = partyStats.filter((x) => x.st.balance < -0.009).sort((a, b) => a.st.balance - b.st.balance).slice(0, 5);

    $("anTopGetList").innerHTML = topGet.length
      ? topGet.map(({ p, st }) => `<div class="rank-row" data-open-party="${esc(p.id)}"><div><strong>${esc(p.name)}</strong><small>${esc(relLabel(p.relation))}</small></div><span class="rank-amt txt-gave maskable">${fmtINR(st.balance)}</span></div>`).join("")
      : `<div style="padding:14px 16px;" class="muted-note">No pending receivables.</div>`;

    $("anTopGiveList").innerHTML = topGive.length
      ? topGive.map(({ p, st }) => `<div class="rank-row" data-open-party="${esc(p.id)}"><div><strong>${esc(p.name)}</strong><small>${esc(relLabel(p.relation))}</small></div><span class="rank-amt txt-got maskable">${fmtINR(Math.abs(st.balance))}</span></div>`).join("")
      : `<div style="padding:14px 16px;" class="muted-note">No pending payables.</div>`;

    updateInterestCalc();
  }

  function updateInterestCalc() {
    const p = Math.max(0, parseFloat($("calcAmt").value) || 0);
    const r = Math.max(0, parseFloat($("calcRate").value) || 0);
    const m = Math.max(0, parseFloat($("calcMonths").value) || 0);
    const interest = round2((p * r * m) / 100);
    const total = round2(p + interest);
    $("calcResult").innerHTML = `
      <div><small>Monthly Byaj</small><strong>${fmtINR((p * r) / 100)}</strong></div>
      <div><small>Total Interest</small><strong>${fmtINR(interest)}</strong></div>
      <div><small>Total Payable</small><strong>${fmtINR(total)}</strong></div>
    `;
  }

  /* ---------- VIEW 5: SETTINGS ---------- */
  function renderSettings() {
    $("bizName").value = state.meta.bizName;
    $("bizPhone").value = state.meta.bizPhone;
    $("bizUpi").value = state.meta.bizUpi;
    $("bizGst").value = state.meta.bizGst;
    $("bizAddress").value = state.meta.bizAddress;
    $("autoCapToggle").checked = state.settings.autoCap !== false;
    $("prefLangSelect").value = activeLang;

    if (state.meta.bizQr) {
      $("qrPreviewThumb").src = state.meta.bizQr;
      $("qrPreviewThumb").style.display = "block";
      $("clearQrBtn").style.display = "inline-flex";
    } else {
      $("qrPreviewThumb").style.display = "none";
      $("clearQrBtn").style.display = "none";
    }
    updateSecurityUI();
  }

  function updateSecurityUI() {
    const dict = I18N[activeLang];
    const onFlag = !!(state.settings.lock && state.settings.lock.enabled);
    $("lockStatusBadge").textContent = onFlag ? "ON" : "OFF";
    $("lockStatusBadge").className = `status-pill ${onFlag ? "on" : "off"}`;
    $("setPassBtnLabel").textContent = onFlag ? dict.btnChangePass : dict.btnSetPass;
    $("disablePassBtn").style.display = onFlag ? "inline-flex" : "none";
    $("autoLockSelect").style.display = onFlag ? "inline-block" : "none";
    $("autoLockSelect").value = state.settings.lock.autoLockMin || "open";
    $("quickLockBtn").style.display = onFlag ? "grid" : "none";
  }

  /* ---------- LOCK / UNLOCK FLOW ---------- */
  function showLockScreen() {
    if (!state.settings.lock.enabled) return;
    isUnlocked = false;
    document.body.classList.add("locked");
    $("lockScreen").hidden = false;
    $("unlockPassInput").value = "";
    $("lockErrorMsg").textContent = "";
    $("lockHintText").textContent = "";
    $("lockHintBtn").style.display = state.settings.lock.hint ? "inline-block" : "none";
    setTimeout(() => $("unlockPassInput").focus(), 80);
  }

  function hideLockScreen() {
    isUnlocked = true;
    lastActivityAt = Date.now();
    document.body.classList.remove("locked");
    $("lockScreen").hidden = true;
  }

  async function verifyCurrentPassword(plain) {
    const lock = state.settings.lock;
    if (!lock.enabled) return true;
    const h = await hashPassword(plain, lock.salt);
    return h === lock.hash;
  }

  /* ---------- PARTY MODAL ---------- */
  function renderPmRelChoices() {
    $("pmRelChoices").innerHTML = RELATIONS.map((r) =>
      `<button type="button" class="rel-choice${selectedPmRel === r.id ? " active" : ""}" data-pm-rel="${r.id}">${esc(r[activeLang])}</button>`
    ).join("");
  }

  function openPartyModal(partyId, prefillName = "", prefillRel = "customer") {
    const pt = partyId ? getParty(partyId) : null;
    $("partyModalTitleTxt").textContent = pt ? (activeLang === "hi" ? "पार्टी एडिट करें" : "Edit Party") : (activeLang === "hi" ? "नई पार्टी जोड़ें" : "Add New Party");
    $("pmEditId").value = pt ? pt.id : "";
    $("pmName").value = pt ? pt.name : prefillName;
    $("pmPhone").value = pt ? pt.phone : "";
    $("pmLimit").value = pt && pt.creditLimit > 0 ? String(pt.creditLimit) : "";
    $("pmAddress").value = pt ? pt.address : "";
    selectedPmRel = pt ? pt.relation : prefillRel;
    $("pmDeleteBtn").style.display = pt ? "inline-flex" : "none";
    renderPmRelChoices();
    openModal("partyModal");
    setTimeout(() => $("pmName").focus(), 90);
  }

  function handleSaveParty(e) {
    e.preventDefault();
    const editId = $("pmEditId").value.trim();
    const name = toTitleCaseSmart($("pmName").value);
    if (!name) { toast("Enter party name."); $("pmName").focus(); return; }

    const rec = {
      id: editId || makeId("p"),
      name,
      relation: selectedPmRel || "customer",
      phone: $("pmPhone").value.trim(),
      creditLimit: Math.max(0, round2(parseFloat($("pmLimit").value) || 0)),
      address: toTitleCaseSmart($("pmAddress").value),
      createdAt: editId ? ((getParty(editId) || {}).createdAt || localDateStr()) : localDateStr()
    };

    if (editId) {
      const idx = state.parties.findIndex((p) => p.id === editId);
      if (idx >= 0) state.parties[idx] = rec;
      toast(`${name} updated!`);
    } else {
      state.parties.push(rec);
      toast(`${name} added!`);
    }
    saveState();
    closeModal("partyModal");

    // If txModal is open, auto-select newly created party
    if ($("txModal").classList.contains("open")) {
      populatePartyDropdown(rec.id);
    }
    renderActiveView();
  }

  function handleDeleteParty() {
    const id = $("pmEditId").value.trim();
    const pt = getParty(id);
    if (!pt) return;
    if (!confirm(`Delete "${pt.name}" and ALL their ledger entries?`)) return;
    state.parties = state.parties.filter((p) => p.id !== id);
    state.transactions = state.transactions.filter((t) => t.partyId !== id);
    delete state.partySigns[id];
    saveState();
    closeModal("partyModal", true);
    if (activeView === "party" && activePartyId === id) {
      activePartyId = null;
      switchView("home", null, true);
    } else {
      renderActiveView();
    }
    toast(`${pt.name} deleted.`);
  }

  /* ---------- TRANSACTION MODAL (QUICK + ITEMIZED BILL) ---------- */
  function syncTxPartyUI(selectedId) {
    const hasParties = state.parties.length > 0;
    const row = $("tmPartySelectRow");
    const box = $("tmNoPartyBox");
    const hdrLink = $("tmQuickNewPartyBtn");

    if (row) row.style.display = hasParties ? "flex" : "none";
    if (hdrLink) hdrLink.style.display = hasParties ? "inline-flex" : "none";
    if (box) box.hidden = hasParties;

    if (!hasParties) {
      const ipbRel = $("ipbRel");
      if (ipbRel) {
        ipbRel.innerHTML = RELATIONS.map((r) => `<option value="${r.id}">${esc(r[activeLang])}</option>`).join("");
      }
      if ($("ipbName")) $("ipbName").value = "";
      return;
    }

    const sel = $("tmPartySelect");
    sel.innerHTML = state.parties
      .slice()
      .sort((a, b) => a.name.localeCompare(b.name))
      .map((p) => `<option value="${esc(p.id)}">${esc(p.name)} (${esc(relLabel(p.relation))})</option>`)
      .join("");
    if (selectedId && getParty(selectedId)) sel.value = selectedId;
  }

  function populatePartyDropdown(selectedId) {
    syncTxPartyUI(selectedId);
  }

  function createInlinePartyFromTxModal() {
    const nmEl = $("ipbName");
    const nm = toTitleCaseSmart(nmEl ? nmEl.value : "");
    if (!nm) {
      toast(activeLang === "hi" ? "पहले पार्टी का नाम लिखें।" : "Type a party name first.");
      if (nmEl) nmEl.focus();
      return null;
    }
    const rel = ($("ipbRel") && $("ipbRel").value) || "customer";
    const newPt = {
      id: makeId("p"),
      name: nm,
      relation: rel,
      phone: "",
      address: "",
      creditLimit: 0,
      createdAt: localDateStr()
    };
    state.parties.push(newPt);
    saveState();
    syncTxPartyUI(newPt.id);
    renderActiveView();
    toast(`${nm} added & selected!`);
    return newPt;
  }

  function setTxDir(dir) {
    txModalDir = dir === "got" ? "got" : "gave";
    $("tmDirGaveBtn").classList.toggle("active", txModalDir === "gave");
    $("tmDirGotBtn").classList.toggle("active", txModalDir === "got");
    $("tmPaidNowLabel").textContent = txModalDir === "gave" ? "Received Now (₹)" : "Paid Now (₹)";
    if (typeof updateBillTotals === "function") updateBillTotals();
  }

  function setTxMode(mode) {
    txModalMode = mode === "items" ? "items" : "quick";
    $("tmModeQuickBtn").classList.toggle("active", txModalMode === "quick");
    $("tmModeItemsBtn").classList.toggle("active", txModalMode === "items");
    $("tmQuickWrap").hidden = txModalMode !== "quick";
    $("tmItemsWrap").hidden = txModalMode !== "items";
    if (txModalMode === "items" && !txEditItems.length) {
      txEditItems.push({ name: "", qty: 1, unit: "PC", rate: "" });
      renderItemRows();
    }
    updateBillTotals();
  }

  function refreshItemDatalist() {
    $("savedItemsDatalist").innerHTML = Object.keys(state.itemCatalog)
      .sort()
      .map((nm) => `<option value="${esc(nm)}"></option>`)
      .join("");
  }

  function renderItemRows() {
    refreshItemDatalist();
    $("tmItemRows").innerHTML = txEditItems.map((it, idx) => {
      const unitNorm = normUnit(it.unit || "PC");
      const qty = Math.max(0, round2(parseFloat(it.qty) || 0));
      const rate = Math.max(0, round2(parseFloat(it.rate) || 0));
      const lineTot = round2(qty * rate);
      return `
        <div class="item-row" data-item-idx="${idx}">
          <div class="item-row-top">
            <input type="text" data-item-name="${idx}" list="savedItemsDatalist" class="title-cap" value="${esc(it.name)}" placeholder="Item (e.g. Cheeni, Biscuit)" />
            <span class="item-line-total" data-line-total="${idx}">${fmtINR(lineTot)}</span>
            <button type="button" class="del-item-btn" data-del-item="${idx}" aria-label="Remove item">&times;</button>
          </div>
          <div class="item-row-bottom">
            <input type="number" data-item-qty="${idx}" min="0" step="any" value="${esc(it.qty)}" placeholder="Qty" inputmode="decimal" />
            <select data-item-unit="${idx}" aria-label="Unit">
              ${UNITS.map((u) => `<option value="${u}"${unitNorm === u ? " selected" : ""}>${u}</option>`).join("")}
            </select>
            <input type="number" data-item-rate="${idx}" min="0" step="any" value="${esc(it.rate)}" placeholder="₹ Rate" inputmode="decimal" />
          </div>
        </div>
      `;
    }).join("");
    updateBillTotals();
  }

  function calcItemizedTotals() {
    let subtotal = 0;
    const clean = [];
    txEditItems.forEach((it) => {
      const qty = Math.max(0, round2(parseFloat(it.qty) || 0));
      const rate = Math.max(0, round2(parseFloat(it.rate) || 0));
      const name = toTitleCaseSmart(it.name);
      if (qty > 0 && rate > 0) {
        const total = round2(qty * rate);
        subtotal += total;
        clean.push({ name: name || "Item", qty, unit: normUnit(it.unit || "PC"), rate, total });
      }
    });
    subtotal = round2(subtotal);
    const discount = Math.max(0, round2(parseFloat($("tmDiscount").value) || 0));
    const afterDisc = Math.max(0, round2(subtotal - discount));
    const taxPct = Math.max(0, Math.min(100, round2(parseFloat($("tmTaxPct").value) || 0)));
    const taxAmt = round2((afterDisc * taxPct) / 100);
    const grandTotal = round2(afterDisc + taxAmt);
    const paidNow = Math.max(0, round2(parseFloat($("tmPaidNow").value) || 0));
    const remaining = round2(grandTotal - paidNow);
    return { clean, subtotal, discount, taxPct, taxAmt, grandTotal, paidNow, remaining };
  }

  function syncSaveBtnLabel() {
    const btn = $("tmSaveBtn");
    if (!btn) return;
    const base = (I18N[activeLang] && I18N[activeLang].btnSaveEntry) || "Save Entry";
    if (txModalMode === "items") {
      const b = calcItemizedTotals();
      btn.textContent = b.grandTotal > 0 ? `${base} • ${fmtINR(b.grandTotal)}` : base;
    } else {
      const amt = round2(parseFloat($("tmAmount").value) || 0);
      btn.textContent = amt > 0 ? `${base} • ${fmtINR(amt)}` : base;
    }
  }

  function updateBillTotals() {
    if (txModalMode !== "items") { syncSaveBtnLabel(); return; }
    txEditItems.forEach((it, idx) => {
      const el = document.querySelector(`[data-line-total="${idx}"]`);
      if (!el) return;
      const qty = Math.max(0, round2(parseFloat(it.qty) || 0));
      const rate = Math.max(0, round2(parseFloat(it.rate) || 0));
      el.textContent = fmtINR(round2(qty * rate));
    });
    const b = calcItemizedTotals();
    $("tmBillTotalBox").innerHTML = `
      <div><span>Subtotal (${b.clean.length} item${b.clean.length === 1 ? "" : "s"})</span><strong>${fmtINR(b.subtotal)}</strong></div>
      ${b.discount > 0 ? `<div><span>Discount</span><strong>−${fmtINR(b.discount)}</strong></div>` : ""}
      ${b.taxPct > 0 ? `<div><span>GST / Tax (${fmtNum(b.taxPct)}%)</span><strong>+${fmtINR(b.taxAmt)}</strong></div>` : ""}
      <div class="grand"><span>Total Bill</span><strong>${fmtINR(b.grandTotal)}</strong></div>
      ${b.paidNow > 0 ? `<div><span>${txModalDir === "gave" ? "Received Now" : "Paid Now"} (auto counter entry)</span><strong>${fmtINR(b.paidNow)} • Bal ${fmtINR(Math.max(0, b.remaining))}</strong></div>` : ""}
    `;
    syncSaveBtnLabel();
  }

  function openTxModal(opts = {}) {
    const editTx = opts.txId ? state.transactions.find((t) => t.id === opts.txId) : null;
    $("txModalTitleTxt").textContent = editTx ? (activeLang === "hi" ? "एंट्री एडिट करें" : "Edit Entry") : (activeLang === "hi" ? "नई एंट्री" : "New Entry");
    $("tmEditId").value = editTx ? editTx.id : "";

    populatePartyDropdown(editTx ? editTx.partyId : (opts.partyId || activePartyId));
    setTxDir(editTx ? editTx.dir : (opts.dir || "gave"));

    $("tmDate").value = editTx ? editTx.date : (opts.date || localDateStr());
    $("tmDueDate").value = editTx ? (editTx.dueDate || "") : (opts.dueDate || "");
    $("tmMode").value = editTx ? (editTx.mode || "Cash") : (opts.mode || "Cash");
    $("tmNote").value = editTx ? (editTx.note || "") : (opts.note || "");
    $("tmDiscount").value = editTx && editTx.discount > 0 ? String(editTx.discount) : "";
    $("tmTaxPct").value = editTx && editTx.taxPct > 0 ? String(editTx.taxPct) : "";
    $("tmPaidNow").value = "";

    txDraftPhoto = editTx ? (editTx.photo || "") : "";
    updatePhotoPreviewUI();

    if (editTx && editTx.items && editTx.items.length) {
      txEditItems = editTx.items.map((x) => ({ name: x.name, qty: x.qty, unit: normUnit(x.unit), rate: x.rate }));
      setTxMode("items");
      renderItemRows();
      $("tmAmount").value = "";
    } else if (opts.items && opts.items.length) {
      txEditItems = opts.items.map((x) => ({ name: x.name, qty: x.qty, unit: normUnit(x.unit), rate: x.rate }));
      setTxMode("items");
      renderItemRows();
      $("tmAmount").value = "";
    } else {
      txEditItems = [];
      setTxMode("quick");
      $("tmAmount").value = editTx ? String(editTx.amount) : (opts.amount ? String(opts.amount) : "");
    }

    $("tmDeleteBtn").style.display = editTx ? "inline-flex" : "none";
    syncSaveBtnLabel();
    openModal("txModal");
    const mb = document.querySelector("#txModal .modal-body"); if (mb) mb.scrollTop = 0;
  }

  function updatePhotoPreviewUI() {
    if (txDraftPhoto) {
      $("tmPhotoPreview").src = txDraftPhoto;
      $("tmPhotoPreview").style.display = "block";
      $("tmPhotoClearBtn").style.display = "grid";
      $("tmPhotoLbl").textContent = "Attached ✓";
    } else {
      $("tmPhotoPreview").style.display = "none";
      $("tmPhotoClearBtn").style.display = "none";
      $("tmPhotoLbl").textContent = "Attach";
    }
  }

  function handleSaveTx(e) {
    e.preventDefault();
    const editId = $("tmEditId").value.trim();
    let partyId = state.parties.length ? $("tmPartySelect").value : "";
    if (!partyId || !getParty(partyId)) {
      if ($("ipbName") && $("ipbName").value.trim()) {
        const created = createInlinePartyFromTxModal();
        if (created) partyId = created.id;
      }
    }
    if (!partyId || !getParty(partyId)) {
      toast(activeLang === "hi" ? "पहले पार्टी जोड़ें या चुनें।" : "Add or select a party first.");
      if (!state.parties.length && $("ipbName")) $("ipbName").focus();
      else openPartyModal(null);
      return;
    }

    let amount = 0, items = [], discount = 0, taxPct = 0, paidNow = 0;
    if (txModalMode === "items") {
      const b = calcItemizedTotals();
      if (!b.clean.length || b.grandTotal <= 0) {
        toast("Add at least 1 item with qty & rate.");
        return;
      }
      items = b.clean;
      discount = b.discount;
      taxPct = b.taxPct;
      amount = b.grandTotal;
      paidNow = editId ? 0 : b.paidNow;
      rememberCatalogItems(items);
    } else {
      const raw = parseFloat($("tmAmount").value);
      if (!Number.isFinite(raw) || raw <= 0) {
        toast("Enter a valid amount.");
        $("tmAmount").focus();
        return;
      }
      amount = round2(raw);
    }

    const noteVal = toTitleCaseSmart($("tmNote").value) || (items.length ? items.map((x) => x.name).slice(0, 3).join(", ") : "");
    const txRec = {
      id: editId || makeId("t"),
      partyId,
      dir: txModalDir,
      amount,
      date: $("tmDate").value || localDateStr(),
      dueDate: $("tmDueDate").value || "",
      mode: $("tmMode").value || "Cash",
      note: noteVal,
      lang: activeLang,
      items,
      discount,
      taxPct,
      photo: txDraftPhoto,
      createdAt: editId ? ((state.transactions.find((x) => x.id === editId) || {}).createdAt || Date.now()) : Date.now()
    };

    if (editId) {
      const idx = state.transactions.findIndex((t) => t.id === editId);
      if (idx >= 0) state.transactions[idx] = txRec;
      toast("Entry updated!");
    } else {
      state.transactions.push(txRec);
      // Auto create counter-entry if user entered partial payment inside itemized bill
      if (paidNow > 0 && paidNow <= amount) {
        state.transactions.push({
          id: makeId("t"),
          partyId,
          dir: txModalDir === "gave" ? "got" : "gave",
          amount: paidNow,
          date: txRec.date,
          dueDate: "",
          mode: txRec.mode === "Credit" ? "Cash" : txRec.mode,
          note: toTitleCaseSmart(txModalDir === "gave" ? "Partial Payment Received" : "Advance Paid Now"),
          lang: activeLang,
          items: [],
          discount: 0,
          taxPct: 0,
          photo: "",
          createdAt: Date.now() + 1
        });
      }
      toast(`${fmtINR(amount)} saved!`);
    }

    saveState();
    closeModal("txModal");
    renderActiveView();
  }

  function handleDeleteTx(txId) {
    if (!confirm("Delete this entry permanently?")) return;
    state.transactions = state.transactions.filter((t) => t.id !== txId);
    saveState();
    if ($("txModal").classList.contains("open")) closeModal("txModal", true);
    renderActiveView();
    toast("Entry deleted.");
  }

  /* ---------- SMART VOICE RECOGNITION ---------- */
  function startVoice(target) {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      showVoiceStatus("Voice mic is not supported on this browser — please type directly.", true);
      return;
    }
    if (isListening && recognition) {
      recognition.stop();
      return;
    }
    listeningTarget = target;
    recognition = new SR();
    recognition.lang = activeLang === "en" ? "en-IN" : "hi-IN";
    recognition.interimResults = true;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      isListening = true;
      $("voiceMicBtn").classList.add("listening");
      showVoiceStatus(activeLang === "hi" ? "सुन रहे हैं... बोलिए (जैसे: राजू को 500 दिया)" : "Listening... Speak clearly (e.g. Raju dost ko 500 diya)");
    };

    recognition.onresult = (e) => {
      let transcript = "";
      for (let i = 0; i < e.results.length; i++) {
        transcript += e.results[i][0].transcript;
      }
      if (listeningTarget === "note") {
        $("tmNote").value = toTitleCaseSmart(transcript);
      } else {
        $("smartInput").value = transcript;
      }
    };

    recognition.onerror = (e) => {
      showVoiceStatus(`Mic error (${e.error || "check permission"}). You can type directly.`, true);
    };

    recognition.onend = () => {
      isListening = false;
      $("voiceMicBtn").classList.remove("listening");
      if (listeningTarget === "smart" && $("smartInput").value.trim()) {
        showVoiceStatus("Heard! Reviewing entry...");
        triggerSmartParse();
      } else {
        setTimeout(() => { $("voiceStatusLine").hidden = true; }, 1800);
      }
    };

    try { recognition.start(); } catch (_) {
      showVoiceStatus("Could not start microphone.", true);
    }
  }

  function showVoiceStatus(msg, isErr = false) {
    const el = $("voiceStatusLine");
    el.hidden = false;
    el.textContent = msg;
    el.className = `voice-status${isErr ? " err" : ""}`;
  }

  function triggerSmartParse() {
    const txt = $("smartInput").value.trim();
    if (!txt) { toast("Speak or type an entry first."); return; }
    const parsed = parseSmartEntry(txt);
    if (!parsed) {
      showVoiceStatus("Could not detect an amount. Try: \"Raju ko 500 diya\"", true);
      $("smartPreviewBox").hidden = true;
      return;
    }
    pendingSmartParsed = parsed;
    renderSmartPreview();
  }

  function renderSmartPreview() {
    const p = pendingSmartParsed;
    const dict = I18N[activeLang];
    if (!p) { $("smartPreviewBox").hidden = true; return; }

    const dirBadge = p.dir === "gave"
      ? `<span class="txt-gave" style="font-weight:800;">${esc(dict.dirGaveFull)}</span>`
      : `<span class="txt-got" style="font-weight:800;">${esc(dict.dirGotFull)}</span>`;

    const itemsHtml = p.items.length
      ? `<div class="sp-items">${p.items.map((x) => `<span class="sp-item-pill">${esc(x.name)}: ${fmtNum(x.qty)} ${esc(x.unit)} = ${fmtINR(x.total)}</span>`).join("")}</div>`
      : "";

    $("smartPreviewBox").hidden = false;
    $("smartPreviewBox").innerHTML = `
      <div class="sp-head">
        <strong><svg class="ico sm" viewBox="0 0 24 24"><use href="#i-spark"/></svg> Parsed Preview</strong>
        <button type="button" class="text-btn" id="spFlipDirBtn">Switch Gave/Got</button>
      </div>
      <div class="sp-grid">
        <div><small>Party ${p.isNewParty ? "(New)" : "(Saved)"}</small><strong>${esc(p.partyName)}</strong></div>
        <div><small>Relation</small><strong>${esc(relLabel(p.relation))}</strong></div>
        <div><small>Direction</small>${dirBadge}</div>
        <div><small>Amount</small><strong style="font-family:var(--mono);font-size:15px;">${fmtINR(p.amount)}</strong></div>
        <div><small>Date / Mode</small><strong>${fmtDateIN(p.date)} • ${esc(p.mode)}</strong></div>
        <div><small>Remark</small><strong>${esc(p.note)}</strong></div>
      </div>
      ${itemsHtml}
      <div class="sp-actions">
        <button type="button" class="btn btn-primary btn-sm" id="spConfirmBtn"><svg class="ico sm" viewBox="0 0 24 24"><use href="#i-check"/></svg> ${esc(dict.confirmSave)}</button>
        <button type="button" class="btn btn-sm" id="spEditFullBtn">${esc(dict.editFull)}</button>
        <button type="button" class="btn btn-sm" id="spCancelBtn">${esc(dict.cancel)}</button>
      </div>
    `;

    on($("spFlipDirBtn"), "click", () => {
      pendingSmartParsed.dir = pendingSmartParsed.dir === "gave" ? "got" : "gave";
      renderSmartPreview();
    });
    on($("spCancelBtn"), "click", () => { pendingSmartParsed = null; $("smartPreviewBox").hidden = true; });
    on($("spConfirmBtn"), "click", () => {
      const d = pendingSmartParsed;
      if (!d) return;
      let partyId = d.partyId;
      if (!partyId || !getParty(partyId)) {
        const newPt = {
          id: makeId("p"),
          name: toTitleCaseSmart(d.partyName),
          relation: d.relation || "customer",
          phone: "",
          address: "",
          creditLimit: 0,
          createdAt: localDateStr()
        };
        state.parties.push(newPt);
        partyId = newPt.id;
      }
      if (d.items.length) rememberCatalogItems(d.items);
      state.transactions.push({
        id: makeId("t"),
        partyId,
        dir: d.dir,
        amount: d.amount,
        date: d.date,
        dueDate: "",
        mode: d.mode,
        note: toTitleCaseSmart(d.note),
        lang: activeLang,
        items: d.items,
        discount: 0,
        taxPct: 0,
        photo: "",
        createdAt: Date.now()
      });
      saveState();
      pendingSmartParsed = null;
      $("smartPreviewBox").hidden = true;
      $("smartInput").value = "";
      $("voiceStatusLine").hidden = true;
      renderActiveView();
      toast(`${fmtINR(d.amount)} saved to ${d.partyName}!`);
    });
    on($("spEditFullBtn"), "click", () => {
      const d = pendingSmartParsed;
      if (!d) return;
      let partyId = d.partyId;
      if (!partyId || !getParty(partyId)) {
        const newPt = { id: makeId("p"), name: toTitleCaseSmart(d.partyName), relation: d.relation || "customer", phone: "", address: "", creditLimit: 0, createdAt: localDateStr() };
        state.parties.push(newPt);
        saveState();
        partyId = newPt.id;
      }
      pendingSmartParsed = null;
      $("smartPreviewBox").hidden = true;
      openTxModal({ partyId, dir: d.dir, amount: d.amount, date: d.date, mode: d.mode, note: d.note, items: d.items });
    });
  }

  /* ---------- STATEMENT / A4 PRINT & WHATSAPP ---------- */
  function buildWaMessage(pt) {
    const st = calcPartyStats(pt.id);
    const biz = state.meta.bizName.trim() || "HisaabOS";
    const status = st.balance > 0.009
      ? (activeLang === "hi" ? "बाकी (लेना है)" : activeLang === "hinglish" ? "Baaki (Lena Hai)" : "Pending Receivable")
      : st.balance < -0.009
        ? (activeLang === "hi" ? "जमा / देना है" : activeLang === "hinglish" ? "Dena Hai" : "Pending Payable")
        : (activeLang === "hi" ? "हिसाब बराबर" : "Settled");

    const recent = st.txs.slice(-5).map((t) => {
      const itemStr = t.items && t.items.length ? ` [${t.items.map((x) => `${x.name} ${fmtNum(x.qty)}${x.unit}`).join(", ")}]` : "";
      return `• ${fmtDateIN(t.date)}: ${t.dir === "gave" ? "+" : "−"}${fmtINR(t.amount)} (${t.note || t.mode})${itemStr}`;
    });

    const lines = [
      `*${biz} — Account Statement*`,
      `Name: *${pt.name}* (${relLabel(pt.relation)})`,
      `Status: *${status}*`,
      `Net Balance: *${fmtINR(Math.abs(st.balance))}*`,
      st.activeDueDate ? `Due Date: ${fmtDateIN(st.activeDueDate)}` : "",
      "----------------",
      ...recent,
      "----------------",
      state.meta.bizUpi ? `Pay via UPI: ${state.meta.bizUpi}` : "",
      `Generated via HisaabOS • ${fmtDateIN(localDateStr())}`
    ].filter(Boolean);
    return lines.join("\n");
  }

  function renderStatementSheet(pt) {
    const st = calcPartyStats(pt.id);
    const biz = state.meta.bizName.trim() || "HisaabOS Ledger";
    const ownerSign = state.meta.ownerSign;
    const partySign = safeImgDataUrl(state.partySigns[pt.id]);
    const balTitle = st.balance > 0.009 ? "Net Receivable" : st.balance < -0.009 ? "Net Payable" : "Account Clear";

    const rowsHtml = st.txs.length
      ? st.txs.map((t) => {
          const itemLines = t.items && t.items.length
            ? `<div class="stmt-sub-items">${t.items.map((x) => `${esc(x.name)} (${fmtNum(x.qty)} ${esc(x.unit)} × ${fmtINR(x.rate)})`).join(" • ")}</div>`
            : "";
          return `
            <tr>
              <td style="white-space:nowrap;">${fmtDateIN(t.date)}</td>
              <td><strong>${esc(t.note || (t.dir === "gave" ? "Given" : "Received"))}</strong> <span style="font-size:10px;color:#64748b;">[${esc(t.mode)}]</span>${itemLines}</td>
              <td class="num g">${t.dir === "gave" ? fmtINR(t.amount) : "—"}</td>
              <td class="num r">${t.dir === "got" ? fmtINR(t.amount) : "—"}</td>
              <td class="num"><strong>${fmtINR(Math.abs(t.running))}</strong> <span style="font-size:9px;color:#64748b;">${t.running > 0 ? "L" : t.running < 0 ? "D" : ""}</span></td>
            </tr>
          `;
        }).join("")
      : `<tr><td colspan="5" style="text-align:center;color:#64748b;padding:18px;">No transactions recorded yet.</td></tr>`;

    $("statementSheet").innerHTML = `
      <div class="stmt-bar"></div>
      <div class="stmt-body">
        <div class="stmt-header">
          <div class="stmt-brand">
            <strong>${esc(biz)}</strong>
            ${state.meta.bizAddress ? `<small>${esc(state.meta.bizAddress)}</small>` : ""}
            ${state.meta.bizPhone ? `<small>Mob: ${esc(state.meta.bizPhone)}${state.meta.bizGst ? ` • GSTIN: ${esc(state.meta.bizGst)}` : ""}</small>` : ""}
          </div>
          <div class="stmt-right">
            <span class="stmt-badge">ACCOUNT STATEMENT</span><br/>
            Date: ${fmtDateIN(localDateStr())}<br/>
            Entries: ${st.count}
          </div>
        </div>

        <div class="stmt-parties">
          <div class="stmt-party-box">
            <small>From / Ledger Owner</small>
            <strong>${esc(biz)}</strong>
            ${state.meta.bizUpi ? `<span>UPI: ${esc(state.meta.bizUpi)}</span>` : ""}
          </div>
          <div class="stmt-party-box alt">
            <small>To / ${esc(relLabel(pt.relation))}</small>
            <strong>${esc(pt.name)}</strong>
            <span>${esc([pt.phone, pt.address].filter(Boolean).join(" • ") || "Verified Party Record")}</span>
          </div>
        </div>

        <div class="stmt-kpis">
          <div class="stmt-kpi gave"><small>Total Gave (Debit)</small><strong>${fmtINR(st.sumGave)}</strong></div>
          <div class="stmt-kpi got"><small>Total Got (Credit)</small><strong>${fmtINR(st.sumGot)}</strong></div>
          <div class="stmt-kpi net"><small>${balTitle}</small><strong>${fmtINR(Math.abs(st.balance))}</strong></div>
        </div>

        <table class="stmt-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Particulars &amp; Items</th>
              <th class="num">Gave (₹)</th>
              <th class="num">Got (₹)</th>
              <th class="num">Balance</th>
            </tr>
          </thead>
          <tbody>${rowsHtml}</tbody>
        </table>

        <div class="stmt-bottom">
          ${state.meta.bizQr || state.meta.bizUpi ? `
            <div class="stmt-upi-block">
              ${state.meta.bizQr ? `<img src="${state.meta.bizQr}" class="stmt-qr-img" alt="UPI QR" />` : ""}
              <div>
                <strong>Pay via UPI</strong><br/>
                ${state.meta.bizUpi ? `<span>${esc(state.meta.bizUpi)}</span>` : "<span>Scan QR to pay</span>"}
              </div>
            </div>
          ` : `<div></div>`}
          <div class="stmt-signs">
            <button type="button" class="stmt-sign-box" data-stmt-sign="owner">
              <div class="stmt-sign-area${ownerSign ? " signed" : ""}">
                ${ownerSign ? `<img src="${ownerSign}" alt="Owner sign" />` : `<span class="stmt-sign-hint">Tap to sign</span>`}
              </div>
              <span class="stmt-sign-lbl">Owner Sign</span>
            </button>
            <button type="button" class="stmt-sign-box" data-stmt-sign="party">
              <div class="stmt-sign-area${partySign ? " signed" : ""}">
                ${partySign ? `<img src="${partySign}" alt="Party sign" />` : `<span class="stmt-sign-hint">Tap to sign</span>`}
              </div>
              <span class="stmt-sign-lbl">Party Sign</span>
            </button>
          </div>
        </div>

        <div class="stmt-foot">HisaabOS Smart Ledger • Informal record summary — verify all entries before final settlement.</div>
      </div>
    `;
  }

  /* ---------- SIGNATURE PAD ---------- */
  function setupSignCanvas(existingUrl) {
    const canvas = $("signCanvas");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    signCanvasW = Math.max(240, Math.floor(canvas.getBoundingClientRect().width) || 380);
    signCanvasH = 180;
    canvas.width = Math.round(signCanvasW * dpr);
    canvas.height = Math.round(signCanvasH * dpr);
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, signCanvasW, signCanvasH);
    ctx.strokeStyle = "#0f172a";
    ctx.fillStyle = "#0f172a";
    ctx.lineWidth = 2.4;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    signHasInk = false;

    if (existingUrl) {
      const img = new Image();
      img.onload = () => {
        const s = Math.min(signCanvasW / img.width, signCanvasH / img.height);
        ctx.drawImage(img, (signCanvasW - img.width * s) / 2, (signCanvasH - img.height * s) / 2, img.width * s, img.height * s);
        signHasInk = true;
      };
      img.src = existingUrl;
    }
  }

  function openSignModal(role) {
    if (!activePartyId) return;
    activeSignRole = role === "party" ? "party" : "owner";
    const existing = activeSignRole === "owner" ? state.meta.ownerSign : safeImgDataUrl(state.partySigns[activePartyId]);
    $("signModalTitleTxt").textContent = activeSignRole === "owner" ? "Owner / Business Signature" : "Party Signature";
    $("signRemoveBtn").style.display = existing ? "inline-flex" : "none";
    openModal("signModal");
    requestAnimationFrame(() => setupSignCanvas(existing));
  }

  /* ---------- DEMO, BACKUP, RESTORE & CSV ---------- */
  function loadDemoData() {
    if (state.parties.length && !confirm("Add sample parties & itemized bills alongside your existing data?")) return;
    const t = localDateStr();
    const p1 = makeId("p"), p2 = makeId("p"), p3 = makeId("p"), p4 = makeId("p");
    state.parties.push(
      { id: p1, name: "Raju Sharma", relation: "friend", phone: "9876543210", address: "Model Town", creditLimit: 5000, createdAt: t },
      { id: p2, name: "Gupta Kirana Store", relation: "shopkeeper", phone: "9811223344", address: "Main Bazaar", creditLimit: 0, createdAt: t },
      { id: p3, name: "Sharma Wholesale Traders", relation: "supplier", phone: "9822334455", address: "Mandi Gate", creditLimit: 20000, createdAt: t },
      { id: p4, name: "Amit Verma", relation: "customer", phone: "9833445566", address: "Civil Lines", creditLimit: 3000, createdAt: t }
    );
    state.transactions.push(
      { id: makeId("t"), partyId: p1, dir: "gave", amount: 1500, date: shiftDate(t, -12), dueDate: shiftDate(t, -2), mode: "UPI", note: "Bike Repair Udhaar", lang: activeLang, items: [], discount: 0, taxPct: 0, photo: "", createdAt: Date.now() - 50000 },
      { id: makeId("t"), partyId: p1, dir: "got", amount: 500, date: shiftDate(t, -4), dueDate: "", mode: "Cash", note: "Partial Return", lang: activeLang, items: [], discount: 0, taxPct: 0, photo: "", createdAt: Date.now() - 40000 },
      { id: makeId("t"), partyId: p2, dir: "got", amount: 460, date: shiftDate(t, -2), dueDate: "", mode: "Credit", note: "Monthly Ration Samaan", lang: activeLang, items: [
        { name: "Cheeni", qty: 2, unit: "KG", rate: 45, total: 90 },
        { name: "Mustard Oil", qty: 1, unit: "L", rate: 170, total: 170 },
        { name: "Chai Patti", qty: 1, unit: "PKT", rate: 200, total: 200 }
      ], discount: 0, taxPct: 0, photo: "", createdAt: Date.now() - 30000 },
      { id: makeId("t"), partyId: p3, dir: "got", amount: 4800, date: shiftDate(t, -8), dueDate: shiftDate(t, 5), mode: "Bank", note: "Stock Purchase Invoice #104", lang: activeLang, items: [
        { name: "Packing Box", qty: 20, unit: "PC", rate: 90, total: 1800 },
        { name: "Raw Material Roll", qty: 3, unit: "SET", rate: 1000, total: 3000 }
      ], discount: 0, taxPct: 0, photo: "", createdAt: Date.now() - 20000 },
      { id: makeId("t"), partyId: p4, dir: "gave", amount: 2250, date: shiftDate(t, -1), dueDate: shiftDate(t, 7), mode: "Cash", note: "Seat Cover Order Bill", lang: activeLang, items: [
        { name: "Seat Cover Premium", qty: 3, unit: "SET", rate: 750, total: 2250 }
      ], discount: 0, taxPct: 0, photo: "", createdAt: Date.now() - 10000 }
    );
    rememberCatalogItems([
      { name: "Cheeni", rate: 45, unit: "KG" },
      { name: "Mustard Oil", rate: 170, unit: "L" },
      { name: "Chai Patti", rate: 200, unit: "PKT" }
    ]);
    if (!state.meta.bizName) state.meta.bizName = "Ansari Enterprises";
    saveState();
    renderActiveView();
    toast("Sample Khata loaded! Explore any account.");
  }

  function exportJsonBackup() {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `hisaabos-backup-${localDateStr()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast("JSON backup downloaded!");
  }

  function handleRestoreFile(file) {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || ""));
        if (!parsed || !Array.isArray(parsed.parties)) throw new Error("Invalid");
        if (!confirm(`Restore ${parsed.parties.length} parties and ${(parsed.transactions || []).length} entries? This replaces current device data.`)) return;
        state = normalizeState(parsed);
        saveState();
        switchView("home", null, true);
        toast("Backup restored!");
      } catch (_) {
        toast("Invalid backup JSON file.");
      }
    };
    reader.readAsText(file);
  }

  function exportCsv() {
    if (!state.transactions.length) { toast("No entries to export."); return; }
    const cell = (v) => {
      let s = String(v == null ? "" : v).replace(/\r?\n/g, " ");
      if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
      return `"${s.replace(/"/g, '""')}"`;
    };
    const rows = [
      ["Date", "Party Name", "Relation", "Direction", "Amount (INR)", "Mode", "Due Date", "Note", "Items Breakdown"].map(cell).join(",")
    ];
    state.transactions.slice().sort((a, b) => b.date.localeCompare(a.date)).forEach((t) => {
      const pt = getParty(t.partyId);
      const itemStr = (t.items || []).map((x) => `${x.name} (${x.qty} ${x.unit} x ${x.rate})`).join(" | ");
      rows.push([t.date, pt ? pt.name : "Deleted", pt ? pt.relation : "", t.dir === "gave" ? "GAVE (Lena)" : "GOT (Dena)", t.amount, t.mode, t.dueDate || "", t.note || "", itemStr].map(cell).join(","));
    });
    const blob = new Blob(["\uFEFF" + rows.join("\r\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `hisaabos-ledger-${localDateStr()}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast("CSV exported!");
  }

  /* ---------- INIT ---------- */
  function init() {
    // Splash
    const splash = $("appSplash");
    if (splash) {
      setTimeout(() => splash.classList.add("hide"), 680);
      setTimeout(() => { if (splash.parentNode) splash.parentNode.removeChild(splash); }, 1200);
    }

    // History Popstate
    try { history.replaceState({ app: "hos", view: "home" }, ""); } catch (_) {}
    window.addEventListener("popstate", (e) => {
      if (ignoreNextPop) { ignoreNextPop = false; return; }
      if (modalStack.length > 0) { closeModal(modalStack[modalStack.length - 1], true); return; }
      if (e.state && e.state.view) switchView(e.state.view, e.state.partyId || null, true);
      else if (activeView !== "home") switchView("home", null, true);
    });

    // Restore Theme, Lang & Privacy Mask
    let savedTheme = "light", savedLang = "en", savedMask = false;
    try {
      savedTheme = localStorage.getItem(THEME_KEY) || "light";
      savedLang = localStorage.getItem(LANG_KEY) || "en";
      savedMask = localStorage.getItem(MASK_KEY) === "1";
    } catch (_) {}
    applyTheme(savedTheme);
    applyMask(savedMask);
    applyLanguage(savedLang);

    // Password Lock Check on Open
    if (state.settings.lock.enabled && state.settings.lock.autoLockMin !== "0") {
      showLockScreen();
    }

    // Idle auto-lock checker
    ["click", "keydown", "touchstart"].forEach((ev) => {
      document.addEventListener(ev, () => { lastActivityAt = Date.now(); }, { passive: true });
    });
    setInterval(() => {
      const mins = parseInt(state.settings.lock.autoLockMin, 10);
      if (isUnlocked && state.settings.lock.enabled && mins > 0) {
        if (Date.now() - lastActivityAt > mins * 60000) showLockScreen();
      }
    }, 15000);

    // Auto Title-Case on blur across all .title-cap inputs
    document.addEventListener("blur", (e) => {
      if (e.target && e.target.classList && e.target.classList.contains("title-cap")) {
        e.target.value = toTitleCaseSmart(e.target.value);
      }
    }, true);

    // Lock Screen Events
    on($("toggleUnlockEyeBtn"), "click", () => {
      const inp = $("unlockPassInput");
      inp.type = inp.type === "password" ? "text" : "password";
    });
    on($("lockHintBtn"), "click", () => {
      $("lockHintText").textContent = state.settings.lock.hint ? `Hint: ${state.settings.lock.hint}` : "";
    });
    on($("unlockForm"), "submit", async (e) => {
      e.preventDefault();
      const ok = await verifyCurrentPassword($("unlockPassInput").value);
      if (ok) {
        hideLockScreen();
        toast("Vault unlocked!");
      } else {
        $("lockErrorMsg").textContent = activeLang === "hi" ? "गलत पासवर्ड या पिन!" : "Wrong password or PIN. Try again.";
        $("unlockPassInput").select();
      }
    });

    // Topbar & Nav
    on($("topBrandBtn"), "click", () => switchView("home"));
    on($("langSelect"), "change", (e) => applyLanguage(e.target.value));
    on($("prefLangSelect"), "change", (e) => applyLanguage(e.target.value));
    on($("themeToggleBtn"), "click", () => applyTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark"));
    on($("privacyMaskBtn"), "click", () => applyMask(!privacyMasked));
    on($("quickLockBtn"), "click", showLockScreen);

    document.querySelectorAll(".nav-item[data-view]").forEach((b) => {
      on(b, "click", () => switchView(b.getAttribute("data-view")));
    });

    // Close modals buttons & backdrop click
    document.querySelectorAll("[data-close-modal]").forEach((b) => {
      on(b, "click", () => closeModal(b.getAttribute("data-close-modal")));
    });
    document.querySelectorAll(".modal-backdrop").forEach((bd) => {
      on(bd, "click", (e) => { if (e.target === bd) closeModal(bd.id); });
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modalStack.length) closeModal(modalStack[modalStack.length - 1]);
    });

    // Overview Events
    on($("heroAddPartyBtn"), "click", () => openPartyModal(null));
    on($("heroAddEntryBtn"), "click", () => openTxModal({}));
    on($("deskNewEntryBtn"), "click", () => openTxModal({}));
    on($("fabAddBtn"), "click", () => openTxModal({}));
    on($("homeSearch"), "input", renderHome);
    on($("homeSort"), "change", renderHome);
    on($("overdueJumpBtn"), "click", () => switchView("insights"));

    on($("relationPills"), "click", (e) => {
      const b = e.target.closest("[data-rel-flt]");
      if (b) { activeRelationFilter = b.getAttribute("data-rel-flt"); renderHome(); }
    });
    on($("partyGrid"), "click", (e) => {
      const c = e.target.closest("[data-open-party]");
      if (c) { activePtFilter = "all"; switchView("party", c.getAttribute("data-open-party")); }
    });

    // Smart Voice Bar
    on($("voiceMicBtn"), "click", () => startVoice("smart"));
    on($("smartParseBtn"), "click", triggerSmartParse);
    on($("smartInput"), "keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); triggerSmartParse(); } });
    on($("smartHintChips"), "click", (e) => {
      const h = e.target.closest("[data-hint]");
      if (!h) return;
      $("smartInput").value = h.getAttribute("data-hint");
      triggerSmartParse();
    });

    // Party View Events
    on($("ptBackBtn"), "click", () => {
      if (history.state && history.state.view === "party" && !history.state.modal) {
        try { history.back(); return; } catch (_) {}
      }
      switchView("home", null, true);
    });
    on($("ptEditBtn"), "click", () => { if (activePartyId) openPartyModal(activePartyId); });
    on($("ptCallBtn"), "click", () => {
      const pt = getParty(activePartyId);
      if (pt && pt.phone) window.location.href = `tel:${pt.phone.replace(/\D/g, "")}`;
      else toast("Add phone number in Edit Party first.");
    });
    on($("ptWaBtn"), "click", () => {
      const pt = getParty(activePartyId);
      if (!pt) return;
      const msg = buildWaMessage(pt);
      copyText(msg);
      window.open(waUrl(pt.phone, msg), "_blank", "noopener");
    });
    on($("ptSettleBtn"), "click", () => {
      const pt = getParty(activePartyId);
      if (!pt) return;
      const st = calcPartyStats(pt.id);
      if (Math.abs(st.balance) <= 0.009) { toast("Account is already settled!"); return; }
      openTxModal({
        partyId: pt.id,
        dir: st.balance > 0 ? "got" : "gave",
        amount: Math.abs(st.balance),
        mode: "Cash",
        note: toTitleCaseSmart("Full Balance Settled")
      });
    });
    on($("ptStatementBtn"), "click", () => {
      const pt = getParty(activePartyId);
      if (!pt) return;
      renderStatementSheet(pt);
      openModal("statementModal");
    });
    on($("ptFilterPills"), "click", (e) => {
      const b = e.target.closest("[data-pt-filter]");
      if (b) { activePtFilter = b.getAttribute("data-pt-filter"); renderPartyView(); }
    });
    on($("dockGaveBtn"), "click", () => openTxModal({ partyId: activePartyId, dir: "gave" }));
    on($("dockGotBtn"), "click", () => openTxModal({ partyId: activePartyId, dir: "got" }));

    // Shared Tx Timeline Click Delegation
    const handleTxClick = (e) => {
      const editBtn = e.target.closest("[data-edit-tx]");
      const delBtn = e.target.closest("[data-del-tx]");
      const photoEl = e.target.closest("[data-view-photo]");
      if (editBtn) openTxModal({ txId: editBtn.getAttribute("data-edit-tx") });
      else if (delBtn) handleDeleteTx(delBtn.getAttribute("data-del-tx"));
      else if (photoEl) {
        const tx = state.transactions.find((t) => t.id === photoEl.getAttribute("data-view-photo"));
        if (tx && tx.photo) {
          $("photoViewerImg").src = tx.photo;
          openModal("photoModal");
        }
      }
    };
    on($("ptTxList"), "click", handleTxClick);
    on($("lbTxList"), "click", handleTxClick);

    // Daybook Events
    on($("lbPrevMoBtn"), "click", () => { activeDaybookMonth = shiftMonth(activeDaybookMonth, -1); renderDaybook(); });
    on($("lbNextMoBtn"), "click", () => { activeDaybookMonth = shiftMonth(activeDaybookMonth, 1); renderDaybook(); });
    on($("lbSearch"), "input", renderDaybook);
    on($("lbExportCsvBtn"), "click", exportCsv);
    on($("lbDirSeg"), "click", (e) => {
      const b = e.target.closest("[data-lb-dir]");
      if (!b) return;
      activeDaybookDir = b.getAttribute("data-lb-dir");
      document.querySelectorAll("#lbDirSeg button").forEach((x) => x.classList.toggle("active", x === b));
      renderDaybook();
    });

    // Insights Events
    on($("anDueList"), "click", (e) => {
      const b = e.target.closest("[data-due-wa]");
      if (!b) return;
      const pt = getParty(b.getAttribute("data-due-wa"));
      if (pt) {
        const msg = buildWaMessage(pt);
        copyText(msg);
        window.open(waUrl(pt.phone, msg), "_blank", "noopener");
      }
    });
    const openRankParty = (e) => {
      const r = e.target.closest("[data-open-party]");
      if (r) { activePtFilter = "all"; switchView("party", r.getAttribute("data-open-party")); }
    };
    on($("anTopGetList"), "click", openRankParty);
    on($("anTopGiveList"), "click", openRankParty);
    ["calcAmt", "calcRate", "calcMonths"].forEach((id) => on($(id), "input", updateInterestCalc));

    // Party Modal Events
    on($("pmRelChoices"), "click", (e) => {
      const b = e.target.closest("[data-pm-rel]");
      if (b) { selectedPmRel = b.getAttribute("data-pm-rel"); renderPmRelChoices(); }
    });
    on($("partyForm"), "submit", handleSaveParty);
    on($("pmDeleteBtn"), "click", handleDeleteParty);

    // Transaction Modal Events
    on($("tmDirGaveBtn"), "click", () => setTxDir("gave"));
    on($("tmDirGotBtn"), "click", () => setTxDir("got"));
    on($("tmQuickNewPartyBtn"), "click", () => openPartyModal(null));
    on($("tmQuickNewSideBtn"), "click", () => openPartyModal(null));
    on($("ipbAddBtn"), "click", createInlinePartyFromTxModal);
    on($("ipbMoreBtn"), "click", () => {
      const typed = $("ipbName") ? toTitleCaseSmart($("ipbName").value) : "";
      const rel = ($("ipbRel") && $("ipbRel").value) || "customer";
      openPartyModal(null, typed, rel);
    });
    on($("ipbName"), "keydown", (e) => {
      if (e.key === "Enter") { e.preventDefault(); createInlinePartyFromTxModal(); }
    });
    on($("tmAmount"), "input", syncSaveBtnLabel);
    on($("tmModeQuickBtn"), "click", () => setTxMode("quick"));
    on($("tmModeItemsBtn"), "click", () => setTxMode("items"));
    on($("tmAddItemRowBtn"), "click", () => {
      txEditItems.push({ name: "", qty: 1, unit: "PC", rate: "" });
      renderItemRows();
    });
    on($("tmItemRows"), "input", (e) => {
      const el = e.target;
      const row = el.closest("[data-item-idx]");
      if (!row) return;
      const i = Number(row.getAttribute("data-item-idx"));
      if (!txEditItems[i]) return;
      if (el.hasAttribute("data-item-name")) {
        txEditItems[i].name = el.value;
        // Auto fill last known rate & unit from catalog
        const match = state.itemCatalog[toTitleCaseSmart(el.value)];
        if (match && !txEditItems[i].rate) {
          txEditItems[i].rate = match.rate;
          txEditItems[i].unit = normUnit(match.unit);
          const rInp = row.querySelector(`[data-item-rate="${i}"]`);
          const uSel = row.querySelector(`[data-item-unit="${i}"]`);
          if (rInp) rInp.value = match.rate;
          if (uSel) uSel.value = normUnit(match.unit);
        }
      } else if (el.hasAttribute("data-item-qty")) txEditItems[i].qty = el.value;
      else if (el.hasAttribute("data-item-rate")) txEditItems[i].rate = el.value;
      updateBillTotals();
    });
    on($("tmItemRows"), "change", (e) => {
      const el = e.target;
      const row = el.closest("[data-item-idx]");
      if (!row) return;
      const i = Number(row.getAttribute("data-item-idx"));
      if (el.hasAttribute("data-item-unit") && txEditItems[i]) txEditItems[i].unit = el.value;
      updateBillTotals();
    });
    on($("tmItemRows"), "click", (e) => {
      const b = e.target.closest("[data-del-item]");
      if (!b) return;
      txEditItems.splice(Number(b.getAttribute("data-del-item")), 1);
      renderItemRows();
    });
    ["tmDiscount", "tmTaxPct", "tmPaidNow"].forEach((id) => on($(id), "input", updateBillTotals));
    on($("tmPhotoBtn"), "click", () => $("tmPhotoInput").click());
    on($("tmPhotoInput"), "change", async (e) => {
      const f = e.target.files && e.target.files[0];
      if (!f) return;
      try {
        txDraftPhoto = await compressImageFile(f, 880, 0.66);
        updatePhotoPreviewUI();
        toast("Photo attached!");
      } catch (_) { toast("Could not load photo."); }
      e.target.value = "";
    });
    on($("tmPhotoClearBtn"), "click", () => { txDraftPhoto = ""; updatePhotoPreviewUI(); });
    on($("tmNoteMicBtn"), "click", () => startVoice("note"));
    on($("txForm"), "submit", handleSaveTx);
    on($("tmDeleteBtn"), "click", () => {
      const id = $("tmEditId").value.trim();
      if (id) handleDeleteTx(id);
    });

    // Statement & Signatures
    on($("statementSheet"), "click", (e) => {
      const b = e.target.closest("[data-stmt-sign]");
      if (b) openSignModal(b.getAttribute("data-stmt-sign"));
    });
    on($("stmtWaBtn"), "click", () => {
      const pt = getParty(activePartyId);
      if (!pt) return;
      const msg = buildWaMessage(pt);
      copyText(msg);
      window.open(waUrl(pt.phone, msg), "_blank", "noopener");
    });
    on($("stmtCopyBtn"), "click", () => {
      const pt = getParty(activePartyId);
      if (pt) copyText(buildWaMessage(pt)).then(() => toast("Statement copied!"));
    });
    on($("stmtPrintBtn"), "click", () => {
      document.body.classList.add("printing-stmt");
      window.print();
    });
    window.addEventListener("afterprint", () => document.body.classList.remove("printing-stmt"));

    // Sign Canvas Drawing
    const signCanvas = $("signCanvas");
    on(signCanvas, "pointerdown", (e) => {
      e.preventDefault();
      signDrawing = true;
      signHasInk = true;
      try { signCanvas.setPointerCapture(e.pointerId); } catch (_) {}
      const rect = signCanvas.getBoundingClientRect();
      const x = e.clientX - rect.left, y = e.clientY - rect.top;
      const ctx = signCanvas.getContext("2d");
      ctx.beginPath(); ctx.arc(x, y, 1.2, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.moveTo(x, y);
    });
    on(signCanvas, "pointermove", (e) => {
      if (!signDrawing) return;
      e.preventDefault();
      const rect = signCanvas.getBoundingClientRect();
      const ctx = signCanvas.getContext("2d");
      ctx.lineTo(e.clientX - rect.left, e.clientY - rect.top);
      ctx.stroke();
    });
    ["pointerup", "pointercancel", "pointerleave"].forEach((ev) => on(signCanvas, ev, () => { signDrawing = false; }));
    on($("signClearPadBtn"), "click", () => {
      signCanvas.getContext("2d").clearRect(0, 0, signCanvasW, signCanvasH);
      signHasInk = false;
    });
    on($("signRemoveBtn"), "click", () => {
      if (activeSignRole === "owner") state.meta.ownerSign = "";
      else if (activePartyId) delete state.partySigns[activePartyId];
      saveState();
      closeModal("signModal");
      const pt = getParty(activePartyId);
      if (pt) renderStatementSheet(pt);
      toast("Signature removed.");
    });
    on($("signSaveBtn"), "click", () => {
      if (!signHasInk) { toast("Draw a signature first."); return; }
      const url = signCanvas.toDataURL("image/png");
      if (activeSignRole === "owner") state.meta.ownerSign = url;
      else if (activePartyId) state.partySigns[activePartyId] = url;
      saveState();
      closeModal("signModal");
      const pt = getParty(activePartyId);
      if (pt) renderStatementSheet(pt);
      toast("Signature saved!");
    });

    // Settings & Security Events
    on($("saveBizBtn"), "click", () => {
      state.meta.bizName = toTitleCaseSmart($("bizName").value);
      state.meta.bizPhone = $("bizPhone").value.trim();
      state.meta.bizUpi = $("bizUpi").value.trim();
      state.meta.bizGst = $("bizGst").value.trim().toUpperCase();
      state.meta.bizAddress = toTitleCaseSmart($("bizAddress").value);
      saveState();
      renderSettings();
      toast("Business profile saved!");
    });
    on($("uploadQrBtn"), "click", () => $("qrFileInput").click());
    on($("qrFileInput"), "change", async (e) => {
      const f = e.target.files && e.target.files[0];
      if (!f) return;
      try {
        state.meta.bizQr = await compressImageFile(f, 480, 0.8);
        saveState();
        renderSettings();
        toast("UPI QR saved!");
      } catch (_) { toast("Invalid QR image."); }
      e.target.value = "";
    });
    on($("clearQrBtn"), "click", () => { state.meta.bizQr = ""; saveState(); renderSettings(); toast("QR removed."); });

    on($("autoCapToggle"), "change", (e) => {
      state.settings.autoCap = !!e.target.checked;
      saveState();
      toast(e.target.checked ? "Auto-Capitalize ON" : "Auto-Capitalize OFF");
    });

    on($("openSetPassBtn"), "click", () => {
      const hasLock = state.settings.lock.enabled;
      $("passModalTitleTxt").textContent = hasLock ? "Change Password / PIN" : "Set Password Lock";
      $("pmOldPassWrap").style.display = hasLock ? "flex" : "none";
      $("oldPassInput").value = "";
      $("newPassInput").value = "";
      $("confirmPassInput").value = "";
      $("passHintInput").value = state.settings.lock.hint || "";
      openModal("passwordModal");
    });
    on($("passwordForm"), "submit", async (e) => {
      e.preventDefault();
      if (state.settings.lock.enabled) {
        const ok = await verifyCurrentPassword($("oldPassInput").value);
        if (!ok) { toast("Current password is wrong."); $("oldPassInput").focus(); return; }
      }
      const np = $("newPassInput").value;
      const cp = $("confirmPassInput").value;
      if (!np || np.length < 4) { toast("Password must be at least 4 characters."); return; }
      if (np !== cp) { toast("Passwords do not match."); return; }
      const salt = makeSalt();
      const hash = await hashPassword(np, salt);
      state.settings.lock = {
        enabled: true,
        salt,
        hash,
        hint: toTitleCaseSmart($("passHintInput").value),
        autoLockMin: state.settings.lock.autoLockMin || "open"
      };
      saveState();
      closeModal("passwordModal");
      updateSecurityUI();
      toast("Password Lock enabled!");
    });
    on($("disablePassBtn"), "click", async () => {
      const cur = prompt("Enter current password / PIN to disable lock:");
      if (cur === null) return;
      if (!(await verifyCurrentPassword(cur))) { toast("Wrong password!"); return; }
      state.settings.lock = { enabled: false, salt: "", hash: "", hint: "", autoLockMin: "open" };
      saveState();
      updateSecurityUI();
      toast("App Lock disabled.");
    });
    on($("autoLockSelect"), "change", (e) => {
      state.settings.lock.autoLockMin = e.target.value;
      saveState();
      toast("Auto-lock setting saved.");
    });

    on($("setBackupJsonBtn"), "click", exportJsonBackup);
    on($("setRestoreJsonBtn"), "click", () => $("restoreFileInput").click());
    on($("restoreFileInput"), "change", (e) => {
      const f = e.target.files && e.target.files[0];
      if (f) handleRestoreFile(f);
      e.target.value = "";
    });
    on($("setExportCsvBtn"), "click", exportCsv);
    on($("setLoadDemoBtn"), "click", loadDemoData);
    on($("setShareBtn"), "click", () => {
      const data = {
        title: "HisaabOS — Smart Khata & Ledger",
        text: "Voice & itemized Khata ledger with party tags, auto Title-Case, App Lock password & A4 statements — 100% free & private.",
        url: "https://sahilansari-ui.github.io/khatapro/"
      };
      if (navigator.share) navigator.share(data).catch(() => {});
      else copyText(`${data.text}\n${data.url}`).then(() => toast("App link copied!"));
    });
    on($("setResetAllBtn"), "click", async () => {
      if (state.settings.lock.enabled) {
        const cur = prompt("Vault is locked. Enter password to reset ALL data:");
        if (cur === null || !(await verifyCurrentPassword(cur))) { toast("Wrong password. Cancelled."); return; }
      }
      if (!confirm("Permanently DELETE all parties, itemized bills, photos & settings?")) return;
      state = defaultState();
      saveState();
      updateSecurityUI();
      switchView("home", null, true);
      toast("All data cleared.");
    });

    // Install Prompt & Service Worker
    window.addEventListener("beforeinstallprompt", (e) => {
      e.preventDefault();
      deferredInstallPrompt = e;
      $("installAppBtn").style.display = "inline-flex";
    });
    on($("installAppBtn"), "click", async () => {
      if (!deferredInstallPrompt) return;
      deferredInstallPrompt.prompt();
      await deferredInstallPrompt.userChoice;
      deferredInstallPrompt = null;
      $("installAppBtn").style.display = "none";
    });
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("./sw.js")
        .then((reg) => { if (reg && reg.update) reg.update().catch(() => {}); })
        .catch(() => {});
    }

    renderHome();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();