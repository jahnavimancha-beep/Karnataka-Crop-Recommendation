
import re

# Indicative Karnataka per-acre estimates.
# Source: Karnataka 39 Crops Cost, Yield,
# Market Price and Net Profit Reference.
def is_kannada(text):
    return any("\u0c80" <= ch <= "\u0cff" for ch in text)

CROP_BUDGETS = {
    "arecanut": {
        "cost": (57800, 78200), "yield_kg": (750, 1050),
        "price_quintal": (40000, 48000),
        "revenue": (300000, 504000), "profit": (222000, 446000)
    },
    "bajra": {
        "cost": (14300, 19300), "yield_kg": (800, 1200),
        "price_quintal": (2200, 2700),
        "revenue": (17600, 32400), "profit": (-1700, 18100)
    },
    "banana": {
        "cost": (55700, 75300), "yield_kg": (14000, 20000),
        "price_quintal": (1200, 1800),
        "revenue": (168000, 360000), "profit": (92700, 304000)
    },
    "black gram": {
        "cost": (13800, 18600), "yield_kg": (350, 550),
        "price_quintal": (6400, 7800),
        "revenue": (22400, 42900), "profit": (3800, 29100)
    },
    "cardamom": {
        "cost": (70600, 95400), "yield_kg": (150, 240),
        "price_quintal": (120000, 180000),
        "revenue": (180000, 432000), "profit": (84600, 361000)
    },
    "cashew": {
        "cost": (27600, 37400), "yield_kg": (450, 750),
        "price_quintal": (11500, 15500),
        "revenue": (51750, 116000), "profit": (14350, 88650)
    },
    "chickpea": {
        "cost": (16600, 22400), "yield_kg": (500, 800),
        "price_quintal": (5000, 6200),
        "revenue": (25000, 49600), "profit": (2600, 33000)
    },
    "chilli": {
        "cost": (46300, 62700), "yield_kg": (1000, 1500),
        "price_quintal": (13500, 19500),
        "revenue": (135000, 292500), "profit": (72300, 246000)
    },
    "coconut": {
        "cost": (38200, 51700), "yield_kg": (4500, 6500),
        "price_quintal": (3200, 4500),
        "revenue": (70400, 144000), "profit": (18700, 106000),
        "yield_unit": "nuts"
    },
    "coffee": {
        "cost": (46300, 62700), "yield_kg": (400, 650),
        "price_quintal": (26000, 38000),
        "revenue": (104000, 247000), "profit": (41300, 201000)
    },
    "cotton": {
        "cost": (29300, 39700), "yield_kg": (700, 1100),
        "price_quintal": (6600, 7800),
        "revenue": (46200, 85800), "profit": (6500, 56500)
    },
    "ginger": {
        "cost": (68000, 92000), "yield_kg": (6000, 9000),
        "price_quintal": (3800, 6200),
        "revenue": (228000, 558000), "profit": (136000, 490000)
    },
    "grapes": {
        "cost": (91000, 123000), "yield_kg": (8000, 11500),
        "price_quintal": (3600, 5400),
        "revenue": (288000, 621000), "profit": (165000, 530000)
    },
    "groundnut": {
        "cost": (21200, 28700), "yield_kg": (650, 1000),
        "price_quintal": (5800, 7200),
        "revenue": (37700, 72000), "profit": (9000, 50800)
    },
    "guava": {
        "cost": (33600, 45400), "yield_kg": (5500, 8000),
        "price_quintal": (2400, 3800),
        "revenue": (132000, 304000), "profit": (86600, 270000)
    },
    "horse gram": {
        "cost": (10500, 14500), "yield_kg": (300, 500),
        "price_quintal": (4400, 6000),
        "revenue": (13200, 30000), "profit": (-1300, 19500)
    },
    "jowar": {
        "cost": (14500, 19700), "yield_kg": (900, 1400),
        "price_quintal": (2800, 3600),
        "revenue": (25200, 50400), "profit": (5500, 35900)
    },
    "kidney bean": {
        "cost": (23400, 31600), "yield_kg": (500, 750),
        "price_quintal": (7200, 9800),
        "revenue": (36000, 73500), "profit": (4400, 50100)
    },
    "maize": {
        "cost": (20400, 27600), "yield_kg": (2000, 2800),
        "price_quintal": (2000, 2450),
        "revenue": (40000, 68600), "profit": (12400, 48200)
    },
    "mango": {
        "cost": (34800, 47100), "yield_kg": (3500, 5500),
        "price_quintal": (3500, 6000),
        "revenue": (123000, 330000), "profit": (75400, 295000)
    },
    "moth bean": {
        "cost": (10700, 14500), "yield_kg": (250, 450),
        "price_quintal": (5000, 6800),
        "revenue": (12500, 30600), "profit": (-2000, 19900)
    },
    "green gram": {
        "cost": (14900, 20100), "yield_kg": (350, 550),
        "price_quintal": (7400, 8600),
        "revenue": (25900, 47300), "profit": (5800, 32400)
    },
    "muskmelon": {
        "cost": (29300, 39700), "yield_kg": (6500, 9500),
        "price_quintal": (1400, 2400),
        "revenue": (91000, 228000), "profit": (51300, 199000)
    },
    "onion": {
        "cost": (40800, 55200), "yield_kg": (7000, 10500),
        "price_quintal": (1400, 2600),
        "revenue": (98000, 273000), "profit": (42800, 232000)
    },
    "papaya": {
        "cost": (46800, 63200), "yield_kg": (15000, 22000),
        "price_quintal": (1100, 1800),
        "revenue": (165000, 396000), "profit": (102000, 349000)
    },
    "black pepper": {
        "cost": (51000, 69000), "yield_kg": (300, 500),
        "price_quintal": (50000, 64000),
        "revenue": (150000, 320000), "profit": (81000, 269000)
    },
    "pigeon pea": {
        "cost": (16700, 22500), "yield_kg": (450, 750),
        "price_quintal": (7000, 8800),
        "revenue": (31500, 66000), "profit": (9000, 49300)
    },
    "pomegranate": {
        "cost": (57400, 77600), "yield_kg": (4500, 6500),
        "price_quintal": (7500, 12500),
        "revenue": (337500, 812500), "profit": (260000, 755000)
    },
    "ragi": {
        "cost": (15100, 20500), "yield_kg": (900, 1350),
        "price_quintal": (3600, 4300),
        "revenue": (32400, 58050), "profit": (11900, 42950)
    },
    "paddy": {
        "cost": (34400, 46600), "yield_kg": (2000, 2700),
        "price_quintal": (2200, 2800),
        "revenue": (44000, 75600), "profit": (-2600, 41200)
    },

    "sapota": {
        "cost": (31000, 42000), "yield_kg": (5000, 7500),
        "price_quintal": (2200, 3400),
        "revenue": (110000, 255000), "profit": (68000, 224000)
    },
    "sesame": {
        "cost": (13900, 18900), "yield_kg": (280, 450),
        "price_quintal": (10500, 14500),
        "revenue": (29400, 65250), "profit": (10500, 51350)
    },
    "sugarcane": {
        "cost": (64200, 86800), "yield_kg": (38000, 52000),
        "price_quintal": (315, 360),
        "revenue": (119700, 187200), "profit": (32900, 123000)
    },
    "sunflower": {
        "cost": (17300, 23300), "yield_kg": (550, 850),
        "price_quintal": (5800, 7000),
        "revenue": (31900, 59500), "profit": (8600, 42200)
    },
    "tobacco": {
        "cost": (45500, 61500), "yield_kg": (550, 800),
        "price_quintal": (16500, 23500),
        "revenue": (90750, 188000), "profit": (29250, 143000)
    },
    "tomato": {
        "cost": (45500, 61500), "yield_kg": (12000, 18000),
        "price_quintal": (1200, 2600),
        "revenue": (144000, 468000), "profit": (82500, 423000)
    },
    "turmeric": {
        "cost": (58000, 78000), "yield_kg": (2200, 3000),
        "price_quintal": (10500, 14500),
        "revenue": (231000, 435000), "profit": (153000, 377000)
    },
    "watermelon": {
        "cost": (29300, 39700), "yield_kg": (10000, 15000),
        "price_quintal": (900, 1600),
        "revenue": (90000, 240000), "profit": (50300, 211000)
    }
}
def format_rupees(amount):
    return f"₹{amount:,.0f}"


def get_budget_response(message, history=None):

    question = message.lower()
    history_text = ""

    if history:
        for item in history:
            if isinstance(item, dict):
                history_text += " " + item.get("content", "")

    search_question = question + " " + history_text.lower()
    budget_keywords = [
    "budget", "cultivation cost", "farming cost",
    "cost of cultivation", "profit", "revenue",
    "expense", "expenses", "afford",
    "enough", "sufficient", "is it enough",
    "can i afford",
    "cost", "how much does",
    "ಖರ್ಚು ಎಷ್ಟು", "ವೆಚ್ಚ ಎಷ್ಟು",
    "ಖರ್ಚ", "ವೆಚ್ಚ", "ಲಾಭ", "ಆದಾಯ",
    "ಬಜೆಟ್", "ಸಾಕಾಗುತ್ತದೆಯೇ"
]
    if not any(word in search_question for word in budget_keywords):
        return None

    selected_crop = None

    
    crop_aliases = {
    # English aliases
    "rice": "paddy",
    "pearl millet": "bajra",
    "finger millet": "ragi",
    "sorghum": "jowar",
    "great millet": "jowar",
    "bengal gram": "chickpea",
    "chana": "chickpea",
    "rajma": "kidney bean",
    "mung": "green gram",
    "moong": "green gram",
    "mung bean": "green gram",
    "tur": "pigeon pea",
    "toor": "pigeon pea",
    "toor dal": "pigeon pea",
    "arhar": "pigeon pea",
    "red gram": "pigeon pea",
    "urad": "black gram",
    "urad dal": "black gram",
    "areca nut": "arecanut",
    "ground nut": "groundnut",
    "peanut": "groundnut",
    "corn": "maize",
    "maize corn": "maize",
    "chilli pepper": "chilli",
    "chili": "chilli",
    "cashew nut": "cashew",
    "sugar cane": "sugarcane",
    "musk melon": "muskmelon",
    "matki": "moth bean",
    "sapota fruit": "sapota",

    # Kannada crop names
    "ಅಡಿಕೆ": "arecanut",
    "ಸಜ್ಜೆ": "bajra",
    "ಬಾಳೆ": "banana",
    "ಬಾಳೆಹಣ್ಣು": "banana",
    "ಉದ್ದು": "black gram",
    "ಉದ್ದಿನಕಾಳು": "black gram",
    "ಕರಿಮೆಣಸು": "black pepper",
    "ಏಲಕ್ಕಿ": "cardamom",
    "ಗೋಡಂಬಿ": "cashew",
    "ಕಡಲೆ": "chickpea",
    "ಕಡಲೆಕಾಳು": "chickpea",
    "ಮೆಣಸಿನಕಾಯಿ": "chilli",
    "ತೆಂಗಿನಕಾಯಿ": "coconut",
    "ಕಾಫಿ": "coffee",
    "ಹತ್ತಿ": "cotton",
    "ಶುಂಠಿ": "ginger",
    "ದ್ರಾಕ್ಷಿ": "grapes",
    "ಹೆಸರುಕಾಳು": "green gram",
    "ಹೆಸರು": "green gram",
    "ಶೇಂಗಾ": "groundnut",
    "ಕಡಲೆಕಾಯಿ": "groundnut",
    "ಸೀಬೆಹಣ್ಣು": "guava",
    "ಹುರುಳಿ": "horse gram",
    "ಜೋಳ": "jowar",
    "ರಾಜ್ಮಾ": "kidney bean",
    "ಮೆಕ್ಕೆಜೋಳ": "maize",
    "ಮಾವು": "mango",
    "ಮಟ್ಕಿ": "moth bean",
    "ಮಡಿಕೆಕಾಳು": "moth bean",
    "ಖರ್ಬೂಜ": "muskmelon",
    "ಈರುಳ್ಳಿ": "onion",
    "ಭತ್ತ": "paddy",
    "ಅಕ್ಕಿ": "paddy",
    "ಪಪ್ಪಾಯಿ": "papaya",
    "ತೊಗರಿ": "pigeon pea",
    "ತೊಗರಿ ಕಾಳು": "pigeon pea",
    "ದಾಳಿಂಬೆ": "pomegranate",
    "ರಾಗಿ": "ragi",
    "ಸಪೋಟ": "sapota",
    "ಎಳ್ಳು": "sesame",
    "ಕಬ್ಬು": "sugarcane",
    "ಸೂರ್ಯಕಾಂತಿ": "sunflower",
    "ತಂಬಾಕು": "tobacco",
    "ಟೊಮೇಟೊ": "tomato",
    "ಟೊಮ್ಯಾಟೊ": "tomato",
    "ಅರಿಶಿನ": "turmeric",
    "ಕಲ್ಲಂಗಡಿ": "watermelon"
}

    crop_names = {crop: crop for crop in CROP_BUDGETS}
    crop_names.update(crop_aliases)

    selected_crop = None

# First, check the current question for a crop.
    for name in sorted(crop_names, key=len, reverse=True):
        if any("\u0c80" <= ch <= "\u0cff" for ch in name):
            matched = name in question
        else:
            matched = re.search(
            r"\b" + re.escape(name) + r"\b",
            question
        )

        if matched:
            selected_crop = crop_names[name]
            break

# If no crop is mentioned, check conversation history.
    # If no crop is mentioned, check the most recent history first.
    if selected_crop is None:
        for item in reversed(history or []):
            if not isinstance(item, dict):
                continue

            content = item.get("content", "")

            if not isinstance(content, str):
                continue

            content = content.lower()

            for name in sorted(crop_names, key=len, reverse=True):
                if any("\u0c80" <= ch <= "\u0cff" for ch in name):
                    matched = name in content
                else:
                    matched = re.search(
                    r"\b" + re.escape(name) + r"\b",
                    content
                )

                if matched:
                    selected_crop = crop_names[name]
                    break
            if selected_crop is not None:
                break
    if selected_crop is None:
              return (
            "I currently have approximate cultivation budget "
            "estimates for 38 crops, including paddy, maize, "
            "ragi, groundnut, banana, coconut and others. "
            "Mulberry estimates are not available yet because "
            "its revenue depends on the cultivation system. "
            "Please specify a supported crop."
        )

    area_match = re.search(
    r"(\d+(?:\.\d+)?)\s*(?:acres?|ac|ಎಕರೆ|ಎಕರೆಗೆ)",
    question
)

    acres = float(area_match.group(1)) if area_match else 1.0

    if acres <= 0 or acres > 1000:
        return "Please provide a valid land area in acres."

    budget_match = re.search(
        r"(?:budget|have|available)\s*"
        r"(?:of|is|:|only)?\s*"
        r"(?:rs\.?|₹)?\s*([\d,]+)",
        question
    )

    data = CROP_BUDGETS[selected_crop]

    min_cost = data["cost"][0] * acres
    max_cost = data["cost"][1] * acres

    min_revenue = data["revenue"][0] * acres
    max_revenue = data["revenue"][1] * acres

    min_profit = data["profit"][0] * acres
    max_profit = data["profit"][1] * acres
    kannada_crop_names = {
    "arecanut": "ಅಡಿಕೆ",
    "bajra": "ಸಜ್ಜೆ",
    "banana": "ಬಾಳೆಹಣ್ಣು",
    "black gram": "ಉದ್ದು",
    "black pepper": "ಕರಿಮೆಣಸು",
    "cardamom": "ಏಲಕ್ಕಿ",
    "cashew": "ಗೋಡಂಬಿ",
    "chickpea": "ಕಡಲೆ",
    "chilli": "ಮೆಣಸಿನಕಾಯಿ",
    "coconut": "ತೆಂಗಿನಕಾಯಿ",
    "coffee": "ಕಾಫಿ",
    "cotton": "ಹತ್ತಿ",
    "ginger": "ಶುಂಠಿ",
    "grapes": "ದ್ರಾಕ್ಷಿ",
    "green gram": "ಹೆಸರುಕಾಳು",
    "groundnut": "ಶೇಂಗಾ",
    "guava": "ಸೀಬೆಹಣ್ಣು",
    "horse gram": "ಹುರುಳಿ",
    "jowar": "ಜೋಳ",
    "kidney bean": "ರಾಜ್ಮಾ",
    "maize": "ಮೆಕ್ಕೆಜೋಳ",
    "mango": "ಮಾವು",
    "moth bean": "ಮಟ್ಕಿ",
    "muskmelon": "ಖರ್ಬೂಜ",
    "onion": "ಈರುಳ್ಳಿ",
    "paddy": "ಭತ್ತ",
    "papaya": "ಪಪ್ಪಾಯಿ",
    "pigeon pea": "ತೊಗರಿ",
    "pomegranate": "ದಾಳಿಂಬೆ",
    "ragi": "ರಾಗಿ",
    "sapota": "ಸಪೋಟ",
    "sesame": "ಎಳ್ಳು",
    "sugarcane": "ಕಬ್ಬು",
    "sunflower": "ಸೂರ್ಯಕಾಂತಿ",
    "tobacco": "ತಂಬಾಕು",
    "tomato": "ಟೊಮೇಟೊ",
    "turmeric": "ಅರಿಶಿನ",
    "watermelon": "ಕಲ್ಲಂಗಡಿ"
}

    crop_display = kannada_crop_names.get(selected_crop, selected_crop)

    if is_kannada(message):
        answer = (
        f"{crop_display} ಬೆಳೆಗೆ {acres:g} ಎಕರೆಗೆ ಅಂದಾಜು:\n\n"
        f"ಅಂದಾಜು ಕೃಷಿ ವೆಚ್ಚ: "
        f"{format_rupees(min_cost)} – {format_rupees(max_cost)}\n\n"
        f"ನಿರೀಕ್ಷಿತ ಇಳುವರಿ: "
        f"{data['yield_kg'][0] * acres:,.0f} – "
        f"{data['yield_kg'][1] * acres:,.0f} "
        f"{data.get('yield_unit', 'kg')}\n\n"
        f"ಅಂದಾಜು ಒಟ್ಟು ಆದಾಯ: "
        f"{format_rupees(min_revenue)} – {format_rupees(max_revenue)}\n\n"
        f"ಅಂದಾಜು ನಿವ್ವಳ ಲಾಭ/ನಷ್ಟ: "
        f"{format_rupees(min_profit)} – {format_rupees(max_profit)}"
    )
    else:
        answer = (
        f"Approximate budget estimate for {selected_crop} "
        f"cultivation on {acres:g} acre(s):\n\n"
        f"Estimated cultivation cost: "
        f"{format_rupees(min_cost)} – {format_rupees(max_cost)}\n\n"
        f"Expected yield: "
        f"{data['yield_kg'][0] * acres:,.0f} – "
        f"{data['yield_kg'][1] * acres:,.0f} "
        f"{data.get('yield_unit', 'kg')}\n\n"
        f"Estimated gross revenue: "
        f"{format_rupees(min_revenue)} – {format_rupees(max_revenue)}\n\n"
        f"Estimated net profit/loss: "
        f"{format_rupees(min_profit)} – {format_rupees(max_profit)}"
    )
    if budget_match:
        available_budget = float(
            budget_match.group(1).replace(",", "")
        )

        answer += "\n\nBudget comparison:\n"

        if available_budget >= max_cost:
            answer += (
                "Your available budget covers the estimated "
                "cultivation cost range."
            )
        elif available_budget >= min_cost:
            answer += (
                "Your budget covers the lower cost estimate, "
                "but may not cover the higher estimate."
            )
        else:
            answer += (
                "Your budget is below the estimated minimum "
                "cultivation cost."
            )

    if is_kannada(message):
            answer += (
        "\n\nಸೂಚನೆ: ಇವು ಉಲ್ಲೇಖಿತ ದಾಖಲೆಯ ಆಧಾರದ ಮೇಲಿನ "
        "ಅಂದಾಜು ಲೆಕ್ಕಾಚಾರಗಳಾಗಿವೆ. ನಿಜವಾದ ವೆಚ್ಚ, ಇಳುವರಿ, "
        "ಮಾರುಕಟ್ಟೆ ಬೆಲೆ ಮತ್ತು ಲಾಭವು ಸ್ಥಳ, ಋತು ಹಾಗೂ "
        "ಕೃಷಿ ಪರಿಸ್ಥಿತಿಗಳಿಗೆ ಅನುಗುಣವಾಗಿ ಬದಲಾಗಬಹುದು. "
        "ಸ್ಥಳೀಯ ದರಗಳನ್ನು ಪರಿಶೀಲಿಸಿ."
    )
    else:
            answer += (
        "\n\nNote: These are indicative per-acre planning "
        "estimates from the reference document. Actual costs, "
        "yield, market prices and profit vary by location, "
        "season and farming conditions. Verify current local rates."
    )

    return answer
