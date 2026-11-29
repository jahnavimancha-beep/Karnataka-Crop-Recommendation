/* =========================================================
   GREEN GUIDE - CROP DETAILS DATABASE
   39 crops | English + Kannada
   Used by manual.html
   ========================================================= */

var cropDetails = {};

const cropData = [
    // name, Kannada name, water (EN), water (KN),
    // duration (EN), duration (KN), soil (EN), soil (KN),
    // season (EN), season (KN), crop type

    ["Arecanut","ಅಡಿಕೆ","High; regular irrigation is important during dry periods.","ಹೆಚ್ಚು; ಒಣ ಅವಧಿಯಲ್ಲಿ ನಿಯಮಿತ ನೀರಾವರಿ ಅಗತ್ಯ.","5–7 years to first bearing; perennial crop.","ಮೊದಲ ಫಸಲಿಗೆ ಸಾಮಾನ್ಯವಾಗಿ 5–7 ವರ್ಷ; ಬಹುವಾರ್ಷಿಕ ಬೆಳೆ.","Deep, well-drained loamy soil.","ಆಳವಾದ, ನೀರು ಬಸಿದು ಹೋಗುವ ಗೋಡು ಮಣ್ಣು.","Year-round planting with suitable rainfall and irrigation.","ಸೂಕ್ತ ಮಳೆ ಮತ್ತು ನೀರಾವರಿ ಇದ್ದಾಗ ವರ್ಷಪೂರ್ತಿ ನಾಟಿ.","plantation"],

    ["Bajra","ಸಜ್ಜೆ","Low to moderate; drought tolerant.","ಕಡಿಮೆದಿಂದ ಮಧ್ಯಮ; ಬರ ಸಹಿಷ್ಣು.","75–100 days.","75–100 ದಿನಗಳು.","Sandy loam to loamy soil.","ಮರಳು ಮಿಶ್ರಿತ ಗೋಡು ಮಣ್ಣು.","Kharif; also grown in suitable summer conditions.","ಮುಂಗಾರು; ಸೂಕ್ತ ಬೇಸಿಗೆಯಲ್ಲಿಯೂ ಬೆಳೆಯಬಹುದು.","cereal"],

    ["Banana","ಬಾಳೆ","High; maintain consistent soil moisture.","ಹೆಚ್ಚು; ಮಣ್ಣಿನಲ್ಲಿ ನಿರಂತರ ತೇವಾಂಶ ಇರಲಿ.","11–15 months depending on variety.","ತಳಿಯ ಆಧಾರದ ಮೇಲೆ 11–15 ತಿಂಗಳು.","Deep, fertile, well-drained loamy soil.","ಆಳವಾದ, ಫಲವತ್ತಾದ, ನೀರು ಬಸಿದು ಹೋಗುವ ಗೋಡು ಮಣ್ಣು.","Year-round with irrigation; avoid extreme weather.","ನೀರಾವರಿ ಇದ್ದರೆ ವರ್ಷಪೂರ್ತಿ; ತೀವ್ರ ಹವಾಮಾನ ತಪ್ಪಿಸಿ.","fruit"],

    ["Blackgram","ಉದ್ದು","Low to moderate; avoid waterlogging.","ಕಡಿಮೆದಿಂದ ಮಧ್ಯಮ; ನೀರು ನಿಲ್ಲದಂತೆ ನೋಡಿಕೊಳ್ಳಿ.","70–90 days.","70–90 ದಿನಗಳು.","Well-drained loamy or clay loam soil.","ನೀರು ಬಸಿದು ಹೋಗುವ ಗೋಡು ಅಥವಾ ಜೇಡಿಮಿಶ್ರಿತ ಮಣ್ಣು.","Kharif, rabi and summer depending on region.","ಪ್ರದೇಶಕ್ಕೆ ಅನುಗುಣವಾಗಿ ಮುಂಗಾರು, ಹಿಂಗಾರು ಮತ್ತು ಬೇಸಿಗೆ.","pulse"],

    ["Cardamom","ಏಲಕ್ಕಿ","High; needs humid conditions and moisture.","ಹೆಚ್ಚು; ತೇವಾಂಶಯುಕ್ತ ವಾತಾವರಣ ಅಗತ್ಯ.","2–3 years to first harvest; perennial.","ಮೊದಲ ಕೊಯ್ಲಿಗೆ 2–3 ವರ್ಷ; ಬಹುವಾರ್ಷಿಕ ಬೆಳೆ.","Rich, acidic, well-drained forest loam.","ಫಲವತ್ತಾದ, ಸ್ವಲ್ಪ ಆಮ್ಲೀಯ, ನೀರು ಬಸಿದು ಹೋಗುವ ಮಣ್ಣು.","Plant during monsoon with shade.","ಮಳೆಗಾಲದಲ್ಲಿ ನೆರಳಿನ ವ್ಯವಸ್ಥೆಯೊಂದಿಗೆ ನಾಟಿ.","spice"],

    ["Cashew","ಗೋಡಂಬಿ","Low to moderate after establishment.","ಸ್ಥಾಪನೆಯಾದ ನಂತರ ಕಡಿಮೆದಿಂದ ಮಧ್ಯಮ.","3–4 years to first bearing.","ಮೊದಲ ಫಸಲಿಗೆ 3–4 ವರ್ಷ.","Well-drained sandy loam or laterite soil.","ನೀರು ಬಸಿದು ಹೋಗುವ ಮರಳು ಮಿಶ್ರಿತ ಅಥವಾ ಜಂಬಿಟ್ಟಿಗೆ ಮಣ್ಣು.","Beginning of monsoon is suitable for planting.","ಮುಂಗಾರು ಆರಂಭದಲ್ಲಿ ನಾಟಿ ಸೂಕ್ತ.","plantation"],

    ["Chickpea","ಕಡಲೆ","Low; excess water is harmful.","ಕಡಿಮೆ; ಹೆಚ್ಚು ನೀರು ಹಾನಿಕಾರಕ.","90–120 days.","90–120 ದಿನಗಳು.","Well-drained loamy to clay loam soil.","ನೀರು ಬಸಿದು ಹೋಗುವ ಗೋಡು ಅಥವಾ ಜೇಡಿಮಿಶ್ರಿತ ಮಣ್ಣು.","Rabi season.","ಹಿಂಗಾರು ಕಾಲ.","pulse"],

    ["Chilli","ಮೆಣಸಿನಕಾಯಿ","Moderate; avoid both drought and waterlogging.","ಮಧ್ಯಮ; ಬರ ಮತ್ತು ನೀರು ನಿಲ್ಲುವುದನ್ನು ತಪ್ಪಿಸಿ.","150–210 days depending on variety.","ತಳಿಯ ಆಧಾರದ ಮೇಲೆ 150–210 ದಿನಗಳು.","Well-drained fertile loamy soil.","ನೀರು ಬಸಿದು ಹೋಗುವ ಫಲವತ್ತಾದ ಗೋಡು ಮಣ್ಣು.","Kharif and rabi depending on region.","ಪ್ರದೇಶಕ್ಕೆ ಅನುಗುಣವಾಗಿ ಮುಂಗಾರು ಮತ್ತು ಹಿಂಗಾರು.","spice"],

    ["Coconut","ತೆಂಗು","High; irrigation is useful during dry months.","ಹೆಚ್ಚು; ಒಣ ತಿಂಗಳುಗಳಲ್ಲಿ ನೀರಾವರಿ ಉಪಯುಕ್ತ.","6–10 years to regular bearing depending on variety.","ತಳಿಯ ಆಧಾರದ ಮೇಲೆ 6–10 ವರ್ಷಗಳಲ್ಲಿ ನಿಯಮಿತ ಫಸಲು.","Deep, well-drained sandy loam or laterite soil.","ಆಳವಾದ, ನೀರು ಬಸಿದು ಹೋಗುವ ಮರಳು ಮಿಶ್ರಿತ ಅಥವಾ ಜಂಬಿಟ್ಟಿಗೆ ಮಣ್ಣು.","Monsoon planting is generally preferred.","ಸಾಮಾನ್ಯವಾಗಿ ಮಳೆಗಾಲದ ನಾಟಿ ಸೂಕ್ತ.","plantation"],

    ["Coffee","ಕಾಫಿ","Moderate; needs well-distributed rainfall and moisture.","ಮಧ್ಯಮ; ಸಮರ್ಪಕವಾಗಿ ಹಂಚಿಕೆಯಾದ ಮಳೆ ಮತ್ತು ತೇವಾಂಶ ಅಗತ್ಯ.","3–4 years to first bearing; perennial.","ಮೊದಲ ಫಸಲಿಗೆ 3–4 ವರ್ಷ; ಬಹುವಾರ್ಷಿಕ ಬೆಳೆ.","Rich, well-drained, slightly acidic soil.","ಫಲವತ್ತಾದ, ನೀರು ಬಸಿದು ಹೋಗುವ ಸ್ವಲ್ಪ ಆಮ್ಲೀಯ ಮಣ್ಣು.","Monsoon planting under suitable shade.","ಸೂಕ್ತ ನೆರಳಿನಲ್ಲಿ ಮಳೆಗಾಲದ ನಾಟಿ.","plantation"],

    ["Cotton","ಹತ್ತಿ","Moderate; sensitive to waterlogging.","ಮಧ್ಯಮ; ನೀರು ನಿಲ್ಲುವುದಕ್ಕೆ ಸೂಕ್ಷ್ಮ.","150–180 days.","150–180 ದಿನಗಳು.","Deep black soil or well-drained loamy soil.","ಆಳವಾದ ಕಪ್ಪು ಮಣ್ಣು ಅಥವಾ ನೀರು ಬಸಿದು ಹೋಗುವ ಗೋಡು ಮಣ್ಣು.","Kharif season.","ಮುಂಗಾರು ಕಾಲ.","cash"],

    ["Ginger","ಶುಂಠಿ","High; soil should remain moist but not waterlogged.","ಹೆಚ್ಚು; ಮಣ್ಣು ತೇವವಾಗಿರಲಿ, ನೀರು ನಿಲ್ಲಬಾರದು.","8–9 months.","8–9 ತಿಂಗಳುಗಳು.","Loose, rich, well-drained loamy soil.","ಸಡಿಲವಾದ, ಫಲವತ್ತಾದ, ನೀರು ಬಸಿದು ಹೋಗುವ ಗೋಡು ಮಣ್ಣು.","Pre-monsoon or early monsoon planting.","ಮುಂಗಾರು ಪೂರ್ವ ಅಥವಾ ಮುಂಗಾರು ಆರಂಭದ ನಾಟಿ.","spice"],

    ["Grapes","ದ್ರಾಕ್ಷಿ","Moderate; irrigation must be carefully managed.","ಮಧ್ಯಮ; ನೀರಾವರಿಯನ್ನು ಎಚ್ಚರಿಕೆಯಿಂದ ನಿರ್ವಹಿಸಬೇಕು.","150–180 days per crop cycle; perennial vine.","ಪ್ರತಿ ಬೆಳೆ ಚಕ್ರಕ್ಕೆ 150–180 ದಿನಗಳು; ಬಹುವಾರ್ಷಿಕ ಬಳ್ಳಿ.","Well-drained sandy loam to medium black soil.","ನೀರು ಬಸಿದು ಹೋಗುವ ಮರಳು ಮಿಶ್ರಿತ ಗೋಡು ಅಥವಾ ಮಧ್ಯಮ ಕಪ್ಪು ಮಣ್ಣು.","Varies by region and pruning schedule.","ಪ್ರದೇಶ ಮತ್ತು ಕತ್ತರಿಸುವ ವೇಳಾಪಟ್ಟಿಗೆ ಅನುಗುಣವಾಗಿ ಬದಲಾಗುತ್ತದೆ.","fruit"],

    ["Groundnut","ಕಡಲೆಕಾಯಿ","Moderate; avoid excess water during maturity.","ಮಧ್ಯಮ; ಪಕ್ವವಾಗುವ ಸಮಯದಲ್ಲಿ ಹೆಚ್ಚು ನೀರು ತಪ್ಪಿಸಿ.","100–120 days.","100–120 ದಿನಗಳು.","Loose, well-drained sandy loam soil.","ಸಡಿಲವಾದ, ನೀರು ಬಸಿದು ಹೋಗುವ ಮರಳು ಮಿಶ್ರಿತ ಗೋಡು ಮಣ್ಣು.","Kharif and rabi/summer where irrigation is available.","ನೀರಾವರಿ ಇದ್ದಲ್ಲಿ ಮುಂಗಾರು ಮತ್ತು ಹಿಂಗಾರು/ಬೇಸಿಗೆ.","oilseed"],

    ["Guava","ಪೇರಲೆ","Low to moderate; irrigation helps during dry periods.","ಕಡಿಮೆದಿಂದ ಮಧ್ಯಮ; ಒಣ ಅವಧಿಯಲ್ಲಿ ನೀರಾವರಿ ಸಹಾಯಕ.","2–3 years to bearing; perennial tree.","ಫಸಲಿಗೆ 2–3 ವರ್ಷ; ಬಹುವಾರ್ಷಿಕ ಮರ.","Well-drained loamy soil.","ನೀರು ಬಸಿದು ಹೋಗುವ ಗೋಡು ಮಣ್ಣು.","Year-round planting with irrigation; monsoon is suitable.","ನೀರಾವರಿ ಇದ್ದರೆ ವರ್ಷಪೂರ್ತಿ; ಮಳೆಗಾಲ ಸೂಕ್ತ.","fruit"],

    ["Horsegram","ಹುರುಳಿ","Low; drought tolerant.","ಕಡಿಮೆ; ಬರ ಸಹಿಷ್ಣು.","100–120 days.","100–120 ದಿನಗಳು.","Well-drained red or sandy loam soil.","ನೀರು ಬಸಿದು ಹೋಗುವ ಕೆಂಪು ಅಥವಾ ಮರಳು ಮಿಶ್ರಿತ ಗೋಡು ಮಣ್ಣು.","Kharif and rabi depending on rainfall.","ಮಳೆಯ ಆಧಾರದ ಮೇಲೆ ಮುಂಗಾರು ಮತ್ತು ಹಿಂಗಾರು.","pulse"],

    ["Jowar","ಜೋಳ","Low to moderate; drought tolerant.","ಕಡಿಮೆದಿಂದ ಮಧ್ಯಮ; ಬರ ಸಹಿಷ್ಣು.","100–120 days.","100–120 ದಿನಗಳು.","Medium to deep black soil and well-drained loam.","ಮಧ್ಯಮದಿಂದ ಆಳವಾದ ಕಪ್ಪು ಮಣ್ಣು ಮತ್ತು ನೀರು ಬಸಿದು ಹೋಗುವ ಗೋಡು ಮಣ್ಣು.","Kharif and rabi seasons.","ಮುಂಗಾರು ಮತ್ತು ಹಿಂಗಾರು ಕಾಲ.","cereal"],

    ["Kidney beans","ರಾಜ್ಮಾ","Moderate; avoid waterlogging.","ಮಧ್ಯಮ; ನೀರು ನಿಲ್ಲದಂತೆ ನೋಡಿಕೊಳ್ಳಿ.","90–120 days.","90–120 ದಿನಗಳು.","Well-drained fertile loamy soil.","ನೀರು ಬಸಿದು ಹೋಗುವ ಫಲವತ್ತಾದ ಗೋಡು ಮಣ್ಣು.","Cool season; suitable local planting window is important.","ತಂಪಾದ ಕಾಲ; ಸ್ಥಳೀಯ ನಾಟಿ ಸಮಯ ಮುಖ್ಯ.","pulse"],

    ["Maize","ಮೆಕ್ಕೆಜೋಳ","Moderate; critical during flowering and grain filling.","ಮಧ್ಯಮ; ಹೂ ಬಿಡುವ ಮತ್ತು ಕಾಳು ತುಂಬುವ ಸಮಯದಲ್ಲಿ ಮುಖ್ಯ.","90–120 days.","90–120 ದಿನಗಳು.","Well-drained fertile loamy soil.","ನೀರು ಬಸಿದು ಹೋಗುವ ಫಲವತ್ತಾದ ಗೋಡು ಮಣ್ಣು.","Kharif, rabi and summer with suitable irrigation.","ಸೂಕ್ತ ನೀರಾವರಿಯೊಂದಿಗೆ ಮುಂಗಾರು, ಹಿಂಗಾರು ಮತ್ತು ಬೇಸಿಗೆ.","cereal"],

    ["Mango","ಮಾವು","Moderate; young plants need regular watering.","ಮಧ್ಯಮ; ಎಳೆಯ ಗಿಡಗಳಿಗೆ ನಿಯಮಿತ ನೀರು ಅಗತ್ಯ.","3–5 years to first bearing; perennial tree.","ಮೊದಲ ಫಸಲಿಗೆ 3–5 ವರ್ಷ; ಬಹುವಾರ್ಷಿಕ ಮರ.","Deep, well-drained loamy soil.","ಆಳವಾದ, ನೀರು ಬಸಿದು ಹೋಗುವ ಗೋಡು ಮಣ್ಣು.","Monsoon planting is generally preferred.","ಸಾಮಾನ್ಯವಾಗಿ ಮಳೆಗಾಲದ ನಾಟಿ ಸೂಕ್ತ.","fruit"],

    ["Moth beans","ಮಟ್ಕಿ","Low; highly drought tolerant.","ಕಡಿಮೆ; ಹೆಚ್ಚು ಬರ ಸಹಿಷ್ಣು.","75–90 days.","75–90 ದಿನಗಳು.","Sandy and sandy loam soil.","ಮರಳು ಮತ್ತು ಮರಳು ಮಿಶ್ರಿತ ಗೋಡು ಮಣ್ಣು.","Kharif season.","ಮುಂಗಾರು ಕಾಲ.","pulse"],

    ["Mulberry","ಹಿಪ್ಪುನೇರಳೆ","Moderate; regular moisture supports leaf growth.","ಮಧ್ಯಮ; ನಿಯಮಿತ ತೇವಾಂಶ ಎಲೆ ಬೆಳವಣಿಗೆಗೆ ಸಹಕಾರಿ.","First leaf harvest in about 6–8 months; perennial.","ಸುಮಾರು 6–8 ತಿಂಗಳಲ್ಲಿ ಮೊದಲ ಎಲೆ ಕೊಯ್ಲು; ಬಹುವಾರ್ಷಿಕ ಬೆಳೆ.","Well-drained fertile loamy soil.","ನೀರು ಬಸಿದು ಹೋಗುವ ಫಲವತ್ತಾದ ಗೋಡು ಮಣ್ಣು.","Planting during monsoon or with irrigation.","ಮಳೆಗಾಲದಲ್ಲಿ ಅಥವಾ ನೀರಾವರಿಯೊಂದಿಗೆ ನಾಟಿ.","plantation"],

    ["Muskmelon","ಕರ್ಬೂಜ","Moderate; reduce excess irrigation near maturity.","ಮಧ್ಯಮ; ಪಕ್ವವಾಗುವಾಗ ಹೆಚ್ಚು ನೀರಾವರಿ ತಪ್ಪಿಸಿ.","80–100 days.","80–100 ದಿನಗಳು.","Sandy loam, well-drained soil.","ನೀರು ಬಸಿದು ಹೋಗುವ ಮರಳು ಮಿಶ್ರಿತ ಗೋಡು ಮಣ್ಣು.","Rabi and summer depending on irrigation.","ನೀರಾವರಿಯ ಆಧಾರದ ಮೇಲೆ ಹಿಂಗಾರು ಮತ್ತು ಬೇಸಿಗೆ.","fruit"],

    ["Onion","ಈರುಳ್ಳಿ","Moderate; avoid waterlogging near maturity.","ಮಧ್ಯಮ; ಪಕ್ವವಾಗುವಾಗ ನೀರು ನಿಲ್ಲದಂತೆ ನೋಡಿಕೊಳ್ಳಿ.","100–150 days depending on variety.","ತಳಿಯ ಆಧಾರದ ಮೇಲೆ 100–150 ದಿನಗಳು.","Loose, fertile, well-drained soil.","ಸಡಿಲವಾದ, ಫಲವತ್ತಾದ, ನೀರು ಬಸಿದು ಹೋಗುವ ಮಣ್ಣು.","Kharif, late kharif and rabi depending on region.","ಪ್ರದೇಶಕ್ಕೆ ಅನುಗುಣವಾಗಿ ಮುಂಗಾರು, ತಡ ಮುಂಗಾರು ಮತ್ತು ಹಿಂಗಾರು.","vegetable"],

    ["Papaya","ಪಪ್ಪಾಯಿ","Moderate to high; avoid waterlogging.","ಮಧ್ಯಮದಿಂದ ಹೆಚ್ಚು; ನೀರು ನಿಲ್ಲುವುದನ್ನು ತಪ್ಪಿಸಿ.","8–12 months to first harvest.","ಮೊದಲ ಕೊಯ್ಲಿಗೆ 8–12 ತಿಂಗಳುಗಳು.","Well-drained fertile sandy loam soil.","ನೀರು ಬಸಿದು ಹೋಗುವ ಫಲವತ್ತಾದ ಮರಳು ಮಿಶ್ರಿತ ಗೋಡು ಮಣ್ಣು.","Year-round with irrigation and suitable weather.","ನೀರಾವರಿ ಮತ್ತು ಸೂಕ್ತ ಹವಾಮಾನ ಇದ್ದರೆ ವರ್ಷಪೂರ್ತಿ.","fruit"],

    ["Pepper","ಕಾಳುಮೆಣಸು","Moderate to high; needs moisture and good drainage.","ಮಧ್ಯಮದಿಂದ ಹೆಚ್ಚು; ತೇವಾಂಶ ಮತ್ತು ಉತ್ತಮ ನೀರು ಬಸಿಯುವಿಕೆ ಅಗತ್ಯ.","2–3 years to first bearing; perennial vine.","ಮೊದಲ ಫಸಲಿಗೆ 2–3 ವರ್ಷ; ಬಹುವಾರ್ಷಿಕ ಬಳ್ಳಿ.","Rich, well-drained, humus-rich soil.","ಫಲವತ್ತಾದ, ಹ್ಯೂಮಸ್ ಸಮೃದ್ಧ, ನೀರು ಬಸಿದು ಹೋಗುವ ಮಣ್ಣು.","Monsoon planting with suitable support trees.","ಸೂಕ್ತ ಆಧಾರ ಮರಗಳೊಂದಿಗೆ ಮಳೆಗಾಲದ ನಾಟಿ.","spice"],

    ["Pigeon pea","ತೊಗರಿ","Low to moderate; sensitive to waterlogging.","ಕಡಿಮೆದಿಂದ ಮಧ್ಯಮ; ನೀರು ನಿಲ್ಲುವುದಕ್ಕೆ ಸೂಕ್ಷ್ಮ.","150–180 days; some varieties take longer.","150–180 ದಿನಗಳು; ಕೆಲವು ತಳಿಗಳಿಗೆ ಹೆಚ್ಚು ಸಮಯ ಬೇಕು.","Well-drained medium to deep soil.","ನೀರು ಬಸಿದು ಹೋಗುವ ಮಧ್ಯಮದಿಂದ ಆಳವಾದ ಮಣ್ಣು.","Kharif season.","ಮುಂಗಾರು ಕಾಲ.","pulse"],

    ["Pomegranate","ದಾಳಿಂಬೆ","Low to moderate; regulated irrigation is useful.","ಕಡಿಮೆದಿಂದ ಮಧ್ಯಮ; ನಿಯಂತ್ರಿತ ನೀರಾವರಿ ಉಪಯುಕ್ತ.","2–3 years to first bearing; perennial shrub.","ಮೊದಲ ಫಸಲಿಗೆ 2–3 ವರ್ಷ; ಬಹುವಾರ್ಷಿಕ ಪೊದೆ.","Well-drained loamy or light soil.","ನೀರು ಬಸಿದು ಹೋಗುವ ಗೋಡು ಅಥವಾ ಹಗುರವಾದ ಮಣ್ಣು.","Planting during suitable local season with irrigation.","ನೀರಾವರಿಯೊಂದಿಗೆ ಸ್ಥಳೀಯ ಸೂಕ್ತ ಕಾಲದಲ್ಲಿ ನಾಟಿ.","fruit"],

    ["Ragi","ರಾಗಿ","Low to moderate; drought tolerant once established.","ಕಡಿಮೆದಿಂದ ಮಧ್ಯಮ; ಬೆಳೆದ ನಂತರ ಬರ ಸಹಿಷ್ಣು.","100–120 days.","100–120 ದಿನಗಳು.","Red loamy and well-drained soils.","ಕೆಂಪು ಗೋಡು ಮತ್ತು ನೀರು ಬಸಿದು ಹೋಗುವ ಮಣ್ಣು.","Kharif; rabi in suitable areas.","ಮುಂಗಾರು; ಸೂಕ್ತ ಪ್ರದೇಶಗಳಲ್ಲಿ ಹಿಂಗಾರು.","cereal"],

    ["Rice","ಭತ್ತ","High; water management is essential.","ಹೆಚ್ಚು; ನೀರಿನ ನಿರ್ವಹಣೆ ಬಹಳ ಮುಖ್ಯ.","110–150 days depending on variety.","ತಳಿಯ ಆಧಾರದ ಮೇಲೆ 110–150 ದಿನಗಳು.","Clayey or clay loam soil with good water retention.","ನೀರನ್ನು ಹಿಡಿದಿಡುವ ಜೇಡಿಮಣ್ಣು ಅಥವಾ ಜೇಡಿಮಿಶ್ರಿತ ಗೋಡು ಮಣ್ಣು.","Mainly kharif; other seasons where irrigation is available.","ಮುಖ್ಯವಾಗಿ ಮುಂಗಾರು; ನೀರಾವರಿ ಇದ್ದಲ್ಲಿ ಇತರ ಕಾಲಗಳಲ್ಲಿಯೂ.","cereal"],

    ["Sapota","ಸಪೋಟ","Moderate; young plants need regular watering.","ಮಧ್ಯಮ; ಎಳೆಯ ಗಿಡಗಳಿಗೆ ನಿಯಮಿತ ನೀರು ಅಗತ್ಯ.","3–5 years to bearing; perennial tree.","ಫಸಲಿಗೆ 3–5 ವರ್ಷ; ಬಹುವಾರ್ಷಿಕ ಮರ.","Deep, well-drained sandy loam soil.","ಆಳವಾದ, ನೀರು ಬಸಿದು ಹೋಗುವ ಮರಳು ಮಿಶ್ರಿತ ಗೋಡು ಮಣ್ಣು.","Monsoon planting is suitable.","ಮಳೆಗಾಲದ ನಾಟಿ ಸೂಕ್ತ.","fruit"],

    ["Sesame","ಎಳ್ಳು","Low; excess moisture is harmful.","ಕಡಿಮೆ; ಅಧಿಕ ತೇವಾಂಶ ಹಾನಿಕಾರಕ.","80–100 days.","80–100 ದಿನಗಳು.","Well-drained sandy loam soil.","ನೀರು ಬಸಿದು ಹೋಗುವ ಮರಳು ಮಿಶ್ರಿತ ಗೋಡು ಮಣ್ಣು.","Kharif and summer depending on rainfall.","ಮಳೆಯ ಆಧಾರದ ಮೇಲೆ ಮುಂಗಾರು ಮತ್ತು ಬೇಸಿಗೆ.","oilseed"],

    ["Sugarcane","ಕಬ್ಬು","High; requires substantial water over a long period.","ಹೆಚ್ಚು; ದೀರ್ಘ ಅವಧಿಯಲ್ಲಿ ಸಾಕಷ್ಟು ನೀರು ಅಗತ್ಯ.","10–18 months depending on variety and region.","ತಳಿ ಮತ್ತು ಪ್ರದೇಶದ ಆಧಾರದ ಮೇಲೆ 10–18 ತಿಂಗಳುಗಳು.","Deep, fertile, well-drained loamy soil.","ಆಳವಾದ, ಫಲವತ್ತಾದ, ನೀರು ಬಸಿದು ಹೋಗುವ ಗೋಡು ಮಣ್ಣು.","Planting seasons vary by region and irrigation.","ಪ್ರದೇಶ ಮತ್ತು ನೀರಾವರಿಗೆ ಅನುಗುಣವಾಗಿ ನಾಟಿ ಕಾಲ ಬದಲಾಗುತ್ತದೆ.","cash"],

    ["Sunflower","ಸೂರ್ಯಕಾಂತಿ","Low to moderate; flowering and seed filling are critical.","ಕಡಿಮೆದಿಂದ ಮಧ್ಯಮ; ಹೂ ಬಿಡುವ ಮತ್ತು ಬೀಜ ತುಂಬುವ ಹಂತ ಮುಖ್ಯ.","85–110 days.","85–110 ದಿನಗಳು.","Well-drained loamy to black soil.","ನೀರು ಬಸಿದು ಹೋಗುವ ಗೋಡು ಅಥವಾ ಕಪ್ಪು ಮಣ್ಣು.","Kharif, rabi and summer depending on region.","ಪ್ರದೇಶಕ್ಕೆ ಅನುಗುಣವಾಗಿ ಮುಂಗಾರು, ಹಿಂಗಾರು ಮತ್ತು ಬೇಸಿಗೆ.","oilseed"],

    ["Tobacco","ತಂಬಾಕು","Moderate; water needs vary by tobacco type.","ಮಧ್ಯಮ; ತಂಬಾಕಿನ ಪ್ರಕಾರಕ್ಕೆ ಅನುಗುಣವಾಗಿ ನೀರಿನ ಅವಶ್ಯಕತೆ ಬದಲಾಗುತ್ತದೆ.","100–150 days depending on type.","ಪ್ರಕಾರದ ಆಧಾರದ ಮೇಲೆ 100–150 ದಿನಗಳು.","Well-drained fertile soil suitable for the tobacco type.","ತಂಬಾಕಿನ ಪ್ರಕಾರಕ್ಕೆ ಸೂಕ್ತವಾದ ಫಲವತ್ತಾದ, ನೀರು ಬಸಿದು ಹೋಗುವ ಮಣ್ಣು.","Season varies by type and local recommendation.","ಪ್ರಕಾರ ಮತ್ತು ಸ್ಥಳೀಯ ಶಿಫಾರಸಿನ ಆಧಾರದ ಮೇಲೆ ಕಾಲ ಬದಲಾಗುತ್ತದೆ.","cash"],

    ["Tomato","ಟೊಮೇಟೊ","Moderate; maintain even moisture.","ಮಧ್ಯಮ; ಸಮಾನ ತೇವಾಂಶ ಕಾಪಾಡಿ.","90–140 days depending on variety.","ತಳಿಯ ಆಧಾರದ ಮೇಲೆ 90–140 ದಿನಗಳು.","Well-drained fertile loamy soil.","ನೀರು ಬಸಿದು ಹೋಗುವ ಫಲವತ್ತಾದ ಗೋಡು ಮಣ್ಣು.","Kharif, rabi and summer with suitable conditions.","ಸೂಕ್ತ ಪರಿಸ್ಥಿತಿಯಲ್ಲಿ ಮುಂಗಾರು, ಹಿಂಗಾರು ಮತ್ತು ಬೇಸಿಗೆ.","vegetable"],

    ["Turmeric","ಅರಿಶಿನ","High; needs regular moisture but no stagnant water.","ಹೆಚ್ಚು; ನಿಯಮಿತ ತೇವಾಂಶ ಬೇಕು, ನೀರು ನಿಲ್ಲಬಾರದು.","7–9 months.","7–9 ತಿಂಗಳುಗಳು.","Loose, fertile, well-drained loamy soil.","ಸಡಿಲವಾದ, ಫಲವತ್ತಾದ, ನೀರು ಬಸಿದು ಹೋಗುವ ಗೋಡು ಮಣ್ಣು.","Pre-monsoon or early monsoon planting.","ಮುಂಗಾರು ಪೂರ್ವ ಅಥವಾ ಮುಂಗಾರು ಆರಂಭದ ನಾಟಿ.","spice"],

    ["Watermelon","ಕಲ್ಲಂಗಡಿ","Moderate; reduce irrigation near fruit maturity.","ಮಧ್ಯಮ; ಹಣ್ಣು ಪಕ್ವವಾಗುವಾಗ ನೀರಾವರಿ ಕಡಿಮೆ ಮಾಡಿ.","80–100 days.","80–100 ದಿನಗಳು.","Sandy loam, warm and well-drained soil.","ಬೆಚ್ಚಗಿನ, ನೀರು ಬಸಿದು ಹೋಗುವ ಮರಳು ಮಿಶ್ರಿತ ಗೋಡು ಮಣ್ಣು.","Rabi and summer depending on irrigation.","ನೀರಾವರಿಯ ಆಧಾರದ ಮೇಲೆ ಹಿಂಗಾರು ಮತ್ತು ಬೇಸಿಗೆ.","fruit"],

    ["Mungbean","ಹೆಸರುಕಾಳು","Low to moderate; avoid waterlogging.","ಕಡಿಮೆದಿಂದ ಮಧ್ಯಮ; ನೀರು ನಿಲ್ಲದಂತೆ ನೋಡಿಕೊಳ್ಳಿ.","60–75 days depending on variety.","ತಳಿಯ ಆಧಾರದ ಮೇಲೆ 60–75 ದಿನಗಳು.","Well-drained sandy loam to loamy soil.","ನೀರು ಬಸಿದು ಹೋಗುವ ಮರಳು ಮಿಶ್ರಿತ ಗೋಡು ಅಥವಾ ಗೋಡು ಮಣ್ಣು.","Kharif, summer and suitable irrigated seasons.","ಮುಂಗಾರು, ಬೇಸಿಗೆ ಮತ್ತು ಸೂಕ್ತ ನೀರಾವರಿ ಕಾಲ.","pulse"]
];

/* ---------------------------------------------------------
   COMMON INFORMATION TEMPLATES
   --------------------------------------------------------- */

const cropTypes = {
    cereal: {
        overview: [
            "A grain crop mainly grown for food. Good field preparation and timely weed control support healthy growth.",
            "ಆಹಾರಕ್ಕಾಗಿ ಬೆಳೆಯುವ ಧಾನ್ಯ ಬೆಳೆ. ಉತ್ತಮ ಭೂಮಿ ಸಿದ್ಧತೆ ಮತ್ತು ಸರಿಯಾದ ಸಮಯದ ಕಳೆ ನಿಯಂತ್ರಣವು ಆರೋಗ್ಯಕರ ಬೆಳವಣಿಗೆಗೆ ಸಹಕಾರಿ."
        ],
        planting: [
            "Use healthy, certified seeds. Follow the locally recommended spacing and sowing depth. Maintain proper drainage.",
            "ಆರೋಗ್ಯಕರ, ಪ್ರಮಾಣೀಕೃತ ಬೀಜಗಳನ್ನು ಬಳಸಿ. ಸ್ಥಳೀಯ ಶಿಫಾರಸಿನ ಅಂತರ ಮತ್ತು ಬಿತ್ತನೆ ಆಳವನ್ನು ಅನುಸರಿಸಿ. ಉತ್ತಮ ನೀರು ಬಸಿಯುವ ವ್ಯವಸ್ಥೆ ಇರಲಿ."
        ],
        fertilizer: [
            "Apply nutrients based on soil-test results and local agricultural recommendations. Avoid excessive nitrogen.",
            "ಮಣ್ಣಿನ ಪರೀಕ್ಷೆ ಮತ್ತು ಸ್ಥಳೀಯ ಕೃಷಿ ಶಿಫಾರಸಿನ ಆಧಾರದ ಮೇಲೆ ಪೋಷಕಾಂಶಗಳನ್ನು ನೀಡಿ. ಅತಿಯಾದ ಸಾರಜನಕ ಬಳಕೆಯನ್ನು ತಪ್ಪಿಸಿ."
        ],
        harvest: [
            "Harvest when grains reach maturity and show the characteristic colour and dryness for the crop.",
            "ಧಾನ್ಯಗಳು ಪಕ್ವವಾಗಿ ಬೆಳೆಗನುಗುಣವಾದ ಬಣ್ಣ ಮತ್ತು ಒಣತನ ತಲುಪಿದಾಗ ಕೊಯ್ಲು ಮಾಡಿ."
        ],
        pests: [
            "Monitor for stem borers, leaf-feeding insects, and fungal diseases. Use integrated pest management and seek local advice when needed.",
            "ಕಾಂಡ ಕೊರೆಯುವ ಕೀಟಗಳು, ಎಲೆ ತಿನ್ನುವ ಕೀಟಗಳು ಮತ್ತು ಶಿಲೀಂಧ್ರ ರೋಗಗಳನ್ನು ಗಮನಿಸಿ. ಸಮಗ್ರ ಕೀಟ ನಿರ್ವಹಣೆ ಅನುಸರಿಸಿ ಮತ್ತು ಅಗತ್ಯವಿದ್ದರೆ ಸ್ಥಳೀಯ ಸಲಹೆ ಪಡೆಯಿರಿ."
        ]
    },
    pulse: {
        overview: [
            "A pulse crop that contributes protein to food and can improve soil fertility through biological nitrogen fixation.",
            "ಆಹಾರಕ್ಕೆ ಪ್ರೋಟೀನ್ ಒದಗಿಸುವ ದ್ವಿದಳ ಧಾನ್ಯ ಬೆಳೆ. ಜೈವಿಕ ಸಾರಜನಕ ಸ್ಥಿರೀಕರಣದ ಮೂಲಕ ಮಣ್ಣಿನ ಫಲವತ್ತತೆಯನ್ನು ಸುಧಾರಿಸಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ."
        ],
        planting: [
            "Use healthy seeds and suitable seed treatment recommended by the local agriculture department. Avoid dense sowing and waterlogging.",
            "ಆರೋಗ್ಯಕರ ಬೀಜಗಳನ್ನು ಬಳಸಿ. ಸ್ಥಳೀಯ ಕೃಷಿ ಇಲಾಖೆಯ ಶಿಫಾರಸಿನಂತೆ ಬೀಜೋಪಚಾರ ಮಾಡಿ. ಅತಿಯಾಗಿ ದಟ್ಟವಾಗಿ ಬಿತ್ತುವುದನ್ನು ಮತ್ತು ನೀರು ನಿಲ್ಲುವುದನ್ನು ತಪ್ಪಿಸಿ."
        ],
        fertilizer: [
            "Use soil-test-based nutrients. Rhizobium inoculation may be useful where recommended. Do not apply excess nitrogen.",
            "ಮಣ್ಣಿನ ಪರೀಕ್ಷೆಯ ಆಧಾರದ ಮೇಲೆ ಪೋಷಕಾಂಶಗಳನ್ನು ನೀಡಿ. ಶಿಫಾರಸಿದ್ದಲ್ಲಿ ರೈಜೋಬಿಯಂ ಬೀಜೋಪಚಾರ ಉಪಯುಕ್ತ. ಅತಿಯಾದ ಸಾರಜನಕ ನೀಡಬೇಡಿ."
        ],
        harvest: [
            "Harvest when most pods mature and turn their characteristic dry colour. Dry properly before storage.",
            "ಹೆಚ್ಚಿನ ಕಾಯಿಗಳು ಪಕ್ವವಾಗಿ ಒಣ ಬಣ್ಣಕ್ಕೆ ತಿರುಗಿದಾಗ ಕೊಯ್ಲು ಮಾಡಿ. ಸಂಗ್ರಹಿಸುವ ಮೊದಲು ಚೆನ್ನಾಗಿ ಒಣಗಿಸಿ."
        ],
        pests: [
            "Watch for pod borers, aphids, and leaf diseases. Remove heavily affected plant parts and use locally approved control measures.",
            "ಕಾಯಿ ಕೊರೆಯುವ ಕೀಟಗಳು, ಹೇನು ಮತ್ತು ಎಲೆ ರೋಗಗಳನ್ನು ಗಮನಿಸಿ. ಹೆಚ್ಚು ಬಾಧಿತ ಭಾಗಗಳನ್ನು ತೆಗೆದುಹಾಕಿ ಮತ್ತು ಸ್ಥಳೀಯವಾಗಿ ಅನುಮೋದಿತ ನಿಯಂತ್ರಣ ಕ್ರಮಗಳನ್ನು ಬಳಸಿ."
        ]
    },
    oilseed: {
        overview: [
            "An oilseed crop grown for edible oil and other uses. Good drainage and timely harvesting are important.",
            "ಖಾದ್ಯ ಎಣ್ಣೆ ಮತ್ತು ಇತರ ಉಪಯೋಗಗಳಿಗಾಗಿ ಬೆಳೆಯುವ ಎಣ್ಣೆಕಾಳು ಬೆಳೆ. ಉತ್ತಮ ನೀರು ಬಸಿಯುವಿಕೆ ಮತ್ತು ಸಮಯಕ್ಕೆ ಸರಿಯಾದ ಕೊಯ್ಲು ಮುಖ್ಯ."
        ],
        planting: [
            "Use good-quality seeds and follow the recommended spacing. Avoid sowing in waterlogged fields.",
            "ಉತ್ತಮ ಗುಣಮಟ್ಟದ ಬೀಜಗಳನ್ನು ಬಳಸಿ ಮತ್ತು ಶಿಫಾರಸಿನ ಅಂತರ ಪಾಲಿಸಿ. ನೀರು ನಿಂತಿರುವ ಹೊಲದಲ್ಲಿ ಬಿತ್ತಬೇಡಿ."
        ],
        fertilizer: [
            "Apply nutrients according to soil-test results and crop-specific local recommendations.",
            "ಮಣ್ಣಿನ ಪರೀಕ್ಷೆ ಮತ್ತು ಬೆಳೆಗೆ ಸಂಬಂಧಿಸಿದ ಸ್ಥಳೀಯ ಶಿಫಾರಸಿನಂತೆ ಪೋಷಕಾಂಶಗಳನ್ನು ನೀಡಿ."
        ],
        harvest: [
            "Harvest when capsules, pods, or heads reach maturity. Dry the produce properly before storage.",
            "ಕೋಶಗಳು, ಕಾಯಿಗಳು ಅಥವಾ ಹೂತಲೆಗಳು ಪಕ್ವವಾದಾಗ ಕೊಯ್ಲು ಮಾಡಿ. ಸಂಗ್ರಹಿಸುವ ಮೊದಲು ಉತ್ಪನ್ನವನ್ನು ಚೆನ್ನಾಗಿ ಒಣಗಿಸಿ."
        ],
        pests: [
            "Monitor for sucking pests, caterpillars, and fungal diseases. Use integrated pest management.",
            "ರಸ ಹೀರುವ ಕೀಟಗಳು, ಮರಿಹುಳುಗಳು ಮತ್ತು ಶಿಲೀಂಧ್ರ ರೋಗಗಳನ್ನು ಗಮನಿಸಿ. ಸಮಗ್ರ ಕೀಟ ನಿರ್ವಹಣೆ ಅನುಸರಿಸಿ."
        ]
    },
    spice: {
        overview: [
            "A spice crop grown for its aromatic or flavour-producing parts. Soil drainage and disease prevention are important.",
            "ಸುವಾಸನೆ ಅಥವಾ ರುಚಿ ನೀಡುವ ಭಾಗಗಳಿಗಾಗಿ ಬೆಳೆಯುವ ಮಸಾಲೆ ಬೆಳೆ. ಮಣ್ಣಿನ ನೀರು ಬಸಿಯುವಿಕೆ ಮತ್ತು ರೋಗ ತಡೆ ಮುಖ್ಯ."
        ],
        planting: [
            "Select healthy planting material and follow the recommended spacing. Use clean fields and suitable drainage.",
            "ಆರೋಗ್ಯಕರ ನಾಟಿ ಸಾಮಗ್ರಿಯನ್ನು ಆಯ್ಕೆಮಾಡಿ ಮತ್ತು ಶಿಫಾರಸಿನ ಅಂತರ ಪಾಲಿಸಿ. ಸ್ವಚ್ಛ ಹೊಲ ಮತ್ತು ಸೂಕ್ತ ನೀರು ಬಸಿಯುವ ವ್ಯವಸ್ಥೆ ಇರಲಿ."
        ],
        fertilizer: [
            "Apply well-decomposed organic matter and nutrients according to soil tests and local crop recommendations.",
            "ಚೆನ್ನಾಗಿ ಕೊಳೆತ ಸಾವಯವ ಗೊಬ್ಬರ ಮತ್ತು ಮಣ್ಣಿನ ಪರೀಕ್ಷೆ ಹಾಗೂ ಸ್ಥಳೀಯ ಶಿಫಾರಸಿನಂತೆ ಪೋಷಕಾಂಶಗಳನ್ನು ನೀಡಿ."
        ],
        harvest: [
            "Harvest the required plant part at the correct maturity stage. Clean and dry the produce carefully.",
            "ಅಗತ್ಯವಿರುವ ಸಸ್ಯದ ಭಾಗವನ್ನು ಸರಿಯಾದ ಪಕ್ವ ಹಂತದಲ್ಲಿ ಕೊಯ್ಲು ಮಾಡಿ. ಉತ್ಪನ್ನವನ್ನು ಸ್ವಚ್ಛಗೊಳಿಸಿ ಎಚ್ಚರಿಕೆಯಿಂದ ಒಣಗಿಸಿ."
        ],
        pests: [
            "Inspect plants regularly for borers, sucking pests, and fungal diseases. Remove infected parts and seek local advice.",
            "ಕಾಂಡ ಕೊರೆಯುವ ಕೀಟಗಳು, ರಸ ಹೀರುವ ಕೀಟಗಳು ಮತ್ತು ಶಿಲೀಂಧ್ರ ರೋಗಗಳಿಗಾಗಿ ನಿಯಮಿತವಾಗಿ ಪರಿಶೀಲಿಸಿ. ಸೋಂಕಿತ ಭಾಗಗಳನ್ನು ತೆಗೆದು ಸ್ಥಳೀಯ ಸಲಹೆ ಪಡೆಯಿರಿ."
        ]
    },
    fruit: {
        overview: [
            "A fruit crop grown for fresh consumption or processing. Good planting material, pruning, and drainage support productivity.",
            "ತಾಜಾ ಬಳಕೆ ಅಥವಾ ಸಂಸ್ಕರಣೆಗಾಗಿ ಬೆಳೆಯುವ ಹಣ್ಣಿನ ಬೆಳೆ. ಉತ್ತಮ ನಾಟಿ ಸಾಮಗ್ರಿ, ಕತ್ತರಿಸುವಿಕೆ ಮತ್ತು ನೀರು ಬಸಿಯುವಿಕೆ ಉತ್ಪಾದಕತೆಗೆ ಸಹಕಾರಿ."
        ],
        planting: [
            "Choose healthy seedlings or planting material from a reliable nursery. Follow recommended pit size, spacing, and planting season.",
            "ವಿಶ್ವಾಸಾರ್ಹ ನರ್ಸರಿಯಿಂದ ಆರೋಗ್ಯಕರ ಸಸಿಗಳನ್ನು ಅಥವಾ ನಾಟಿ ಸಾಮಗ್ರಿಯನ್ನು ಆಯ್ಕೆಮಾಡಿ. ಶಿಫಾರಸಿನ ಗುಂಡಿ ಗಾತ್ರ, ಅಂತರ ಮತ್ತು ನಾಟಿ ಕಾಲ ಪಾಲಿಸಿ."
        ],
        fertilizer: [
            "Use organic manure and balanced nutrients according to plant age, soil testing, and local horticulture recommendations.",
            "ಗಿಡದ ವಯಸ್ಸು, ಮಣ್ಣಿನ ಪರೀಕ್ಷೆ ಮತ್ತು ಸ್ಥಳೀಯ ತೋಟಗಾರಿಕೆ ಶಿಫಾರಸಿನಂತೆ ಸಾವಯವ ಗೊಬ್ಬರ ಮತ್ತು ಸಮತೋಲಿತ ಪೋಷಕಾಂಶಗಳನ್ನು ನೀಡಿ."
        ],
        harvest: [
            "Harvest fruits at the recommended maturity stage. Handle gently and sort damaged fruits separately.",
            "ಶಿಫಾರಸಿನ ಪಕ್ವ ಹಂತದಲ್ಲಿ ಹಣ್ಣುಗಳನ್ನು ಕೊಯ್ಲು ಮಾಡಿ. ಎಚ್ಚರಿಕೆಯಿಂದ ನಿರ್ವಹಿಸಿ ಮತ್ತು ಹಾನಿಗೊಳಗಾದ ಹಣ್ಣುಗಳನ್ನು ಪ್ರತ್ಯೇಕಿಸಿ."
        ],
        pests: [
            "Monitor for fruit flies, scales, mealybugs, and leaf diseases as relevant to the crop. Maintain orchard hygiene.",
            "ಬೆಳೆಗೆ ಅನುಗುಣವಾಗಿ ಹಣ್ಣಿನ ನೊಣಗಳು, ಸ್ಕೇಲ್ ಕೀಟಗಳು, ಹಿಟ್ಟುಹುಳುಗಳು ಮತ್ತು ಎಲೆ ರೋಗಗಳನ್ನು ಗಮನಿಸಿ. ತೋಟದ ಸ್ವಚ್ಛತೆ ಕಾಪಾಡಿ."
        ]
    },
    plantation: {
        overview: [
            "A long-term plantation crop. Healthy planting material, shade or support where needed, and long-term field care are important.",
            "ದೀರ್ಘಾವಧಿಯ ತೋಟಗಾರಿಕಾ ಬೆಳೆ. ಆರೋಗ್ಯಕರ ನಾಟಿ ಸಾಮಗ್ರಿ, ಅಗತ್ಯವಿದ್ದಲ್ಲಿ ನೆರಳು ಅಥವಾ ಆಧಾರ ಮತ್ತು ದೀರ್ಘಾವಧಿಯ ಹೊಲ ನಿರ್ವಹಣೆ ಮುಖ್ಯ."
        ],
        planting: [
            "Select healthy seedlings and prepare planting pits according to local recommendations. Provide suitable shade or support if required.",
            "ಆರೋಗ್ಯಕರ ಸಸಿಗಳನ್ನು ಆಯ್ಕೆಮಾಡಿ ಮತ್ತು ಸ್ಥಳೀಯ ಶಿಫಾರಸಿನಂತೆ ನಾಟಿ ಗುಂಡಿಗಳನ್ನು ಸಿದ್ಧಪಡಿಸಿ. ಅಗತ್ಯವಿದ್ದರೆ ಸೂಕ್ತ ನೆರಳು ಅಥವಾ ಆಧಾರ ಒದಗಿಸಿ."
        ],
        fertilizer: [
            "Apply organic manure and balanced nutrients based on plant age and soil-test results. Follow local plantation crop guidance.",
            "ಗಿಡದ ವಯಸ್ಸು ಮತ್ತು ಮಣ್ಣಿನ ಪರೀಕ್ಷೆಯ ಆಧಾರದ ಮೇಲೆ ಸಾವಯವ ಗೊಬ್ಬರ ಮತ್ತು ಸಮತೋಲಿತ ಪೋಷಕಾಂಶಗಳನ್ನು ನೀಡಿ. ಸ್ಥಳೀಯ ತೋಟಗಾರಿಕಾ ಶಿಫಾರಸು ಪಾಲಿಸಿ."
        ],
        harvest: [
            "Harvest mature produce at the appropriate stage. Follow crop-specific drying, processing, and storage practices.",
            "ಪಕ್ವವಾದ ಉತ್ಪನ್ನವನ್ನು ಸೂಕ್ತ ಹಂತದಲ್ಲಿ ಕೊಯ್ಲು ಮಾಡಿ. ಬೆಳೆಗೆ ಅನುಗುಣವಾದ ಒಣಗಿಸುವಿಕೆ, ಸಂಸ್ಕರಣೆ ಮತ್ತು ಸಂಗ್ರಹಣೆ ಕ್ರಮಗಳನ್ನು ಪಾಲಿಸಿ."
        ],
        pests: [
            "Inspect plants regularly for borers, mites, and fungal diseases. Maintain field sanitation and seek local expert advice.",
            "ಕಾಂಡ ಕೊರೆಯುವ ಕೀಟಗಳು, ಹುಳಗಳು ಮತ್ತು ಶಿಲೀಂಧ್ರ ರೋಗಗಳಿಗಾಗಿ ನಿಯಮಿತವಾಗಿ ಪರಿಶೀಲಿಸಿ. ಹೊಲದ ಸ್ವಚ್ಛತೆ ಕಾಪಾಡಿ ಮತ್ತು ತಜ್ಞರ ಸಲಹೆ ಪಡೆಯಿರಿ."
        ]
    },
    vegetable: {
        overview: [
            "A vegetable crop grown for its edible plant parts. Timely irrigation, nutrient management, and regular monitoring are important.",
            "ತಿನ್ನಬಹುದಾದ ಸಸ್ಯ ಭಾಗಗಳಿಗಾಗಿ ಬೆಳೆಯುವ ತರಕಾರಿ ಬೆಳೆ. ಸಮಯಕ್ಕೆ ಸರಿಯಾದ ನೀರಾವರಿ, ಪೋಷಕಾಂಶ ನಿರ್ವಹಣೆ ಮತ್ತು ನಿಯಮಿತ ಪರಿಶೀಲನೆ ಮುಖ್ಯ."
        ],
        planting: [
            "Use healthy seeds or seedlings. Follow recommended spacing and transplant at the correct growth stage.",
            "ಆರೋಗ್ಯಕರ ಬೀಜಗಳು ಅಥವಾ ಸಸಿಗಳನ್ನು ಬಳಸಿ. ಶಿಫಾರಸಿನ ಅಂತರ ಪಾಲಿಸಿ ಮತ್ತು ಸರಿಯಾದ ಬೆಳವಣಿಗೆಯ ಹಂತದಲ್ಲಿ ನಾಟಿ ಮಾಡಿ."
        ],
        fertilizer: [
            "Apply compost and balanced nutrients according to soil tests and local recommendations. Avoid excess fertilizer.",
            "ಮಣ್ಣಿನ ಪರೀಕ್ಷೆ ಮತ್ತು ಸ್ಥಳೀಯ ಶಿಫಾರಸಿನಂತೆ ಕಾಂಪೋಸ್ಟ್ ಮತ್ತು ಸಮತೋಲಿತ ಪೋಷಕಾಂಶಗಳನ್ನು ನೀಡಿ. ಅತಿಯಾದ ಗೊಬ್ಬರ ತಪ್ಪಿಸಿ."
        ],
        harvest: [
            "Harvest at the correct size and maturity for the market or household use. Avoid bruising during handling.",
            "ಮಾರುಕಟ್ಟೆ ಅಥವಾ ಮನೆಯ ಬಳಕೆಗೆ ಸೂಕ್ತವಾದ ಗಾತ್ರ ಮತ್ತು ಪಕ್ವ ಹಂತದಲ್ಲಿ ಕೊಯ್ಲು ಮಾಡಿ. ನಿರ್ವಹಿಸುವಾಗ ಹಾನಿಯಾಗದಂತೆ ನೋಡಿಕೊಳ್ಳಿ."
        ],
        pests: [
            "Check regularly for caterpillars, sucking pests, and leaf spots. Remove infected plant parts and use integrated pest management.",
            "ಮರಿಹುಳುಗಳು, ರಸ ಹೀರುವ ಕೀಟಗಳು ಮತ್ತು ಎಲೆ ಚುಕ್ಕೆ ರೋಗಗಳನ್ನು ನಿಯಮಿತವಾಗಿ ಪರಿಶೀಲಿಸಿ. ಸೋಂಕಿತ ಭಾಗಗಳನ್ನು ತೆಗೆದು ಸಮಗ್ರ ಕೀಟ ನಿರ್ವಹಣೆ ಅನುಸರಿಸಿ."
        ]
    },
    cash: {
        overview: [
            "A commercial crop grown for market value. Local market demand, crop protection, and careful input management are important.",
            "ಮಾರುಕಟ್ಟೆ ಮೌಲ್ಯಕ್ಕಾಗಿ ಬೆಳೆಯುವ ವಾಣಿಜ್ಯ ಬೆಳೆ. ಸ್ಥಳೀಯ ಮಾರುಕಟ್ಟೆ ಬೇಡಿಕೆ, ಬೆಳೆ ರಕ್ಷಣೆ ಮತ್ತು ಒಳಸಂಪನ್ಮೂಲಗಳ ಎಚ್ಚರಿಕೆಯ ನಿರ್ವಹಣೆ ಮುಖ್ಯ."
        ],
        planting: [
            "Use recommended varieties and quality seeds or planting material. Follow local spacing and sowing recommendations.",
            "ಶಿಫಾರಸಿನ ತಳಿಗಳು ಮತ್ತು ಗುಣಮಟ್ಟದ ಬೀಜ ಅಥವಾ ನಾಟಿ ಸಾಮಗ್ರಿ ಬಳಸಿ. ಸ್ಥಳೀಯ ಅಂತರ ಮತ್ತು ಬಿತ್ತನೆ ಶಿಫಾರಸು ಪಾಲಿಸಿ."
        ],
        fertilizer: [
            "Base fertilizer application on soil testing and crop-specific recommendations. Avoid unnecessary chemical applications.",
            "ಮಣ್ಣಿನ ಪರೀಕ್ಷೆ ಮತ್ತು ಬೆಳೆಗೆ ಸಂಬಂಧಿಸಿದ ಶಿಫಾರಸಿನ ಆಧಾರದ ಮೇಲೆ ಗೊಬ್ಬರ ನೀಡಿ. ಅನಗತ್ಯ ರಾಸಾಯನಿಕ ಬಳಕೆ ತಪ್ಪಿಸಿ."
        ],
        harvest: [
            "Harvest at the correct maturity stage and follow recommended curing, grading, or storage practices.",
            "ಸರಿಯಾದ ಪಕ್ವ ಹಂತದಲ್ಲಿ ಕೊಯ್ಲು ಮಾಡಿ ಮತ್ತು ಶಿಫಾರಸಿನ ಸಂಸ್ಕರಣೆ, ವರ್ಗೀಕರಣ ಅಥವಾ ಸಂಗ್ರಹಣೆ ಕ್ರಮ ಪಾಲಿಸಿ."
        ],
        pests: [
            "Monitor the crop regularly for major insects and diseases. Use only locally approved integrated control methods.",
            "ಪ್ರಮುಖ ಕೀಟಗಳು ಮತ್ತು ರೋಗಗಳಿಗಾಗಿ ನಿಯಮಿತವಾಗಿ ಬೆಳೆ ಪರಿಶೀಲಿಸಿ. ಸ್ಥಳೀಯವಾಗಿ ಅನುಮೋದಿತ ಸಮಗ್ರ ನಿಯಂತ್ರಣ ಕ್ರಮಗಳನ್ನು ಮಾತ್ರ ಬಳಸಿ."
        ]
    }
};

/* ---------------------------------------------------------
   BUILD THE ENGLISH AND KANNADA DETAILS FOR EACH CROP
   --------------------------------------------------------- */

cropData.forEach(function(row) {
    const [
        name, kannadaName,
        waterEN, waterKN,
        durationEN, durationKN,
        soilEN, soilKN,
        seasonEN, seasonKN,
        type
    ] = row;

    const common = cropTypes[type];

    const sectionsEN = [
        { title: "Crop Overview", text: common.overview[0] },
        { title: "Water Requirement", text: waterEN },
        { title: "Crop Duration", text: durationEN },
        { title: "Suitable Soil", text: soilEN },
        { title: "Growing Season", text: seasonEN },
        { title: "Sowing and Planting", text: common.planting[0] },
        { title: "Fertilizer Guidance", text: common.fertilizer[0] },
        { title: "Harvesting", text: common.harvest[0] },
        { title: "Common Pests and Diseases", text: common.pests[0] },
        {
            title: "Practical Farming Tips",
            text: "Check field moisture regularly, keep the field free from weeds, use quality seeds or planting material, monitor crop health, and follow advice from your local Krishi Vigyan Kendra (KVK). The duration and water needs are indicative and vary by variety and location."
        }
    ];

    const sectionsKN = [
        { title: "ಬೆಳೆಯ ಪರಿಚಯ", text: common.overview[1] },
        { title: "ನೀರಿನ ಅವಶ್ಯಕತೆ", text: waterKN },
        { title: "ಬೆಳೆಯ ಅವಧಿ", text: durationKN },
        { title: "ಸೂಕ್ತ ಮಣ್ಣು", text: soilKN },
        { title: "ಬೆಳೆಯುವ ಕಾಲ", text: seasonKN },
        { title: "ಬಿತ್ತನೆ ಮತ್ತು ನಾಟಿ", text: common.planting[1] },
        { title: "ಗೊಬ್ಬರ ನಿರ್ವಹಣೆ", text: common.fertilizer[1] },
        { title: "ಕೊಯ್ಲು", text: common.harvest[1] },
        { title: "ಸಾಮಾನ್ಯ ಕೀಟಗಳು ಮತ್ತು ರೋಗಗಳು", text: common.pests[1] },
        {
            title: "ಪ್ರಾಯೋಗಿಕ ಕೃಷಿ ಸಲಹೆಗಳು",
            text: "ಮಣ್ಣಿನ ತೇವಾಂಶವನ್ನು ನಿಯಮಿತವಾಗಿ ಪರಿಶೀಲಿಸಿ, ಕಳೆಗಳನ್ನು ನಿಯಂತ್ರಿಸಿ, ಗುಣಮಟ್ಟದ ಬೀಜ ಅಥವಾ ನಾಟಿ ಸಾಮಗ್ರಿ ಬಳಸಿ ಮತ್ತು ಬೆಳೆಯ ಆರೋಗ್ಯವನ್ನು ಗಮನಿಸಿ. ಸ್ಥಳೀಯ ಕೃಷಿ ವಿಜ್ಞಾನ ಕೇಂದ್ರದ ಸಲಹೆ ಪಡೆಯಿರಿ. ಬೆಳೆಯ ಅವಧಿ ಮತ್ತು ನೀರಿನ ಅವಶ್ಯಕತೆ ತಳಿ ಹಾಗೂ ಪ್ರದೇಶಕ್ಕೆ ಅನುಗುಣವಾಗಿ ಬದಲಾಗಬಹುದು."
        }
    ];

    cropDetails[name] = {
        kannadaName: kannadaName,
        en: sectionsEN,
        kn: sectionsKN
    };
});

/* ---------------------------------------------------------
   ALIASES - HANDLE COMMON ALTERNATE CROP NAMES
   --------------------------------------------------------- */

cropDetails["Green Gram"] = cropDetails["Mungbean"];
cropDetails["Moong"] = cropDetails["Mungbean"];
cropDetails["Greengram"] = cropDetails["Mungbean"];
cropDetails["Kidney Bean"] = cropDetails["Kidney beans"];
cropDetails["Moth Bean"] = cropDetails["Moth beans"];

console.log("Green Guide crop details loaded:", Object.keys(cropDetails).length);
window.cropDetails = cropDetails;