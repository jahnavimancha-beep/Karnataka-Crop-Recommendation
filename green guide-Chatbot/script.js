/* ==========================================
   GREEN GUIDE CHATBOT
   Frontend demo with local conversation history
========================================== */

const STORAGE_KEY = "greenGuideChatHistory";

let currentLanguage = "en";
let conversations = [];
let activeConversationId = null;
let isWaitingForReply = false;


/* ==========================================
   LANGUAGE TRANSLATIONS
========================================== */

const translations = {

    en: {
        brandSubtitle: "Smart Farming Assistant",
        robotLabel: "YOUR FARMING COMPANION",
        mainTitle: "Green Guide",
        mainDescription: "Your smart companion for better farming decisions.",
        robotStatus: "Ready to help you",

        chatTitle: "Ask Green Guide",
        onlineStatus: "Online assistant",

        history: "History",
        newChat: "New Chat",
        recentTitle: "Recent Conversations",
        historyDescription: "Your saved chats on this device",
        clearHistory: "Clear All History",
        historyNote: "History is saved in this browser on this device.",
        emptyHistory: "No previous conversations yet.",
        confirmClear: "Are you sure you want to clear all conversation history?",
        confirmDelete: "Delete this conversation?",
        emptyTitle: "New Conversation",

        suggestTitle: "Suggested Questions to Explore",
        suggestDescription: "These are just a few ideas to get started.",
        suggestion1: "How do I cultivate rice?",
        suggestion2: "What is the cultivation cost of maize per acre?",
        suggestion3: "Which soil is suitable for groundnut?",
        suggestion4: "How can I improve crop yield?",
        suggestionFooter: "You can also type any farming question about our 39 supported crops. I'm here to help!",

        inputPlaceholder: "Ask anything about cultivation, soil, irrigation, crop costs, yield or profit...",
        inputNote: "Green Guide provides farming information for its 39 supported crops.",

        greetingTitle: "Hello, Farmer!",
        greetingMessage: "I'm here to help you grow smarter and harvest better.",
        robotStart: "Let's Chat!",

        welcomeMessage: "Hello! Welcome to Green Guide. I can help you explore cultivation practices, soil suitability, irrigation, crop costs, yield and profit information for our 39 supported crops. What would you like to know?",

        thinking: "Green Guide is thinking...",
        userLabel: "You",
        assistantLabel: "Green Guide",

        riceAnswer: "Rice cultivation generally involves these steps:\n\n1. Prepare and level the field.\n2. Select suitable seeds and prepare seedlings or use direct sowing.\n3. Transplant or sow according to the chosen method.\n4. Manage water carefully and avoid unnecessary waterlogging or drying.\n5. Apply nutrients based on soil-test recommendations.\n6. Monitor weeds, pests and diseases regularly.\n7. Harvest when the crop reaches maturity.\n\nThe exact practices depend on the rice variety, season, soil and local conditions in Karnataka. For field-specific advice, consult your local agriculture officer or KVK.",

        maizeAnswer: "Maize cultivation cost depends on seed variety, land preparation, fertilizer, labour, irrigation and pest management.\n\nGreen Guide's planned crop reference uses approximate Karnataka per-acre estimates. The actual cost can differ by district, season and farming method.\n\nOnce the crop-cost reference is connected to the chatbot backend, it can calculate an estimate for your selected land area.",

        groundnutAnswer: "Groundnut generally grows well in well-drained, loose soils such as sandy loam and loamy soils. It does not perform well in fields with prolonged waterlogging.\n\nImportant considerations:\n\n1. Choose a suitable variety for your region and season.\n2. Prepare a well-drained seedbed.\n3. Use healthy seeds.\n4. Maintain suitable soil moisture.\n5. Monitor weeds, pests and diseases.\n\nLocal soil conditions and recommendations should be checked before planting.",

        yieldAnswer: "Some useful ways to improve crop yield are:\n\n1. Select a suitable crop variety for your region.\n2. Test the soil before deciding fertilizer requirements.\n3. Sow at the recommended time and spacing.\n4. Use balanced nutrients rather than applying excess fertilizer.\n5. Manage irrigation according to crop needs.\n6. Monitor pests and diseases early.\n7. Follow recommended crop-care practices.\n\nThe best approach depends on your crop, soil and district.",

        demoNotice: "This is a frontend demonstration response. Your friend's backend and crop knowledge source must be connected for real AI answers and reliable crop-specific calculations.",

        fallbackAnswer: "Thanks for your question! This chatbot screen is currently running in frontend demo mode.\n\nThe final Green Guide chatbot is intended to answer questions about the 39 supported crops, including cultivation, soil, irrigation, crop costs, yield and profit.\n\nYour friend's backend and the crop reference information need to be connected to provide a real answer to this question.",

        voiceUnsupported: "Voice input is not supported in this browser. Try Chrome.",
        voiceError: "Voice input could not start. Please try again.",
        listening: "Listening..."
    },


    kn: {
        brandSubtitle: "ಸ್ಮಾರ್ಟ್ ಕೃಷಿ ಸಹಾಯಕ",
        robotLabel: "ನಿಮ್ಮ ಕೃಷಿ ಸಂಗಾತಿ",
        mainTitle: "ಗ್ರೀನ್ ಗೈಡ್",
        mainDescription: "ಉತ್ತಮ ಕೃಷಿ ನಿರ್ಧಾರಗಳಿಗೆ ನಿಮ್ಮ ಸ್ಮಾರ್ಟ್ ಸಂಗಾತಿ.",
        robotStatus: "ಸಹಾಯ ಮಾಡಲು ಸಿದ್ಧವಾಗಿದೆ",

        chatTitle: "ಗ್ರೀನ್ ಗೈಡ್ ಅನ್ನು ಕೇಳಿ",
        onlineStatus: "ಆನ್‌ಲೈನ್ ಸಹಾಯಕ",

        history: "ಹಿಂದಿನ ಚಾಟ್‌ಗಳು",
        newChat: "ಹೊಸ ಚಾಟ್",
        recentTitle: "ಇತ್ತೀಚಿನ ಸಂಭಾಷಣೆಗಳು",
        historyDescription: "ಈ ಸಾಧನದಲ್ಲಿ ಉಳಿಸಿದ ಚಾಟ್‌ಗಳು",
        clearHistory: "ಎಲ್ಲಾ ಇತಿಹಾಸವನ್ನು ಅಳಿಸಿ",
        historyNote: "ಚಾಟ್ ಇತಿಹಾಸವು ಈ ಸಾಧನದ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಉಳಿಯುತ್ತದೆ.",
        emptyHistory: "ಇನ್ನೂ ಹಿಂದಿನ ಸಂಭಾಷಣೆಗಳಿಲ್ಲ.",
        confirmClear: "ಎಲ್ಲಾ ಸಂಭಾಷಣೆಗಳ ಇತಿಹಾಸವನ್ನು ಅಳಿಸಲು ಖಚಿತವೇ?",
        confirmDelete: "ಈ ಸಂಭಾಷಣೆಯನ್ನು ಅಳಿಸಬೇಕೇ?",
        emptyTitle: "ಹೊಸ ಸಂಭಾಷಣೆ",

        suggestTitle: "ಅನ್ವೇಷಿಸಲು ಸೂಚಿಸಲಾದ ಪ್ರಶ್ನೆಗಳು",
        suggestDescription: "ಪ್ರಾರಂಭಿಸಲು ಕೆಲವು ಪ್ರಶ್ನೆಗಳು ಇಲ್ಲಿವೆ.",
        suggestion1: "ಭತ್ತವನ್ನು ಹೇಗೆ ಬೆಳೆಯಬೇಕು?",
        suggestion2: "ಒಂದು ಎಕರೆ ಮೆಕ್ಕೆಜೋಳದ ಕೃಷಿ ವೆಚ್ಚ ಎಷ್ಟು?",
        suggestion3: "ಶೇಂಗಾ ಬೆಳೆಗೆ ಯಾವ ಮಣ್ಣು ಸೂಕ್ತ?",
        suggestion4: "ಬೆಳೆ ಇಳುವರಿಯನ್ನು ಹೇಗೆ ಹೆಚ್ಚಿಸಬಹುದು?",
        suggestionFooter: "ನಮ್ಮ 39 ಬೆಂಬಲಿತ ಬೆಳೆಗಳ ಬಗ್ಗೆ ನೀವು ಬೇರೆ ಯಾವುದೇ ಕೃಷಿ ಪ್ರಶ್ನೆಯನ್ನು ಕೇಳಬಹುದು. ಸಹಾಯ ಮಾಡಲು ನಾನು ಇಲ್ಲಿದ್ದೇನೆ!",

        inputPlaceholder: "ಕೃಷಿ, ಮಣ್ಣು, ನೀರಾವರಿ, ಬೆಳೆ ವೆಚ್ಚ, ಇಳುವರಿ ಅಥವಾ ಲಾಭದ ಬಗ್ಗೆ ಕೇಳಿ...",
        inputNote: "ಗ್ರೀನ್ ಗೈಡ್ ತನ್ನ 39 ಬೆಂಬಲಿತ ಬೆಳೆಗಳ ಬಗ್ಗೆ ಕೃಷಿ ಮಾಹಿತಿಯನ್ನು ಒದಗಿಸುತ್ತದೆ.",

        greetingTitle: "ನಮಸ್ಕಾರ ರೈತರೇ!",
        greetingMessage: "ಚೆನ್ನಾಗಿ ಬೆಳೆ ಬೆಳೆಯಲು ಮತ್ತು ಉತ್ತಮ ಫಸಲು ಪಡೆಯಲು ನಾನು ಸಹಾಯ ಮಾಡುತ್ತೇನೆ.",
        robotStart: "ಚಾಟ್ ಪ್ರಾರಂಭಿಸಿ!",

        welcomeMessage: "ನಮಸ್ಕಾರ! ಗ್ರೀನ್ ಗೈಡ್‌ಗೆ ಸ್ವಾಗತ. ನಮ್ಮ 39 ಬೆಂಬಲಿತ ಬೆಳೆಗಳ ಕೃಷಿ ವಿಧಾನಗಳು, ಮಣ್ಣಿನ ಸೂಕ್ತತೆ, ನೀರಾವರಿ, ಬೆಳೆ ವೆಚ್ಚ, ಇಳುವರಿ ಮತ್ತು ಲಾಭದ ಬಗ್ಗೆ ಮಾಹಿತಿ ಪಡೆಯಲು ನಾನು ಸಹಾಯ ಮಾಡಬಹುದು. ನಿಮಗೆ ಏನು ತಿಳಿಯಬೇಕು?",

        thinking: "ಗ್ರೀನ್ ಗೈಡ್ ಉತ್ತರವನ್ನು ಸಿದ್ಧಪಡಿಸುತ್ತಿದೆ...",
        userLabel: "ನೀವು",
        assistantLabel: "ಗ್ರೀನ್ ಗೈಡ್",

        riceAnswer: "ಭತ್ತದ ಕೃಷಿಯ ಸಾಮಾನ್ಯ ಹಂತಗಳು:\n\n1. ಹೊಲವನ್ನು ಸಿದ್ಧಪಡಿಸಿ ಸಮತಟ್ಟು ಮಾಡಬೇಕು.\n2. ಸೂಕ್ತ ಬೀಜಗಳನ್ನು ಆಯ್ಕೆಮಾಡಿ ನಾಟಿ ಸಸಿಗಳನ್ನು ಸಿದ್ಧಪಡಿಸಬೇಕು ಅಥವಾ ನೇರ ಬಿತ್ತನೆ ಮಾಡಬಹುದು.\n3. ಆಯ್ಕೆ ಮಾಡಿದ ವಿಧಾನಕ್ಕೆ ಅನುಗುಣವಾಗಿ ನಾಟಿ ಅಥವಾ ಬಿತ್ತನೆ ಮಾಡಬೇಕು.\n4. ನೀರನ್ನು ಸರಿಯಾಗಿ ನಿರ್ವಹಿಸಬೇಕು.\n5. ಮಣ್ಣಿನ ಪರೀಕ್ಷೆಯ ಆಧಾರದ ಮೇಲೆ ಪೋಷಕಾಂಶಗಳನ್ನು ಒದಗಿಸಬೇಕು.\n6. ಕಳೆ, ಕೀಟ ಮತ್ತು ರೋಗಗಳನ್ನು ನಿಯಮಿತವಾಗಿ ಗಮನಿಸಬೇಕು.\n7. ಬೆಳೆ ಪಕ್ವವಾದಾಗ ಕೊಯ್ಲು ಮಾಡಬೇಕು.\n\nನಿಖರವಾದ ವಿಧಾನವು ತಳಿ, ಋತು, ಮಣ್ಣು ಮತ್ತು ಕರ್ನಾಟಕದ ಸ್ಥಳೀಯ ಪರಿಸ್ಥಿತಿಗಳ ಮೇಲೆ ಅವಲಂಬಿತವಾಗಿರುತ್ತದೆ.",

        maizeAnswer: "ಮೆಕ್ಕೆಜೋಳದ ಕೃಷಿ ವೆಚ್ಚವು ಬೀಜ, ಭೂಮಿ ಸಿದ್ಧತೆ, ಗೊಬ್ಬರ, ಕಾರ್ಮಿಕ ವೆಚ್ಚ, ನೀರಾವರಿ ಮತ್ತು ಕೀಟ ನಿರ್ವಹಣೆಯ ಮೇಲೆ ಅವಲಂಬಿತವಾಗಿರುತ್ತದೆ.\n\nಗ್ರೀನ್ ಗೈಡ್‌ನ ಉದ್ದೇಶಿತ ಬೆಳೆ ಮಾಹಿತಿ ಕರ್ನಾಟಕದ ಪ್ರತಿ ಎಕರೆಗೆ ಅಂದಾಜು ವೆಚ್ಚವನ್ನು ಒಳಗೊಂಡಿರುತ್ತದೆ. ಜಿಲ್ಲೆ, ಋತು ಮತ್ತು ಕೃಷಿ ವಿಧಾನಕ್ಕೆ ಅನುಗುಣವಾಗಿ ನಿಜವಾದ ವೆಚ್ಚ ಬದಲಾಗಬಹುದು.\n\nಬೆಳೆ ವೆಚ್ಚದ ಮಾಹಿತಿಯನ್ನು ಬ್ಯಾಕೆಂಡ್‌ಗೆ ಸಂಪರ್ಕಿಸಿದ ನಂತರ ನಿಮ್ಮ ಜಮೀನಿನ ವಿಸ್ತೀರ್ಣಕ್ಕೆ ಅನುಗುಣವಾಗಿ ಲೆಕ್ಕ ಹಾಕಬಹುದು.",

        groundnutAnswer: "ಶೇಂಗಾ ಬೆಳೆಗೆ ಸಾಮಾನ್ಯವಾಗಿ ನೀರು ಚೆನ್ನಾಗಿ ಬಸಿದು ಹೋಗುವ ಮರಳು ಮಿಶ್ರಿತ ಮತ್ತು ಲೋಮಿ ಮಣ್ಣು ಸೂಕ್ತವಾಗಿರುತ್ತದೆ. ದೀರ್ಘಕಾಲ ನೀರು ನಿಲ್ಲುವ ಹೊಲಗಳಲ್ಲಿ ಬೆಳೆ ಚೆನ್ನಾಗಿ ಬೆಳೆಯುವುದಿಲ್ಲ.\n\nಮುಖ್ಯ ಅಂಶಗಳು:\n\n1. ನಿಮ್ಮ ಪ್ರದೇಶ ಮತ್ತು ಋತುವಿಗೆ ಸೂಕ್ತವಾದ ತಳಿಯನ್ನು ಆಯ್ಕೆಮಾಡಿ.\n2. ನೀರು ಬಸಿದು ಹೋಗುವಂತೆ ಮಣ್ಣನ್ನು ಸಿದ್ಧಪಡಿಸಿ.\n3. ಉತ್ತಮ ಗುಣಮಟ್ಟದ ಬೀಜಗಳನ್ನು ಬಳಸಿ.\n4. ಮಣ್ಣಿನಲ್ಲಿ ಸೂಕ್ತ ತೇವಾಂಶವನ್ನು ಕಾಪಾಡಿ.\n5. ಕಳೆ, ಕೀಟ ಮತ್ತು ರೋಗಗಳನ್ನು ಗಮನಿಸಿ.",

        yieldAnswer: "ಬೆಳೆ ಇಳುವರಿಯನ್ನು ಹೆಚ್ಚಿಸಲು ಕೆಲವು ಉಪಯುಕ್ತ ವಿಧಾನಗಳು:\n\n1. ನಿಮ್ಮ ಪ್ರದೇಶಕ್ಕೆ ಸೂಕ್ತವಾದ ತಳಿಯನ್ನು ಆಯ್ಕೆಮಾಡಿ.\n2. ಗೊಬ್ಬರದ ಪ್ರಮಾಣ ನಿರ್ಧರಿಸುವ ಮೊದಲು ಮಣ್ಣಿನ ಪರೀಕ್ಷೆ ಮಾಡಿಸಿ.\n3. ಶಿಫಾರಸು ಮಾಡಿದ ಸಮಯ ಮತ್ತು ಅಂತರದಲ್ಲಿ ಬಿತ್ತನೆ ಮಾಡಿ.\n4. ಸಮತೋಲಿತ ಪೋಷಕಾಂಶಗಳನ್ನು ಒದಗಿಸಿ.\n5. ಬೆಳೆಯ ಅಗತ್ಯಕ್ಕೆ ಅನುಗುಣವಾಗಿ ನೀರಾವರಿ ಮಾಡಿ.\n6. ಕೀಟ ಮತ್ತು ರೋಗಗಳನ್ನು ಆರಂಭದಲ್ಲೇ ಗಮನಿಸಿ.\n7. ಶಿಫಾರಸು ಮಾಡಿದ ಬೆಳೆ ನಿರ್ವಹಣಾ ವಿಧಾನಗಳನ್ನು ಅನುಸರಿಸಿ.",

        demoNotice: "ಇದು ಮುಂಭಾಗದ ವಿನ್ಯಾಸದ ಪರೀಕ್ಷಾ ಉತ್ತರವಾಗಿದೆ. ನಿಜವಾದ AI ಉತ್ತರಗಳಿಗಾಗಿ ನಿಮ್ಮ ಸ್ನೇಹಿತೆಯ ಬ್ಯಾಕೆಂಡ್ ಮತ್ತು ಬೆಳೆ ಮಾಹಿತಿ ಮೂಲವನ್ನು ಸಂಪರ್ಕಿಸಬೇಕು.",

        fallbackAnswer: "ನಿಮ್ಮ ಪ್ರಶ್ನೆಗೆ ಧನ್ಯವಾದಗಳು! ಈ ಚಾಟ್‌ಬಾಟ್ ಪ್ರಸ್ತುತ ಮುಂಭಾಗದ ಡೆಮೊ ಹಂತದಲ್ಲಿದೆ.\n\nಅಂತಿಮ ಗ್ರೀನ್ ಗೈಡ್ ಚಾಟ್‌ಬಾಟ್ 39 ಬೆಂಬಲಿತ ಬೆಳೆಗಳ ಕೃಷಿ ವಿಧಾನಗಳು, ಮಣ್ಣು, ನೀರಾವರಿ, ವೆಚ್ಚ, ಇಳುವರಿ ಮತ್ತು ಲಾಭದ ಬಗ್ಗೆ ಉತ್ತರಿಸಲು ಉದ್ದೇಶಿಸಲಾಗಿದೆ.\n\nಈ ಪ್ರಶ್ನೆಗೆ ನಿಜವಾದ ಉತ್ತರ ನೀಡಲು ಬ್ಯಾಕೆಂಡ್ ಮತ್ತು ಬೆಳೆ ಮಾಹಿತಿಯನ್ನು ಸಂಪರ್ಕಿಸಬೇಕು.",

        voiceUnsupported: "ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಧ್ವನಿ ಇನ್‌ಪುಟ್ ಲಭ್ಯವಿಲ್ಲ. Chrome ಬಳಸಿ.",
        voiceError: "ಧ್ವನಿ ಇನ್‌ಪುಟ್ ಪ್ರಾರಂಭಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
        listening: "ಕೇಳುತ್ತಿದೆ..."
    }
};


function t(key) {
    return translations[currentLanguage][key] ||
           translations.en[key] || key;
}


/* ==========================================
   LANGUAGE SWITCHING
========================================== */

function setLanguage(language) {

    currentLanguage = language;

    document.documentElement.lang =
        language === "kn" ? "kn" : "en";

    document.querySelectorAll("[data-i18n]").forEach(element => {

        const key = element.getAttribute("data-i18n");

        if (translations[language][key]) {
            element.textContent = translations[language][key];
        }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {

        const key = element.getAttribute("data-i18n-placeholder");

        if (translations[language][key]) {
            element.placeholder = translations[language][key];
        }
    });

    document.getElementById("englishBtn")
        .classList.toggle("active", language === "en");

    document.getElementById("kannadaBtn")
        .classList.toggle("active", language === "kn");

    document.getElementById("robotGreeting").textContent =
        t("greetingTitle");

    document.getElementById("robotMessage").textContent =
        t("greetingMessage");

    document.getElementById("robotStart").textContent =
        t("robotStart");

    renderMessages();
    renderHistory();
}


document.getElementById("englishBtn").addEventListener("click", () => {
    setLanguage("en");
});

document.getElementById("kannadaBtn").addEventListener("click", () => {
    setLanguage("kn");
});


/* ==========================================
   LOCAL STORAGE
========================================== */

function loadConversations() {

    try {

        const saved = localStorage.getItem(STORAGE_KEY);
        conversations = saved ? JSON.parse(saved) : [];

        if (!Array.isArray(conversations)) {
            conversations = [];
        }

    } catch (error) {

        console.error("Could not load chat history:", error);
        conversations = [];
    }
}


function saveConversations() {

    try {

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(conversations)
        );

    } catch (error) {

        console.error("Could not save chat history:", error);
        alert("Could not save conversation history in this browser.");
    }
}


function getActiveConversation() {

    return conversations.find(
        chat => chat.id === activeConversationId
    );
}


function createNewConversation() {

    const conversation = {

        id: Date.now().toString() +
            Math.random().toString(16).slice(2),

        title: t("emptyTitle"),

        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),

        language: currentLanguage,

        messages: [
            {
                role: "assistant",
                text: t("welcomeMessage"),
                time: new Date().toISOString()
            }
        ]
    };

    conversations.unshift(conversation);
    activeConversationId = conversation.id;

    saveConversations();
    renderMessages();
    renderHistory();

    document.getElementById("suggestionSection").style.display = "block";

    document.getElementById("historyPanel")
        .classList.remove("open");

    document.getElementById("userInput").value = "";
}


function updateConversation() {

    const chat = getActiveConversation();

    if (!chat) return;

    chat.updatedAt = new Date().toISOString();

    saveConversations();
    renderHistory();
}


/* ==========================================
   MESSAGE DISPLAY
========================================== */

function formatTime(dateString) {

    const date = new Date(dateString);

    return date.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit"
    });
}


function createMessageElement(message, index) {

    const row = document.createElement("div");
    row.className = "message-row " + message.role;

    const avatar = document.createElement("div");
    avatar.className = "message-avatar";

    avatar.textContent =
        message.role === "user" ? "YOU" : "GG";

    const content = document.createElement("div");
    content.className = "message-content";

    const bubble = document.createElement("div");
    bubble.className = "message-bubble";

    // Display message as plain text.
    bubble.textContent = message.text;

    const meta = document.createElement("div");
    meta.className = "message-meta";

    const time = document.createElement("span");
    time.textContent = formatTime(message.time);

    meta.appendChild(time);

    // No Copy Answer button.

    content.appendChild(bubble);
    content.appendChild(meta);

    row.appendChild(avatar);
    row.appendChild(content);

    return row;
}


function renderMessages() {

    const messagesContainer =
        document.getElementById("messages");

    const chatArea =
        document.getElementById("chatArea");

    messagesContainer.innerHTML = "";

    const chat = getActiveConversation();

    if (!chat) return;

    chat.messages.forEach((message, index) => {

        messagesContainer.appendChild(
            createMessageElement(message, index)
        );
    });

    const hasUserMessage = chat.messages.some(
        message => message.role === "user"
    );

    document.getElementById("suggestionSection").style.display =
        hasUserMessage ? "none" : "block";

    requestAnimationFrame(() => {
        chatArea.scrollTop = chatArea.scrollHeight;
    });
}


function addMessage(role, text) {

    const chat = getActiveConversation();

    if (!chat) return;

    const message = {

        role: role,
        text: text,
        time: new Date().toISOString()
    };

    chat.messages.push(message);

    if (role === "user") {

        const firstUserMessage = chat.messages.find(
            item => item.role === "user"
        );

        if (firstUserMessage) {

            chat.title = firstUserMessage.text
                .replace(/\s+/g, " ")
                .trim()
                .slice(0, 45);

            if (firstUserMessage.text.length > 45) {
                chat.title += "...";
            }
        }
    }

    chat.language = currentLanguage;

    updateConversation();
    renderMessages();
}


/* ==========================================
   TYPING ANIMATION
========================================== */

function showTypingIndicator() {

    const messagesContainer =
        document.getElementById("messages");

    const row = document.createElement("div");

    row.className = "message-row";
    row.id = "typingRow";

    const avatar = document.createElement("div");

    avatar.className = "message-avatar";
    avatar.textContent = "GG";

    const content = document.createElement("div");
    content.className = "message-content";

    const typing = document.createElement("div");
    typing.className = "typing-indicator";

    typing.innerHTML =
        "<span></span><span></span><span></span>";

    const label = document.createElement("div");

    label.className = "message-meta";
    label.textContent = t("thinking");

    content.appendChild(typing);
    content.appendChild(label);

    row.appendChild(avatar);
    row.appendChild(content);

    messagesContainer.appendChild(row);

    document.getElementById("chatArea").scrollTop =
        document.getElementById("chatArea").scrollHeight;
}


function hideTypingIndicator() {

    const typingRow = document.getElementById("typingRow");

    if (typingRow) {
        typingRow.remove();
    }
}


/* ==========================================
   DEMO RESPONSE FUNCTION
========================================== */

/*
   These are sample frontend responses only.

   When your friend provides the backend API,
   replace the response logic in getBotResponse()
   with a fetch() request to that API.

   Do not change the crop recommendation model.
*/


/* ==========================================
   CHATBOT BACKEND RESPONSE FUNCTION
========================================== */


async function getBotResponse(question) {

    const chat = getActiveConversation();

    // Get previous messages, excluding the current question.
    const history = chat
        ? chat.messages.slice(0, -1).slice(-6).map(message => ({
            role: message.role,
            content: message.text
        }))
        : [];

    const response = await fetch(
        "http://127.0.0.1:5000/chat",
        {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                message: question,
                history: history
            })
        }
    );

    if (!response.ok) {
        throw new Error("Chatbot backend request failed.");
    }

    const data = await response.json();

    if (!data.success) {
        return data.answer || "Sorry, I could not process your question.";
    }

    let answer = data.answer || "I could not find an answer.";

    if (data.sources && data.sources.length > 0) {
        answer += "\n\nSources: " + data.sources.join(", ");
    }

    return answer;
}


/* ==========================================
   SEND MESSAGE
========================================== */

async function sendMessage(customQuestion = null) {

    if (isWaitingForReply) return;

    const input = document.getElementById("userInput");

    const question = (
        customQuestion !== null
            ? customQuestion
            : input.value
    ).trim();

    if (!question) return;

    if (!getActiveConversation()) {
        createNewConversation();
    }

    input.value = "";
    input.style.height = "auto";

    addMessage("user", question);

    isWaitingForReply = true;

    document.getElementById("sendButton").disabled = true;

    showTypingIndicator();

    try {

        // Demo response.
        // Replace with backend API later.

        const answer = await getBotResponse(question);

        hideTypingIndicator();

        addMessage("assistant", answer);

    } catch (error) {

        hideTypingIndicator();

        addMessage(
            "assistant",
            "Sorry, something went wrong. Please try again."
        );

        console.error(error);

    } finally {

        isWaitingForReply = false;

        document.getElementById("sendButton").disabled = false;

        input.focus();
    }
}


document.getElementById("sendButton").addEventListener("click", () => {
    sendMessage();
});


document.getElementById("userInput").addEventListener("keydown", event => {

    if (event.key === "Enter" && !event.shiftKey) {

        event.preventDefault();
        sendMessage();
    }
});


document.getElementById("userInput").addEventListener("input", event => {

    const textarea = event.target;

    textarea.style.height = "auto";

    textarea.style.height =
        Math.min(textarea.scrollHeight, 100) + "px";
});


/* ==========================================
   SUGGESTED QUESTIONS
========================================== */

document.querySelectorAll(".suggestion").forEach(button => {

    button.addEventListener("click", () => {

        const question =
            button.getAttribute("data-question");

        sendMessage(question);
    });
});


/* ==========================================
   RECENT CONVERSATIONS
========================================== */

function renderHistory() {

    const historyList =
        document.getElementById("historyList");

    historyList.innerHTML = "";

    if (conversations.length === 0) {

        const empty = document.createElement("div");

        empty.className = "history-empty";
        empty.textContent = t("emptyHistory");

        historyList.appendChild(empty);

        return;
    }

    // Most recently updated conversations first.

    const sortedChats = [...conversations].sort(
        (a, b) => new Date(b.updatedAt) - new Date(a.updatedAt)
    );

    sortedChats.forEach(chat => {

        const item = document.createElement("div");

        item.className = "history-item";

        if (chat.id === activeConversationId) {
            item.classList.add("selected");
        }

        const openButton = document.createElement("button");

        openButton.className = "history-open-btn";

        const title = document.createElement("span");

        title.className = "history-item-title";
        title.textContent = chat.title || t("emptyTitle");

        const date = document.createElement("span");

        date.className = "history-item-date";
        date.textContent = new Date(chat.updatedAt).toLocaleString();

        openButton.appendChild(title);
        openButton.appendChild(date);

        openButton.addEventListener("click", () => {
            openConversation(chat.id);
        });

        const deleteButton = document.createElement("button");

        deleteButton.className = "delete-chat-btn";
        deleteButton.textContent = "×";
        deleteButton.title = "Delete conversation";

        deleteButton.setAttribute(
            "aria-label",
            "Delete conversation"
        );

        deleteButton.addEventListener("click", () => {
            deleteConversation(chat.id);
        });

        item.appendChild(openButton);
        item.appendChild(deleteButton);

        historyList.appendChild(item);
    });
}


function openConversation(id) {

    const chat = conversations.find(
        item => item.id === id
    );

    if (!chat) return;

    activeConversationId = id;

    // Restore the language used for this conversation.

    currentLanguage = chat.language || currentLanguage;

    setLanguage(currentLanguage);

    document.getElementById("historyPanel")
        .classList.remove("open");

    renderMessages();
    renderHistory();
}


function deleteConversation(id) {

    if (!confirm(t("confirmDelete"))) return;

    conversations = conversations.filter(
        chat => chat.id !== id
    );

    if (activeConversationId === id) {

        activeConversationId = null;

        if (conversations.length > 0) {

            const latest = [...conversations].sort(
                (a, b) => new Date(b.updatedAt) - new Date(a.updatedAt)
            )[0];

            activeConversationId = latest.id;

        } else {

            saveConversations();
            createNewConversation();

            return;
        }
    }

    saveConversations();

    renderMessages();
    renderHistory();
}


function clearAllHistory() {

    if (conversations.length === 0) return;

    if (!confirm(t("confirmClear"))) return;

    conversations = [];
    activeConversationId = null;

    saveConversations();

    createNewConversation();
    renderHistory();
}


document.getElementById("historyToggle").addEventListener("click", () => {

    document.getElementById("historyPanel")
        .classList.toggle("open");

    renderHistory();
});


document.getElementById("historyClose").addEventListener("click", () => {

    document.getElementById("historyPanel")
        .classList.remove("open");
});


document.getElementById("clearHistoryBtn")
    .addEventListener("click", clearAllHistory);


/* ==========================================
   NEW CHAT
========================================== */

document.getElementById("newChatBtn").addEventListener("click", () => {

    if (isWaitingForReply) return;

    createNewConversation();
});


/* ==========================================
   ROBOT GREETING POPUP
========================================== */

document.getElementById("robotClose").addEventListener("click", () => {

    document.getElementById("robotSpeech")
        .classList.add("hidden");
});


document.getElementById("robotStart").addEventListener("click", () => {

    document.getElementById("robotSpeech")
        .classList.add("hidden");

    document.getElementById("userInput").focus();
});


/* ==========================================
   VOICE INPUT
========================================== */


/* ==========================================
   VOICE INPUT
========================================== */

const voiceButton = document.getElementById("voiceButton");
const userInput = document.getElementById("userInput");

const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;

if (SpeechRecognition) {

    const recognition = new SpeechRecognition();

    recognition.continuous = false;
    recognition.interimResults = false;

    let isListening = false;

    recognition.onstart = () => {

        isListening = true;

        voiceButton.classList.add("listening");

        userInput.placeholder = t("listening");
    };

    recognition.onresult = event => {

        const spokenText =
            event.results[0][0].transcript;

        userInput.value = spokenText;

        userInput.dispatchEvent(new Event("input"));
    };

    recognition.onerror = event => {

        console.error("Voice recognition error:", event.error);

        if (event.error === "not-allowed" ||
            event.error === "service-not-allowed") {

            alert("Please allow microphone access in your browser.");

        } else if (event.error === "no-speech") {

            alert("No speech detected. Please try speaking again.");

        } else {

            alert(t("voiceError"));
        }
    };

    recognition.onend = () => {

        isListening = false;

        voiceButton.classList.remove("listening");

        userInput.placeholder = t("inputPlaceholder");
    };

    voiceButton.addEventListener("click", () => {

        if (isListening) {
            recognition.stop();
            return;
        }

        recognition.lang =
            currentLanguage === "kn" ? "kn-IN" : "en-IN";

        try {

            recognition.start();

        } catch (error) {

            console.error("Could not start voice recognition:", error);
        }
    });

} else {

    voiceButton.addEventListener("click", () => {
        alert(t("voiceUnsupported"));
    });
}


/* ==========================================
   START CHATBOT
========================================== */

function initializeChatbot() {

    loadConversations();

    if (conversations.length > 0) {

        const latest = [...conversations].sort(
            (a, b) => new Date(b.updatedAt) - new Date(a.updatedAt)
        )[0];

        activeConversationId = latest.id;

        currentLanguage = latest.language || "en";

    } else {

        currentLanguage = "en";
    }

    setLanguage(currentLanguage);

    if (!activeConversationId) {

        createNewConversation();

    } else {

        renderMessages();
        renderHistory();
    }
}


initializeChatbot();