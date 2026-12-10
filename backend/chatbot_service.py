
import re
import math
from pathlib import Path
from collections import Counter
from budget_service import get_budget_response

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


def tokenize(text):
    words = re.findall(r"\w+", text.lower())
    return [word for word in words if word not in STOP_WORDS]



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

        # Identify main sections without splitting nested lists.
        sections = []
        current_lines = []
        current_title = file_path.stem
        last_main_number = 0

        for line in content.splitlines():

            match = re.match(r"^(\d{1,2})\.\s+(.+?)\s*$", line)

            is_main_heading = False

            if match:
                number = int(match.group(1))
                heading = match.group(2).strip()

                # Main headings normally follow increasing numbers.
                if number > last_main_number:
                    is_main_heading = True

                # Paddy has a Source Reference numbered 6
                # after section 10.
                if heading.lower() == "source reference":
                    is_main_heading = True

            if is_main_heading:
                if current_lines:
                    sections.append((
                        current_title,
                        "\n".join(current_lines)
                    ))

                current_title = line.strip()
                current_lines = [line]
                last_main_number = number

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
                for paragraph in re.split(r"\n\s*\n", section)
                if paragraph.strip()
            ]

            chunks = []
            current_chunk = []
            current_word_count = 0

            for paragraph in paragraphs:

                if any(phrase in paragraph for phrase in [
                    "The chatbot should",
                    "The chatbot may",
                    "The chatbot must"
                ]):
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


def is_symptom_follow_up(history):
    if not history:
        return False

    for message in reversed(history):

        if not isinstance(message, dict):
            continue

        role = message.get("role", "")
        content = message.get("content", "")

        if role == "assistant" and isinstance(content, str):
            if "Before suggesting any management steps" in content:
                return True

        if role == "assistant":
            break

    return False


def detect_symptom(question):
    symptom_keywords = [
        "yellow", "yellowing", "spots",
        "wilting", "drying", "rot",
        "blight", "lesions", "infection",
        "discolouration", "discoloration",
        "leaves turning", "leaves drying",
        "leaf curling", "leaf burning",
        "black patches", "brown patches",
        "white patches", "falling leaves",
        "stunted growth"
    ]

    question = question.lower()

    return any(
        keyword in question
        for keyword in symptom_keywords
    )



def calculate_bm25(query_words, document, search_documents, avg_length):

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


def get_chatbot_response(question, history=None):

    if history is None:
        history = []

    if not isinstance(question, str) or not question.strip():
        return {
            "success": False,
            "answer": "Please enter a farming question.",
            "sources": []
        }

    follow_up = is_symptom_follow_up(history)
    context_question = question

    # Add previous symptom question for context.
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

    query_words = tokenize(context_question)

    if not query_words:
        return {
            "success": False,
            "answer": "Please ask a specific farming question.",
            "sources": []
        }

    if not KNOWLEDGE_DOCUMENTS:
        return {
            "success": False,
            "answer": "The agricultural knowledge base is empty.",
            "sources": []
        }

    # Ask follow-up questions when symptoms are reported.
    if detect_symptom(question) and not follow_up:
        return {
            "success": True,
            "answer": (
                "I can help you understand the crop symptoms. "
                "Before suggesting any management steps, please tell me:\n\n"
                "1. Which crop is affected?\n"
                "2. Which part is affected (leaves, stem, roots or fruits)?\n"
                "3. When did you first notice the symptoms?\n"
                "4. Is the problem affecting a few plants or the entire field?\n\n"
                "Please share these details so I can provide more relevant information."
            ),
            "sources": []
        }

    # Handle replies to symptom questions safely.
    if follow_up:
        return {
            "success": True,
            "answer": (
                "Thank you for sharing the details. Yellowing of paddy "
                "leaves can have several possible causes. I need a little "
                "more information before suggesting any management steps.\n\n"
                "1. Are older leaves or younger leaves turning yellow?\n"
                "2. Is the yellowing uniform, or are there spots?\n"
                "3. Is it affecting a few plants or most of the field?\n"
                "4. Which district and taluk is your farm in?\n"
                "5. What is the current growth stage of the paddy crop?\n\n"
                "Please avoid applying pesticides without proper disease "
                "identification. You can also consult your local agricultural "
                "officer or Krishi Vigyan Kendra."
            ),
            "sources": []
        }
        # Handle cultivation budget and profit questions.
    budget_answer = get_budget_response(question)

    if budget_answer:
        return {
            "success": True,
            "answer": budget_answer,
            "sources": [
                "Karnataka 39 Crops Cost, Yield, Market Price and Net Profit Reference"
            ]
        }


    question_lower = context_question.lower()

    # Identify the crop.
    crop_keywords = {
    "baby corn": ["baby corn"],
    "barnyard millet": ["barnyard millet"],
    "black gram": ["black gram"],
    "chickpea": ["chickpea", "bengal gram"],
    "cotton": ["cotton"],
    "cowpea": ["cowpea"],
    "foxtail millet": ["foxtail millet"],
    "grain amaranth": ["grain amaranth"],
    "green gram": ["green gram", "moong", "mung"],
    "groundnut": ["groundnut", "peanut"],
    "haraka": ["haraka"],
    "horse gram": ["horse gram"],
    "jowar": ["jowar", "sorghum"],
    "kodo millet": ["kodo millet"],
    "little millet": ["little millet"],
    "maize": ["maize", "corn"],
    "niger seed": ["niger seed"],
    "paddy": ["paddy", "rice"],
    "pearl millet": ["pearl millet", "bajra"],
    "pigeon pea": ["pigeon pea", "red gram", "tur"],
    "popcorn": ["popcorn"],
    "proso millet": ["proso millet"],
    "ragi": ["ragi", "finger millet"],
    "safflower": ["safflower"],
    "sesame": ["sesame", "til"],
    "soybean": ["soybean", "soya"],
    "sugarcane": ["sugarcane"],
    "sunflower": ["sunflower"],
    "virginia tobacco": ["virginia tobacco", "tobacco"]
}

    selected_crop = None
    unsupported_crops = [
    "wheat", "barley"
]

    for crop in unsupported_crops:
        if crop in question.lower():
            return {
            "success": True,
            "answer": (
                f"Sorry, I currently don't have a dedicated "
                f"cultivation guide for {crop}. "
                f"Please ask about paddy, soybean, maize, "
                f"ragi or groundnut."
            ),
            "sources": []
        }
    for crop, keywords in crop_keywords.items():
        if any(keyword in question_lower for keyword in keywords):
            selected_crop = crop
            break

    # Identify the topic.
    topic_keywords = {
        "irrigation": [
    "water", "irrigation", "irrigate",
    "irrigated", "irrigating", "watering"
    ],

        "fertilizer": [
            "fertilizer", "manure", "nutrient", "nitrogen",
            "phosphorus", "potassium", "urea"
        ],
        "weed": [
            "weed", "weeds", "herbicide"
        ],
        "pest": [
            "pest", "insect", "attack", "insects"
        ],
        "disease": [
            "disease", "symptom", "symptoms", "spots",
            "infection", "yellow", "yellowing", "discolouration",
            "discoloration", "drying", "wilting", "rot",
            "lesion", "lesions", "blight", "leaf"
        ],
        "nursery": [
            "nursery", "seedling", "transplant"
        ],
        "variety": [
            "variety", "varieties", "duration"
        ],
        "sowing": [
            "sowing", "sow", "planting",
            "plant", "when to sow"
        ],
        "cultivation": [
            "cultivate", "cultivation", "farming",
            "growing", "grow", "method"
        ]
    }

    detected_topics = []

    for topic, keywords in topic_keywords.items():
        if any(keyword in question_lower for keyword in keywords):
            detected_topics.append(topic)

    # Restrict documents to the selected crop.
        # Restrict documents strictly to the selected crop.
    search_documents = KNOWLEDGE_DOCUMENTS

    if selected_crop:
        crop_file_name = selected_crop.lower().replace(" ", "_")

        search_documents = [
            doc for doc in KNOWLEDGE_DOCUMENTS
            if crop_file_name in Path(doc["source"]).stem.lower()
    ]

        # Never search other crops if the selected crop
        # does not have a matching knowledge-base document.
        if not search_documents:
            return {
                "success": True,
                "answer": (
                    f"I could not find a knowledge-base document "
                    f"for {selected_crop}. Please try another crop."
                ),
                "sources": []
            }

    # Identify general cultivation questions.
    is_general_cultivation = (
        selected_crop is not None
        and "cultivation" in detected_topics
    )

    # Filter documents by topic for specific questions.
    # General cultivation questions need all documents for that crop.
    if detected_topics and not is_general_cultivation:

        topic_title_keywords = {
            "irrigation": ["irrigation", "water management"],
            "fertilizer": ["fertilizer management", "nutrient"],
            "weed": ["weed management"],
            "pest": [
                "pest management", "integrated pest",
                "pest and disease monitoring"
            ],
            "disease": ["disease management"],
            "nursery": ["nursery preparation"],
            "variety": ["varieties", "variety"],
            "sowing": [
                "sowing season", "sowing method",
                "sowing and transplanting"
            ],
            "cultivation": [
                "introduction", "recommended varieties",
                "sowing season", "input requirements",
                "soil selection", "land preparation",
                "seed treatment", "sowing method",
                "fertilizer management", "irrigation",
                "weed management", "intercropping", "harvesting"
            ]
        }

        matching_topics = [
            keyword
            for topic in detected_topics
            for keyword in topic_title_keywords.get(topic, [])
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

    elif not detected_topics:
        return {
            "success": True,
            "answer": (
                "I could not identify a specific agricultural topic. "
                "Please ask about crop cultivation, sowing, irrigation, "
                "fertilizers, weeds, pests or diseases."
            ),
            "sources": []
        }
        # Ask for the crop when a crop-specific topic is mentioned.
    if selected_crop is None and detected_topics:
        crop_specific_topics = {
            "fertilizer", "irrigation", "variety",
            "sowing", "nursery", "weed", "pest", "disease"
        }

        if any(topic in crop_specific_topics for topic in detected_topics):
            return {
                "success": True,
                "answer": (
                    "Please ask about any crop with an available cultivation guide."
                ),
                "sources": []
            }
    # Calculate BM25 scores.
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

    # Select sections for general cultivation questions.
    if is_general_cultivation:

        if selected_crop == "paddy":
            preferred_sections = [
                "Introduction",
                "Paddy Varieties and Crop Duration",
                "Sowing and Transplanting Period",
                "Paddy Nursery Preparation",
                "Main Field Preparation",
                "Paddy Transplanting",
                "Different Methods of Paddy Cultivation",
                "System of Rice Intensification",
                "Paddy Irrigation",
                "Paddy Weed Management",
                "Paddy Nutrient and Fertilizer Management",
                "Mechanised Paddy Cultivation"
            ]
        else:
            preferred_sections = [
                "Introduction",
                "Recommended Varieties",
                "Sowing Season",
                "Input Requirements",
                "Soil Selection",
                "Land Preparation",
                "Seed Treatment",
                "Sowing Method",
                "Fertilizer Management",
                "Irrigation",
                "Weed Management",
                "Intercropping",
                "Harvesting"
            ]

        best_results = []

        for section in preferred_sections:
            for document in search_documents:
                if section.lower() in document["title"].lower():
                    best_results.append({
                        "score": 0,
                        "source": document["source"],
                        "title": document["title"],
                        "content": document["content"]
                    })
                    break

        if not best_results:
            return {
                "success": True,
                "answer": (
                    "I could not find sufficient cultivation "
                    "information for this crop."
                ),
                "sources": []
            }

    else:
        # Specific questions use BM25 ranking.
        if not results or results[0]["score"] < 0.5:
            return {
                "success": True,
                "answer": (
                    "I could not find sufficiently relevant information "
                    "in my agricultural knowledge base. Please try "
                    "asking your question differently."
                ),
                "sources": []
            }

        best_results = results[:3]

        # Remove internal chatbot instruction sections.
        best_results = [
        item for item in best_results
        if "chatbot usage" not in item["title"].lower()
        and "how the chatbot should use" not in item["title"].lower()
    ]
    # Remove internal chatbot instructions from section content.
    for item in best_results:
        item["content"] = re.sub(
       r"(?ms)^\s*\d+\.\s*(?:Chatbot Usage|How the Chatbot Should Use This Information)\s*$.*\Z",
           "",
        item["content"]
    ).strip()
    # Remove duplicate content.
    unique_results = []
    seen_content = set()

    for item in best_results:
        content = item["content"].strip()

        if content not in seen_content:
            unique_results.append(item)
            seen_content.add(content)

    # Construct the final answer.
    answer = "\n\n".join(
        item["content"] for item in unique_results
    )

    sources = list(dict.fromkeys(
        item["source"] for item in unique_results
    ))

    return {
        "success": True,
        "answer": answer,
        "sources": sources
    }
