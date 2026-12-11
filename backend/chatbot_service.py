import re
import math
from pathlib import Path
from collections import Counter

from budget_service import get_budget_response
from gemini_service import generate_farmer_answer


# ---------------------------------------------------------
# PATHS AND CONFIGURATION
# ---------------------------------------------------------

BASE_DIR = Path(__file__).resolve().parent.parent
KNOWLEDGE_DIR = BASE_DIR / "chatbot" / "knowledge_base" / "processed"

STOP_WORDS = {
    "the", "is", "are", "a", "an", "and", "or",
    "of", "to", "in", "for", "how", "what",
    "which", "can", "i", "do", "does", "my",
    "me", "about", "with", "on", "tell", "please",
    "give", "explain", "want", "know", "should",
    "would", "could", "per"
}


# Kannada words and phrases are converted into English
# search terms because the cultivation guides are in English.
KANNADA_SEARCH_TERMS = {
    "ಭತ್ತ": "paddy rice",
    "ಅಕ್ಕಿ": "paddy rice",
    "ರಾಗಿ": "ragi finger millet",
    "ಜೋಳ": "jowar sorghum",
    "ಮೆಕ್ಕೆಜೋಳ": "maize corn",
    "ಹತ್ತಿ": "cotton",
    "ಕಡಲೆ": "chickpea bengal gram",
    "ಕಡಲೆಕಾಯಿ": "groundnut peanut",
    "ಹೆಸರು": "green gram",
    "ಹೆಸರುಕಾಳು": "green gram",
    "ಉದ್ದು": "black gram",
    "ತೊಗರಿ": "pigeon pea red gram",
    "ತೊಗರಿಬೇಳೆ": "pigeon pea red gram",
    "ಅಲಸಂದೆ": "cowpea",
    "ಹುರುಳಿ": "horse gram",
    "ನವಣೆ": "foxtail millet",
    "ಸಾಮೆ": "little millet",
    "ಸಜ್ಜೆ": "pearl millet bajra",
    "ಬರಗು": "proso millet",
    "ಹಾರಕ": "haraka",
    "ಸೋಯಾಬೀನ್": "soybean soya",
    "ಎಳ್ಳು": "sesame",
    "ಸೂರ್ಯಕಾಂತಿ": "sunflower",
    "ಕುಸುಬೆ": "safflower",
    "ಕಬ್ಬು": "sugarcane",
    "ತಂಬಾಕು": "virginia tobacco",
    "ಬೇಬಿ ಕಾರ್ನ್": "baby corn",
    "ನೀರು": "water irrigation",
    "ನೀರಾವರಿ": "irrigation water",
    "ನೀರು ಹಾಕುವುದು": "irrigation watering",
    "ಗೊಬ್ಬರ": "fertilizer manure",
    "ರಸಗೊಬ್ಬರ": "fertilizer",
    "ಕಳೆ": "weed",
    "ಕಳೆ ನಿರ್ವಹಣೆ": "weed management",
    "ಕೀಟ": "pest insect",
    "ಕೀಟಗಳು": "pest insects",
    "ರೋಗ": "disease",
    "ರೋಗಗಳು": "disease",
    "ಬಿತ್ತನೆ": "sowing",
    "ಬಿತ್ತನೆ ಸಮಯ": "sowing season",
    "ಬೀಜ": "seed",
    "ಬೀಜೋಪಚಾರ": "seed treatment",
    "ಬೆಳೆ": "crop cultivation",
    "ಬೆಳೆಯುವುದು": "cultivation growing",
    "ಬೆಳೆಸುವುದು": "cultivation growing",
    "ಕೃಷಿ": "farming cultivation",
    "ಬೇಸಾಯ": "farming cultivation",
    "ಮಣ್ಣು": "soil",
    "ಇಳುವರಿ": "yield harvesting",
    "ಕೊಯ್ಲು": "harvesting"
}


# ---------------------------------------------------------
# CROP KEYWORDS AND FILE NAME VARIATIONS
# ---------------------------------------------------------

CROP_KEYWORDS = {
    "baby corn": ["baby corn", "ಬೇಬಿ ಕಾರ್ನ್"],
    "barnyard millet": ["barnyard millet", "banyard millet"],
    "black gram": ["black gram", "ಉದ್ದು"],
    "chickpea": ["chickpea", "bengal gram", "ಕಡಲೆ"],
    "cotton": ["cotton", "ಹತ್ತಿ"],
    "cowpea": ["cowpea", "ಅಲಸಂದೆ"],
    "foxtail millet": ["foxtail millet", "ನವಣೆ"],
    "grain amaranth": ["grain amaranth", "grain amaranath"],
    "green gram": [
        "green gram", "moong", "mung",
        "ಹೆಸರು", "ಹೆಸರುಕಾಳು"
    ],
    "groundnut": ["groundnut", "peanut", "ಕಡಲೆಕಾಯಿ"],
    "haraka": ["haraka", "ಹಾರಕ"],
    "horse gram": ["horse gram", "ಹುರುಳಿ"],
    "jowar": ["jowar", "sorghum", "ಜೋಳ"],
    "kodo millet": ["kodo millet"],
    "little millet": ["little millet", "ಸಾಮೆ"],
    "maize": ["maize", "ಮೆಕ್ಕೆಜೋಳ", "corn"],
    "niger seed": ["niger seed"],
    "paddy": ["paddy", "rice", "ಭತ್ತ", "ಅಕ್ಕಿ"],
    "pearl millet": ["pearl millet", "bajra", "ಸಜ್ಜೆ"],
    "pigeon pea": [
        "pigeon pea", "red gram", "tur",
        "ತೊಗರಿ", "ತೊಗರಿಬೇಳೆ"
    ],
    "popcorn": ["popcorn"],
    "proso millet": ["proso millet", "ಬರಗು"],
    "ragi": ["ragi", "finger millet", "ರಾಗಿ"],
    "safflower": ["safflower", "ಕುಸುಬೆ"],
    "sesame": ["sesame", "til", "ಎಳ್ಳು"],
    "soybean": ["soybean", "soya", "ಸೋಯಾಬೀನ್"],
    "sugarcane": ["sugarcane", "ಕಬ್ಬು"],
    "sunflower": ["sunflower", "ಸೂರ್ಯಕಾಂತಿ"],
    "virginia tobacco": [
        "virginia tobacco", "tobacco", "ತಂಬಾಕು"
    ]
}


CROP_FILE_NAMES = {
    "barnyard millet": [
        "barnyard_millet",
        "banyard_millet"
    ],
    "grain amaranth": [
        "grain_amaranth",
        "grain_amaranath"
    ],
    "virginia tobacco": [
        "virginia_tobacco"
    ]
}


UNSUPPORTED_CROPS = [
    "wheat",
    "barley",
    "ಗೋಧಿ",
    "ಬಾರ್ಲಿ"
]


# ---------------------------------------------------------
# TOPIC KEYWORDS
# ---------------------------------------------------------

TOPIC_KEYWORDS = {
    "irrigation": [
        "water", "irrigation", "irrigate",
        "irrigated", "irrigating", "watering",
        "ನೀರು", "ನೀರಾವರಿ", "ನೀರು ಹಾಕುವುದು"
    ],

    "fertilizer": [
        "fertilizer", "manure", "nutrient",
        "nitrogen", "phosphorus", "potassium",
        "urea", "ಗೊಬ್ಬರ", "ರಸಗೊಬ್ಬರ"
    ],

    "weed": [
        "weed", "weeds", "herbicide",
        "ಕಳೆ", "ಕಳೆ ನಿರ್ವಹಣೆ"
    ],

    "pest": [
        "pest", "insect", "attack", "insects",
        "ಕೀಟ", "ಕೀಟಗಳು"
    ],

    "disease": [
        "disease", "symptom", "symptoms", "spots",
        "infection", "yellow", "yellowing",
        "discolouration", "discoloration",
        "drying", "wilting", "rot", "lesion",
        "lesions", "blight", "leaf",
        "ರೋಗ", "ರೋಗಗಳು"
    ],

    "nursery": [
        "nursery", "seedling", "transplant"
    ],

    "variety": [
        "variety", "varieties", "duration"
    ],

    "sowing": [
        "sowing", "sow", "planting",
        "plant", "when to sow",
        "ಬಿತ್ತನೆ", "ಬಿತ್ತನೆ ಸಮಯ", "ಬೀಜ", "ಬೀಜೋಪಚಾರ"
    ],

    "cultivation": [
        "cultivate", "cultivation", "farming",
        "growing", "grow", "method",
        "ಬೆಳೆ", "ಬೆಳೆಯುವುದು", "ಬೆಳೆಸುವುದು",
        "ಕೃಷಿ", "ಬೇಸಾಯ"
    ],

    "harvesting": [
        "harvest", "harvesting", "ಕೊಯ್ಲು"
    ],

    "soil": [
        "soil", "ಮಣ್ಣು"
    ]
}


TOPIC_TITLE_KEYWORDS = {
    "irrigation": [
        "irrigation", "water management"
    ],
    "fertilizer": [
        "fertilizer management", "nutrient"
    ],
    "weed": [
        "weed management"
    ],
    "pest": [
        "pest management", "integrated pest",
        "pest and disease monitoring"
    ],
    "disease": [
        "disease management"
    ],
    "nursery": [
        "nursery preparation"
    ],
    "variety": [
        "varieties", "variety"
    ],
    "sowing": [
        "sowing season", "sowing method",
        "sowing and transplanting", "seed treatment"
    ],
    "harvesting": [
        "harvesting"
    ],
    "soil": [
        "soil selection", "land preparation"
    ],
    "cultivation": [
        "introduction", "recommended varieties",
        "sowing season", "input requirements",
        "soil selection", "land preparation",
        "seed treatment", "sowing method",
        "fertilizer management", "irrigation",
        "weed management", "intercropping",
        "harvesting"
    ]
}


# ---------------------------------------------------------
# SYMPTOM KEYWORDS
# ---------------------------------------------------------

SYMPTOM_KEYWORDS = [
    "yellow", "yellowing", "spots",
    "wilting", "drying", "rot",
    "blight", "lesions", "infection",
    "discolouration", "discoloration",
    "leaves turning", "leaves drying",
    "leaf curling", "leaf burning",
    "black patches", "brown patches",
    "white patches", "falling leaves",
    "stunted growth",
    "ಹಳದಿ", "ಹಳದಿಯಾಗುತ್ತಿದೆ",
    "ಕಲೆ", "ಒಣಗುತ್ತಿದೆ", "ಒಣಗುವುದು",
    "ಎಲೆ ಉದುರುವುದು", "ಎಲೆಗಳು ಉದುರುತ್ತಿವೆ",
    "ಎಲೆ ಸುಡುವುದು", "ಎಲೆ ಮುದುಡುವುದು",
    "ಕೊಳೆ"
]


# ---------------------------------------------------------
# TEXT PROCESSING
# ---------------------------------------------------------

def tokenize(text):
    words = re.findall(r"\w+", text.lower())
    return [
        word for word in words
        if word not in STOP_WORDS
    ]


def normalize_search_question(question):
    """
    Convert common Kannada farming terms into English
    search terms so English knowledge-base documents
    can be retrieved.
    """

    normalized = question.lower()

    # Replace longer phrases first.
    for kannada_term in sorted(
        KANNADA_SEARCH_TERMS,
        key=len,
        reverse=True
    ):
        normalized = normalized.replace(
            kannada_term,
            KANNADA_SEARCH_TERMS[kannada_term]
        )

    return normalized


def detect_symptom(question):
    question = question.lower()

    return any(
        keyword in question
        for keyword in SYMPTOM_KEYWORDS
    )


def contains_kannada(text):
    return bool(re.search(r"[\u0C80-\u0CFF]", text))


# ---------------------------------------------------------
# KNOWLEDGE BASE LOADING
# ---------------------------------------------------------

def load_knowledge():
    documents = []

    if not KNOWLEDGE_DIR.exists():
        return documents

    for file_path in KNOWLEDGE_DIR.glob("*.md"):
        content = file_path.read_text(encoding="utf-8")

        # Exclude internal chatbot instructions.
        content = re.sub(
            r"(?ms)^\d+\.\s+How the Agriculture Chatbot Should Use.*?"
            r"(?=^\d+\.\s+Important Data-Quality)",
            "",
            content
        )

        content = re.sub(
            r"(?ms)^\d+\.\s+Important Data-Quality.*?"
            r"(?=^\d+\.\s+Source Reference)",
            "",
            content
        )

        
        # Divide the document into main sections.
        # Recognise numbered title-style headings even when
        # their numbering is inconsistent or out of order.

        sections = []
        current_lines = []
        current_title = file_path.stem

        small_heading_words = {
            "and", "or", "of", "the", "for",
            "in", "to", "with", "on", "by"
        }

        for line in content.splitlines():
            match = re.match(
                r"^\s*(\d{1,2})\.\s+(.+?)\s*$",
                line
            )

            is_main_heading = False

            if match:
                heading = match.group(2).strip()
                words_in_heading = heading.split()

                is_main_heading = (
                    1 <= len(words_in_heading) <= 9
                    and not heading.endswith((".", ":", ";"))
                    and all(
                        word[0].isupper()
                        or word.lower() in small_heading_words
                        for word in words_in_heading
                    )
                )

            if is_main_heading:
                if current_lines:
                    sections.append((
                        current_title,
                        "\n".join(current_lines)
                    ))

                current_title = line.strip()
                current_lines = [line]

            else:
                current_lines.append(line)

        if current_lines:
            sections.append((
                current_title,
                "\n".join(current_lines)
            ))


        for section_title, section in sections:
            section = section.strip()

            if not section:
                continue

            excluded_titles = [
                "Paddy Disease Management",
                "How the Agriculture Chatbot Should Use",
                "Important Data-Quality"
            ]

            if any(
                title.lower() in section_title.lower()
                for title in excluded_titles
            ):
                continue

            paragraphs = [
                paragraph.strip()
                for paragraph in re.split(
                    r"\n\s*\n",
                    section
                )
                if paragraph.strip()
            ]

            chunks = []
            current_chunk = []
            current_word_count = 0

            for paragraph in paragraphs:
                if any(
                    phrase in paragraph
                    for phrase in [
                        "The chatbot should",
                        "The chatbot may",
                        "The chatbot must"
                    ]
                ):
                    continue

                paragraph_length = len(tokenize(paragraph))

                if (
                    current_word_count + paragraph_length > 250
                    and current_chunk
                ):
                    chunks.append("\n\n".join(current_chunk))
                    current_chunk = []
                    current_word_count = 0

                current_chunk.append(paragraph)
                current_word_count += paragraph_length

            if current_chunk:
                chunks.append("\n\n".join(current_chunk))

            for chunk in chunks:
                words = tokenize(chunk)

                if words:
                    documents.append({
                        "source": file_path.name,
                        "title": section_title,
                        "content": chunk,
                        "words": words,
                        "word_counts": Counter(words),
                        "length": len(words)
                    })

    return documents


KNOWLEDGE_DOCUMENTS = load_knowledge()


# ---------------------------------------------------------
# CHAT HISTORY AND FOLLOW-UP DETECTION
# ---------------------------------------------------------

def is_symptom_follow_up(history):
    if not history:
        return False

    for message in reversed(history):
        if not isinstance(message, dict):
            continue

        role = message.get("role", "")
        content = message.get("content", "")

        if role == "assistant" and isinstance(content, str):
            if (
                "Before suggesting any management steps" in content
                or "ನಿರ್ವಹಣಾ ಕ್ರಮಗಳನ್ನು ಸೂಚಿಸುವ ಮೊದಲು" in content
            ):
                return True

        if role == "assistant":
            break

    return False


# ---------------------------------------------------------
# BM25 SEARCH
# ---------------------------------------------------------

def calculate_bm25(
    query_words,
    document,
    search_documents,
    avg_length
):
    total_documents = len(search_documents)

    if total_documents == 0 or avg_length == 0:
        return 0

    score = 0
    k1 = 1.5
    b = 0.75

    for word in query_words:
        document_frequency = sum(
            1 for doc in search_documents
            if word in doc["word_counts"]
        )

        if document_frequency == 0:
            continue

        idf = math.log(
            1 + (
                total_documents - document_frequency + 0.5
            ) / (document_frequency + 0.5)
        )

        frequency = document["word_counts"].get(word, 0)
        doc_length = document["length"]

        denominator = frequency + k1 * (
            1 - b + b * doc_length / avg_length
        )

        score += idf * (
            frequency * (k1 + 1) / denominator
        )

    return score


# ---------------------------------------------------------
# CROP IDENTIFICATION
# ---------------------------------------------------------

def identify_crop(question):
    question_lower = question.lower()

    for crop, keywords in CROP_KEYWORDS.items():
        if any(
            keyword in question_lower
            for keyword in keywords
        ):
            return crop

    return None


def get_crop_documents(selected_crop):
    """
    Match the selected crop with its knowledge-base file.
    Supports known filename spelling variations.
    """

    possible_names = CROP_FILE_NAMES.get(
        selected_crop,
        [selected_crop.replace(" ", "_")]
    )

    return [
        doc for doc in KNOWLEDGE_DOCUMENTS
        if any(
            name in Path(doc["source"]).stem.lower()
            for name in possible_names
        )
    ]


# ---------------------------------------------------------
# MAIN CHATBOT FUNCTION
# ---------------------------------------------------------

def get_chatbot_response(question, history=None):

    if history is None:
        history = []

    if not isinstance(question, str) or not question.strip():
        return {
            "success": False,
            "answer": "Please enter a farming question.",
            "sources": []
        }

    question = question.strip()

    # -----------------------------------------------------
    # 1. BUDGET QUESTIONS
    # -----------------------------------------------------
    budget_answer = get_budget_response(question, [])
    # Keep budget calculations separate from Gemini.
    
    if budget_answer:
        return {
            "success": True,
            "answer": budget_answer,
            "sources": [
                "Karnataka 39 Crops Cost, Yield, Market Price and Net Profit Reference"
            ]
        }

    # -----------------------------------------------------
    # 2. CHECK KNOWLEDGE BASE
    # -----------------------------------------------------

    if not KNOWLEDGE_DOCUMENTS:
        answer = (
            "ಕೃಷಿ ಮಾಹಿತಿ ಸಂಗ್ರಹದಲ್ಲಿ ಪ್ರಸ್ತುತ ಮಾಹಿತಿ ಲಭ್ಯವಿಲ್ಲ."
            if contains_kannada(question)
            else "The agricultural knowledge base is currently empty."
        )
        return {
            "success": False,
            "answer": answer,
            "sources": []
        }

    # -----------------------------------------------------
    # 3. FOLLOW-UP CONTEXT
    # -----------------------------------------------------

    follow_up = is_symptom_follow_up(history)
    context_question = question

    if follow_up:
        for message in reversed(history):
            if (
                isinstance(message, dict)
                and message.get("role") == "user"
                and isinstance(message.get("content"), str)
                and detect_symptom(message.get("content"))
            ):
                context_question = (
                    message["content"] + " " + question
                )
                break

    # -----------------------------------------------------
    # 4. SYMPTOM SAFETY CHECK
    # -----------------------------------------------------

    if detect_symptom(question) and not follow_up:
        if contains_kannada(question):
            answer = (
                "ಬೆಳೆಯಲ್ಲಿನ ಲಕ್ಷಣಗಳನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಲು "
                "ನಾನು ಸಹಾಯ ಮಾಡಬಹುದು. ನಿರ್ವಹಣಾ ಕ್ರಮಗಳನ್ನು "
                "ಸೂಚಿಸುವ ಮೊದಲು ದಯವಿಟ್ಟು ಈ ವಿವರಗಳನ್ನು ತಿಳಿಸಿ:\n\n"
                "1. ಯಾವ ಬೆಳೆಗೆ ಸಮಸ್ಯೆಯಾಗಿದೆ?\n"
                "2. ಯಾವ ಭಾಗದಲ್ಲಿ ಸಮಸ್ಯೆ ಕಾಣಿಸುತ್ತಿದೆ "
                "(ಎಲೆ, ಕಾಂಡ, ಬೇರು ಅಥವಾ ಹಣ್ಣು)?\n"
                "3. ಈ ಲಕ್ಷಣಗಳು ಯಾವಾಗ ಪ್ರಾರಂಭವಾದವು?\n"
                "4. ಕೆಲವು ಗಿಡಗಳಿಗೆ ಮಾತ್ರ ಸಮಸ್ಯೆಯಿದೆಯೇ ಅಥವಾ "
                "ಇಡೀ ಹೊಲಕ್ಕೆ ಹರಡಿದೆಯೇ?\n\n"
                "ಈ ವಿವರಗಳನ್ನು ಹಂಚಿಕೊಳ್ಳಿ."
            )
        else:
            answer = (
                "I can help you understand the crop symptoms. "
                "Before suggesting any management steps, please tell me:\n\n"
                "1. Which crop is affected?\n"
                "2. Which part is affected (leaves, stem, roots or fruits)?\n"
                "3. When did you first notice the symptoms?\n"
                "4. Is the problem affecting a few plants or the entire field?\n\n"
                "Please share these details so I can provide more relevant information."
            )

        return {
            "success": True,
            "answer": answer,
            "sources": []
        }

    # Do not provide a fixed diagnosis after a symptom follow-up.
    # Ask for any essential missing details instead.
    if follow_up:
        if contains_kannada(question):
            answer = (
                "ವಿವರಗಳನ್ನು ಹಂಚಿಕೊಂಡಿದ್ದಕ್ಕಾಗಿ ಧನ್ಯವಾದಗಳು. "
                "ಸಮಸ್ಯೆಯನ್ನು ಇನ್ನಷ್ಟು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಲು ದಯವಿಟ್ಟು "
                "ಈ ವಿವರಗಳನ್ನು ತಿಳಿಸಿ:\n\n"
                "1. ಯಾವ ಜಿಲ್ಲೆಯಲ್ಲಿದೆ ನಿಮ್ಮ ಹೊಲ?\n"
                "2. ಬೆಳೆಯ ಪ್ರಸ್ತುತ ಬೆಳವಣಿಗೆಯ ಹಂತ ಯಾವುದು?\n"
                "3. ಸಮಸ್ಯೆ ಕೆಲವು ಗಿಡಗಳಲ್ಲಿದೆಯೇ ಅಥವಾ ಹೆಚ್ಚಿನ "
                "ಗಿಡಗಳಲ್ಲಿದೆಯೇ?\n\n"
                "ಸರಿಯಾದ ಸಮಸ್ಯೆ ಗುರುತಿಸುವ ಮೊದಲು ಕೀಟನಾಶಕ "
                "ಅಥವಾ ರೋಗನಾಶಕಗಳನ್ನು ಬಳಸಬೇಡಿ. ಸ್ಥಳೀಯ ಕೃಷಿ "
                "ಅಧಿಕಾರಿ ಅಥವಾ ಕೃಷಿ ವಿಜ್ಞಾನ ಕೇಂದ್ರದ ಸಲಹೆ ಪಡೆಯಿರಿ."
            )
        else:
            answer = (
                "Thank you for sharing the details. I need a little "
                "more information before suggesting any management steps.\n\n"
                "1. Which district and taluk is your farm in?\n"
                "2. What is the current growth stage of the crop?\n"
                "3. Is the problem affecting a few plants or most of the field?\n\n"
                "Please avoid applying pesticides without proper "
                "problem identification. You can also consult your local "
                "agricultural officer or Krishi Vigyan Kendra."
            )

        return {
            "success": True,
            "answer": answer,
            "sources": []
        }

    # -----------------------------------------------------
    # 5. NORMALIZE THE QUESTION FOR SEARCH
    # -----------------------------------------------------

    search_question = normalize_search_question(context_question)
    query_words = tokenize(search_question)

    if not query_words:
        answer = (
            "ದಯವಿಟ್ಟು ಕೃಷಿಗೆ ಸಂಬಂಧಿಸಿದ ನಿರ್ದಿಷ್ಟ ಪ್ರಶ್ನೆಯನ್ನು ಕೇಳಿ."
            if contains_kannada(question)
            else "Please ask a specific farming question."
        )
        return {
            "success": False,
            "answer": answer,
            "sources": []
        }

    question_lower = search_question.lower()

    # -----------------------------------------------------
    # 6. CHECK UNSUPPORTED CROPS
    # -----------------------------------------------------

    for crop in UNSUPPORTED_CROPS:
        if crop in question.lower():
            if contains_kannada(question):
                answer = (
                    "ಕ್ಷಮಿಸಿ, ಈ ಬೆಳೆಗೆ ಪ್ರತ್ಯೇಕವಾದ ಬೆಳೆ ಮಾರ್ಗದರ್ಶಿ "
                    "ಪ್ರಸ್ತುತ ಲಭ್ಯವಿಲ್ಲ. ಲಭ್ಯವಿರುವ ಬೆಳೆಗಳ ಬಗ್ಗೆ "
                    "ಪ್ರಶ್ನೆ ಕೇಳಿ."
                )
            else:
                answer = (
                    f"Sorry, I currently don't have a dedicated "
                    f"cultivation guide for {crop}. "
                    "Please ask about a crop with an available cultivation guide."
                )

            return {
                "success": True,
                "answer": answer,
                "sources": []
            }

    # -----------------------------------------------------
    # 7. IDENTIFY THE CROP
    # -----------------------------------------------------

    selected_crop = identify_crop(question_lower)

    # -----------------------------------------------------
    # 8. IDENTIFY THE TOPIC
    # -----------------------------------------------------

    detected_topics = []

    for topic, keywords in TOPIC_KEYWORDS.items():
        if any(
            keyword in question_lower
            for keyword in keywords
        ):
            detected_topics.append(topic)

    # -----------------------------------------------------
    # 9. RESTRICT DOCUMENTS TO THE SELECTED CROP
    # -----------------------------------------------------

    search_documents = KNOWLEDGE_DOCUMENTS

    if selected_crop:
        search_documents = get_crop_documents(selected_crop)

        if not search_documents:
            if contains_kannada(question):
                answer = (
                    f"{selected_crop} ಬೆಳೆಗೆ ಸಂಬಂಧಿಸಿದ "
                    "ಮಾರ್ಗದರ್ಶಿ ಜ್ಞಾನಕೋಶದಲ್ಲಿ ಕಂಡುಬಂದಿಲ್ಲ."
                )
            else:
                answer = (
                    f"I could not find a knowledge-base document "
                    f"for {selected_crop}. Please try another crop."
                )

            return {
                "success": True,
                "answer": answer,
                "sources": []
            }

    # -----------------------------------------------------
    # 10. IDENTIFY GENERAL CULTIVATION QUESTIONS
    # -----------------------------------------------------

    
    specific_topics = {
        "fertilizer", "irrigation", "variety",
        "sowing", "nursery", "weed", "pest",
        "disease", "harvesting", "soil"
    }

    is_general_cultivation = (
        selected_crop is not None
        and "cultivation" in detected_topics
        and not any(
            topic in specific_topics
            for topic in detected_topics
        )
    )


    # -----------------------------------------------------
    # 11. FILTER DOCUMENTS BY TOPIC
    # -----------------------------------------------------

    if detected_topics and not is_general_cultivation:

        specific_topics = {
    "fertilizer", "irrigation", "variety",
    "sowing", "nursery", "weed", "pest",
    "disease", "harvesting", "soil"
}

        topics_to_match = [
            topic for topic in detected_topics
            if topic != "cultivation"
    ] if any(topic in specific_topics for topic in detected_topics) else detected_topics

        matching_topics = [
            keyword
            for topic in topics_to_match
            for keyword in TOPIC_TITLE_KEYWORDS.get(topic, [])
]

        matching_documents = [
            doc for doc in search_documents
            if any(
                keyword in doc["title"].lower()
                for keyword in matching_topics
            )
        ]

        if matching_documents:
            search_documents = matching_documents
        else:
            search_documents = []

    elif not detected_topics:
        if contains_kannada(question):
            answer = (
                "ದಯವಿಟ್ಟು ಬೆಳೆ ಕೃಷಿ, ಬಿತ್ತನೆ, ನೀರಾವರಿ, "
                "ಗೊಬ್ಬರ, ಕಳೆ, ಕೀಟ ಅಥವಾ ರೋಗಗಳ ಬಗ್ಗೆ "
                "ನಿರ್ದಿಷ್ಟವಾಗಿ ಪ್ರಶ್ನೆ ಕೇಳಿ."
            )
        else:
            answer = (
                "I could not identify a specific agricultural topic. "
                "Please ask about crop cultivation, sowing, irrigation, "
                "fertilizers, weeds, pests or diseases."
            )

        return {
            "success": True,
            "answer": answer,
            "sources": []
        }

    # -----------------------------------------------------
    # 12. ASK FOR CROP WHEN REQUIRED
    # -----------------------------------------------------

    if selected_crop is None and detected_topics:
        crop_specific_topics = {
            "fertilizer", "irrigation", "variety",
            "sowing", "nursery", "weed", "pest",
            "disease", "harvesting", "soil"
        }

        if any(
            topic in crop_specific_topics
            for topic in detected_topics
        ):
            if contains_kannada(question):
                answer = (
                    "ದಯವಿಟ್ಟು ಯಾವ ಬೆಳೆಯ ಬಗ್ಗೆ ಮಾಹಿತಿ ಬೇಕು "
                    "ಎಂದು ತಿಳಿಸಿ. ಉದಾಹರಣೆಗೆ ರಾಗಿ, ಭತ್ತ, "
                    "ಮೆಕ್ಕೆಜೋಳ ಅಥವಾ ಹತ್ತಿ."
                )
            else:
                answer = (
                    "Please mention the crop you are asking about. "
                    "For example, paddy, ragi, maize or cotton."
                )

            return {
                "success": True,
                "answer": answer,
                "sources": []
            }

    # -----------------------------------------------------
    # 13. CALCULATE BM25 SCORES
    # -----------------------------------------------------

    if not search_documents:
        answer = (
            "ಹೊಂದಾಣಿಕೆಯಾಗುವ ಕೃಷಿ ಮಾಹಿತಿ ಕಂಡುಬಂದಿಲ್ಲ."
            if contains_kannada(question)
            else "No matching agricultural information was found."
        )
        return {
            "success": True,
            "answer": answer,
            "sources": []
        }

    avg_length = sum(
        doc["length"] for doc in search_documents
    ) / len(search_documents)

    results = []

    for document in search_documents:
        score = calculate_bm25(
            query_words,
            document,
            search_documents,
            avg_length
        )

        if score > 0:
            results.append({
                "score": score,
                "source": document["source"],
                "title": document["title"],
                "content": document["content"]
            })

    results.sort(
        key=lambda item: item["score"],
        reverse=True
    )

    # -----------------------------------------------------
    # 14. SELECT SECTIONS FOR GENERAL CULTIVATION
    # -----------------------------------------------------

    if is_general_cultivation:
        # Crop guides do not all use identical section headings.
        # Use the best BM25 matches instead of relying on fixed titles.
        best_results = results[:8]

        # If a broad cultivation question does not score any section,
        # use the first available sections from that crop's guide.
        if not best_results:
            best_results = [
                {
                    "score": 0,
                    "source": document["source"],
                    "title": document["title"],
                    "content": document["content"]
                }
                for document in search_documents[:8]
            ]

        if not best_results:
            if contains_kannada(question):
                answer = (
                    "ಈ ಬೆಳೆಗೆ ಸಂಬಂಧಿಸಿದ ಸಾಕಷ್ಟು ಕೃಷಿ ಮಾಹಿತಿ "
                    "ಪ್ರಸ್ತುತ ಲಭ್ಯವಿಲ್ಲ."
                )
            else:
                answer = (
                    "I could not find sufficient cultivation "
                    "information for this crop."
                )

            return {
                "success": True,
                "answer": answer,
                "sources": []
            }

    else:
        # Specific questions use BM25 ranking.
        if not results or results[0]["score"] < 0.5:
            if contains_kannada(question):
                answer = (
                    "ನಿಮ್ಮ ಪ್ರಶ್ನೆಗೆ ಸಂಬಂಧಿಸಿದ ಸಾಕಷ್ಟು ಮಾಹಿತಿ "
                    "ಕೃಷಿ ಜ್ಞಾನಕೋಶದಲ್ಲಿ ಕಂಡುಬಂದಿಲ್ಲ. "
                    "ದಯವಿಟ್ಟು ಪ್ರಶ್ನೆಯನ್ನು ಬೇರೆ ರೀತಿಯಲ್ಲಿ ಕೇಳಿ."
                )
            else:
                answer = (
                    "I could not find sufficiently relevant information "
                    "in my agricultural knowledge base. Please try "
                    "asking your question differently."
                )

            return {
                "success": True,
                "answer": answer,
                "sources": []
            }

        best_results = results[:3]

    # -----------------------------------------------------

    # 15. REMOVE INTERNAL CHATBOT INSTRUCTIONS
    # -----------------------------------------------------

    best_results = [
        item for item in best_results
        if "chatbot usage" not in item["title"].lower()
        and "how the chatbot should use" not in item["title"].lower()
        and "important data-quality" not in item["title"].lower()
    ]

    for item in best_results:
        item["content"] = re.sub(
            r"(?ms)^\s*\d+\.\s*(?:Chatbot Usage|How the Chatbot Should Use This Information)\s*$.*\Z",
            "",
            item["content"]
        ).strip()

    # -----------------------------------------------------
    # 16. REMOVE DUPLICATE CONTENT
    # -----------------------------------------------------

    unique_results = []
    seen_content = set()

    for item in best_results:
        content = item["content"].strip()

        if content and content not in seen_content:
            unique_results.append(item)
            seen_content.add(content)

    if not unique_results:
        answer = (
            "ಬಳಸಬಹುದಾದ ಕೃಷಿ ಮಾಹಿತಿ ಕಂಡುಬಂದಿಲ್ಲ."
            if contains_kannada(question)
            else "No usable agricultural information was found."
        )
        return {
            "success": True,
            "answer": answer,
            "sources": []
        }

    # -----------------------------------------------------
    # 17. PREPARE CONTEXT FOR GEMINI
    # -----------------------------------------------------

    retrieved_context = "\n\n".join(
        f"Section: {item['title']}\n"
        f"Source: {item['source']}\n"
        f"Information:\n{item['content']}"
        for item in unique_results
    )

    sources = list(dict.fromkeys(
        item["source"] for item in unique_results
    ))

    # -----------------------------------------------------
    # 18. GENERATE THE FINAL ANSWER
    # -----------------------------------------------------

    answer = generate_farmer_answer(
        question,
        retrieved_context
    )

    # Use retrieved information if Gemini is unavailable.
    if not answer:
        answer = "\n\n".join(
            item["content"] for item in unique_results
        )

    return {
        "success": True,
        "answer": answer,
        "sources": sources
    }
