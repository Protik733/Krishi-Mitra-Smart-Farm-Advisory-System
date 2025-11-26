/* script.js - Krishi Mitra full functional (multilingual + 10 crops + features) */

/* ---------------------------
   TRANSLATIONS (EN / HI / BN)
   --------------------------- */
const UI = {
  en: {
    siteTitle: "🌾 Krishi Mitra",
    siteSubtitle: "Smart Farm Advisory System",
    helpline: "📞 Helpline: 1800-123-4567",
    selectLanguage: "Select Your Language",
    featuresTitle: "✨ Key Features",
    cards: [
      "1. Fertilizer Recommendation 🌱",
      "2. Pesticide Guide 🐞",
      "3. Market Price Analysis 📈",
      "4. Profit Calculator 💰",
      "5. Soil & Weather Advisory 💧",
      "6. Certified Seed Recommendation 🌾",
      "7. Govt. Schemes & Subsidies 🏛️",
      "8. Expert Connect 🧑‍🌾"
    ],
    placeholders: {
      crop: "Crop Name",
      land: "Land Area (Acres)",
      pestSymptom: "Main symptom / pest (optional)",
      state: "Select State",
      soilType: "Select Soil Type",
      ph: "pH Value (Optional)",
      temp: "Temperature (°C)",
      cost: "Total Cost (Rs.)",
      landType: "Land Type (Dry/Wet)",
      season: "Season (Kharif/Rabi)",
      problem: "Problem (Pest/Disease)",
      phone: "Phone (optional)"
    },
    buttons: {
      back: "⬅️ Back to Menu",
      get: "Get Recommendation",
      analyze: "Analyze Price",
      calc: "Calculate Profit",
      check: "Check Advisory",
      connect: "Connect Expert"
    },
    resultDefault: "Enter details above and click the button to see the result.",
    messages: {
      invalidInput: "Invalid input — fill required fields.",
      invalidCrop: "Invalid crop name. Try one of the listed crops.",
      weatherError: "Unable to fetch live weather. Showing advisory based on inputs.",
      storageTip: "If storage cost is high, prefer immediate sale or local mandi with better rates."
    },
    marketAdviceShort1: "Tip: Consider selling when current price is above your cost of production.",
    marketAdviceShort2: "Storage/transportation costs reduce gains — compare expected rise vs storage cost."
  },

  hi: {
    siteTitle: "🌾 कृषी मित्र",
    siteSubtitle: "स्मार्ट कृषि परामर्श प्रणाली",
    helpline: "📞 हेल्पलाइन: 1800-123-4567",
    selectLanguage: "अपनी भाषा चुनें",
    featuresTitle: "✨ मुख्य विशेषताएँ",
    cards: [
      "1. उर्वरक सिफारिश 🌱",
      "2. कीटनाशक मार्गदर्शक 🐞",
      "3. बाजार मूल्य विश्लेषण 📈",
      "4. लाभ कैलकुलेटर 💰",
      "5. मिट्टी और मौसम परामर्श 💧",
      "6. प्रमाणित बीज सिफारिश 🌾",
      "7. सरकारी योजनाएँ व सब्सिडी 🏛️",
      "8. विशेषज्ञ संपर्क 🧑‍🌾"
    ],
    placeholders: {
      crop: "फसल का नाम",
      land: "भूमि क्षेत्र (एकड़)",
      pestSymptom: "मुख्य लक्षण / कीट (वैकल्पिक)",
      state: "राज्य चुनें",
      soilType: "मिट्टी का प्रकार चुनें",
      ph: "pH मान (वैकल्पिक)",
      temp: "तापमान (°C)",
      cost: "कुल लागत (₹)",
      landType: "भूमि प्रकार (सूखा/गीला)",
      season: "मौसम (खरीफ/रबी)",
      problem: "समस्या (कीट/रोग)",
      phone: "फ़ोन (वैकल्पिक)"
    },
    buttons: {
      back: "⬅️ मेनू पर लौटें",
      get: "सिफ़ारिश प्राप्त करें",
      analyze: "मूल्य विश्लेषण करें",
      calc: "लाभ गणना करें",
      check: "जांचें",
      connect: "विशेषज्ञ से संपर्क करें"
    },
    resultDefault: "ऊपर विवरण दर्ज करें और परिणाम देखने के लिए बटन दबाएँ।",
    messages: {
      invalidInput: "अमान्य इनपुट — आवश्यक फ़ील्ड भरें।",
      invalidCrop: "अमान्य फसल का नाम। सूचीबद्ध फसलों में से चुनें।",
      weatherError: "सीधा मौसम नहीं मिल पाया। इनपुट के आधार पर परामर्श दिखाया जा रहा है।",
      storageTip: "यदि भंडारण लागत उच्च है, तो तत्काल बिक्री पर विचार करें या पास के मंडी में बेचें।"
    },
    marketAdviceShort1: "सलाह: जब वर्तमान मूल्य उत्पादन लागत से अधिक हो तब बेचने पर विचार करें।",
    marketAdviceShort2: "भंडारण/परिवहन लागत लाभ घटाती है — बढ़त का अनुमान और भंडारण लागत की तुलना करें।"
  },

  bn: {
    siteTitle: "🌾 কৃষি বন্ধু",
    siteSubtitle: "স্মার্ট কৃষি পরামর্শ ব্যবস্থা",
    helpline: "📞 হেল্পলাইন: 1800-123-4567",
    selectLanguage: "আপনার ভাষা নির্বাচন করুন",
    featuresTitle: "✨ মূল বৈশিষ্ট্য",
    cards: [
      "1. সার পরামর্শ 🌱",
      "2. কীটনাশক নির্দেশিকা 🐞",
      "3. বাজার মূল্য বিশ্লেষণ 📈",
      "4. লাভ ক্যালকুলেটর 💰",
      "5. মাটি ও আবহাওয়া পরামর্শ 💧",
      "6. সার্টিফাইড বীজ পরামর্শ 🌾",
      "7. সরকারি প্রকল্প ও ভাতা 🏛️",
      "8. বিশেষজ্ঞ সংযোগ 🧑‍🌾"
    ],
    placeholders: {
      crop: "ফসলের নাম",
      land: "জমির এলাকা (একর)",
      pestSymptom: "মূল লক্ষণ/পোকা (ঐচ্ছিক)",
      state: "রাজ্য নির্বাচন করুন",
      soilType: "মাটি নির্বাচন করুন",
      ph: "pH মান (ঐচ্ছিক)",
      temp: "তাপমাত্রা (°C)",
      cost: "মোট খরচ (₹)",
      landType: "জমির ধরন (শুকনো/ভেজা)",
      season: "মৌসুম (খরিফ/রবি)",
      problem: "সমস্যা (পোকা/রোগ)",
      phone: "ফোন (ঐচ্ছিক)"
    },
    buttons: {
      back: "⬅️ মেনুতে ফিরে যান",
      get: "পরামর্শ পান",
      analyze: "মূল্য বিশ্লেষণ",
      calc: "লাভ হিসাব করুন",
      check: "পরামর্শ দেখুন",
      connect: "বিশেষজ্ঞের সাথে সংযুক্ত করুন"
    },
    resultDefault: "উপরের বিবরণ দিন এবং ফলাফল দেখতে বোতামে ক্লিক করুন।",
    messages: {
      invalidInput: "ভুল ইনপুট—প্রয়োজনীয় ক্ষেত্র পূরণ করুন।",
      invalidCrop: "অবৈধ ফসলের নাম। তালিকা থেকে পছন্দ করুন।",
      weatherError: "লাইভ আবহাওয়া পাওয়া যায়নি। ইনপুটের ভিত্তিতে পরামর্শ দেখানো হচ্ছে।",
      storageTip: "যদি স্টোরেজ খরচ বেশি হয়, তবে দ্রুত বিক্রি বিবেচনা করুন বা স্থানীয় মান্ডিতে বিক্রি করুন।"
    },
    marketAdviceShort1: "পরামর্শ: যখন বর্তমান মূল্য আপনার উৎপাদন খরচের উপর থাকে তখন বিক্রি বিবেচনা করুন।",
    marketAdviceShort2: "সঞ্চয়/পরিবহন ব্যয় মুনাফা কমায় — প্রত্যাশিত বৃদ্ধি বনাম স্টোরেজ খরচ তুলনা করুন।"
  }
};

/* ---------------------------
   CROP DATA (10 crops) with year-wise history
   price in ₹ per quintal, yield in quintal/acre
   --------------------------- */
const crops = [
  {name:"Wheat", fertilizer:"Urea + DAP", npk:"2:1:1", pesticide:"Chlorpyrifos", pest:"Aphids", price:2120, yield:18,
    history:{2025:2150,2024:2120,2023:2000,2022:1950,2021:1900}},
  {name:"Rice", fertilizer:"Ammonium Sulphate", npk:"4:2:1", pesticide:"Monocrotophos", pest:"Stem borer", price:1940, yield:22,
    history:{2025:1980,2024:1940,2023:1900,2022:1850,2021:1800}},
  {name:"Cotton", fertilizer:"Potash + Urea", npk:"2:2:2", pesticide:"Malathion", pest:"Bollworm", price:5600, yield:10,
    history:{2025:5800,2024:5600,2023:5400,2022:5200,2021:5000}},
  {name:"Maize", fertilizer:"NPK Mix", npk:"3:2:1", pesticide:"Carbaryl", pest:"Armyworm", price:1820, yield:20,
    history:{2025:1850,2024:1820,2023:1800,2022:1750,2021:1700}},
  {name:"Barley", fertilizer:"DAP + Urea", npk:"2:1:1", pesticide:"Fenvalerate", pest:"Aphid", price:1950, yield:16,
    history:{2025:2150,2024:1950,2023:1900,2022:1850,2021:1800}},
  {name:"Soybean", fertilizer:"Urea + Potash", npk:"3:2:1", pesticide:"Lambda-Cyhalothrin", pest:"Leaf Roller", price:3400, yield:15,
    history:{2025:3500,2024:3400,2023:3300,2022:3200,2021:3100}},
  {name:"Groundnut", fertilizer:"DAP + Urea", npk:"3:2:1", pesticide:"Carbaryl", pest:"Termite", price:4600, yield:12,
    history:{2025:4700,2024:4600,2023:4500,2022:4400,2021:4300}},
  {name:"Millet", fertilizer:"Potash + NPK", npk:"2:1:1", pesticide:"Malathion", pest:"Stem borer", price:2100, yield:10,
    history:{2025:2200,2024:2100,2023:2000,2022:1950,2021:1900}},
  {name:"Chickpea", fertilizer:"DAP + Urea", npk:"3:2:1", pesticide:"Imidacloprid", pest:"Pod borer", price:3200, yield:14,
    history:{2025:3300,2024:3200,2023:3100,2022:3000,2021:2900}},
  {name:"Potato", fertilizer:"Potash + Urea", npk:"2:1:1", pesticide:"Carbendazim", pest:"Late Blight", price:2500, yield:25,
    history:{2025:2600,2024:2500,2023:2400,2022:2300,2021:2200}}
];

/* ---------------------------
   Indian states list (used for dropdowns)
   --------------------------- */
const states = ["Andhra Pradesh","Arunachal Pradesh","Assam","Bihar","Chhattisgarh","Goa","Gujarat","Haryana","Himachal Pradesh","Jharkhand","Karnataka","Kerala","Madhya Pradesh","Maharashtra","Manipur","Meghalaya","Mizoram","Nagaland","Odisha","Punjab","Rajasthan","Sikkim","Tamil Nadu","Telangana","Tripura","Uttar Pradesh","Uttarakhand","West Bengal","Delhi"];

/* ---------------------------
   Helpers: DOM getters, translations
   --------------------------- */
function byid(id){ return document.getElementById(id); }
function t(key){ return UI[currentLang][key] || ""; }
function placeholderText(k){ return UI[currentLang].placeholders[k] || ""; }
function btnText(k){ return UI[currentLang].buttons[k] || ""; }

/* current language (default English) */
let currentLang = "en";

/* ---------- initial setup ---------- */
function initApp(){
  populateStateSelects();
  applyLanguageUI();
  showDefaultResult();
  // ensure single-feature container exists
  const single = byid('single-feature-view');
  if(!single) console.warn("single-feature-view missing.");
}
document.addEventListener('DOMContentLoaded', initApp);

/* ---------- populate state dropdowns ---------- */
function populateStateSelects(){
  const selIds = ['f3-state','f5-state','f7-state'];
  selIds.forEach(id=>{
    const sel = byid(id);
    if(!sel) return;
    sel.innerHTML = `<option value="">${placeholderText('state')}</option>`;
    states.forEach(s=>{
      const o = document.createElement('option'); o.value = s; o.text = s;
      sel.appendChild(o);
    });
  });
}

/* ---------- apply language to UI ---------- */
function applyLanguageUI(){
  const ui = UI[currentLang];
  // header
  byid('site-title').innerHTML = ui.siteTitle;
  byid('site-subtitle').innerHTML = ui.siteSubtitle;
  byid('helpline').innerHTML = ui.helpline;
  byid('features-title').innerHTML = ui.featuresTitle;
  // cards
  for(let i=0;i<8;i++){
    const h = byid(`card-${i+1}`);
    const sub = byid(`card-${i+1}-sub`);
    if(h) h.innerText = ui.cards[i];
    if(sub) sub.innerText = (currentLang==='hi' ? "खुलने के लिए क्लिक करें" : (currentLang==='bn' ? "খোলার জন্য ক্লিক করুন":"Click to open"));
  }
  // placeholders for inputs
  const mapPlace = [
    ['f1-crop','crop'],['f1-land','land'],['f1-soil','soilType'],
    ['f2-crop','crop'],['f2-symptom','pestSymptom'],
    ['f3-crop','crop'],['f4-crop','crop'],['f4-land','land'],['f4-cost','cost'],
    ['f5-crop','crop'],['f5-soil','soilType'],['f5-ph','ph'],['f5-temp','temp'],
    ['f6-crop','crop'],['f6-landtype','landType'],['f6-season','season'],
    ['f7-crop','crop'],
    ['f8-crop','crop'],['f8-problem','problem'],['f8-phone','phone']
  ];
  mapPlace.forEach(([id,key])=>{
    const el = byid(id); if(el) el.placeholder = placeholderText(key);
  });
  // buttons & titles
  byid('btn-back').innerText = btnText('back');
  // feature titles
  const titles = [
    ['f1-title', ui.cards[0]],['f2-title', ui.cards[1]],['f3-title', ui.cards[2]],
    ['f4-title', ui.cards[3]],['f5-title', ui.cards[4]],['f6-title', ui.cards[5]],
    ['f7-title', ui.cards[6]],['f8-title', ui.cards[7]]
  ];
  titles.forEach(([id,text])=>{ if(byid(id)) byid(id).innerText = text; });
  // result default
  showDefaultResult();
}

/* ---------- language switch (called from HTML) ---------- */
function setLanguage(lang){
  if(!['en','hi','bn'].includes(lang)) lang='en';
  currentLang = lang;
  // hide language section, show app container
  byid('language-section').style.display='none';
  byid('app-container').style.display='block';
  applyLanguageUI();
}

/* ---------- menu navigation ---------- */
function showFeature(id){
  // hide features grid, show single-feature view and clicked feature
  byid('all-features-view').style.display = 'none';
  byid('single-feature-view').style.display = 'block';
  // hide all features then show selected
  for(let i=1;i<=8;i++){
    const el = byid('feature-'+i);
    if(el) el.style.display = (i===id ? 'block':'none');
  }
  // reset result
  showDefaultResult();
  // scroll to top of feature area
  window.scrollTo({top:0,behavior:'smooth'});
}
function backToMenu(){
  byid('single-feature-view').style.display = 'none';
  byid('all-features-view').style.display = 'grid';
  showDefaultResult();
}

/* ---------- show default result text ---------- */
function showDefaultResult(){
  const text = UI[currentLang].resultDefault;
  byid('result-output').innerHTML = `<p id="result-default">${text}</p>`;
}

/* ---------------------------
   FEATURE IMPLEMENTATIONS
   --------------------------- */

/* Utility: find crop by name (case-insensitive) */
function findCrop(name){
  if(!name) return null;
  const n = name.trim().toLowerCase();
  return crops.find(c => c.name.toLowerCase() === n) || null;
}

/* 1. Fertilizer Recommendation */
function calculateFertilizer(){
  const cropName = byid('f1-crop').value.trim();
  const area = parseFloat(byid('f1-land').value);
  const soil = byid('f1-soil').value || 'N/A';
  if(!cropName || !area || isNaN(area) || area<=0){
    showError('invalidInput'); return;
  }
  const crop = findCrop(cropName);
  if(!crop){ showError('invalidCrop'); return; }

  const qtyKg = (area * 100).toFixed(1); // approx 100 kg/acre baseline
  // additional farmer-friendly tips
  const tips = [
    `${crop.name} typical NPK: ${crop.npk}. Apply split doses—half at sowing and rest at tillering.`,
    `Use ${crop.fertilizer}. For ${soil} soil, adjust potash if soil test shows deficiency.`,
    `Apply fertilizer when soil is moist; avoid application before heavy rain.`
  ];
  // build multilingual result
  const header = `<div class="result-item"><h4>${UI[currentLang].cards[0]} — ${crop.name}</h4></div>`;
  const body = `<div class="result-item">Fertilizer: <strong>${crop.fertilizer}</strong> (NPK: <strong>${crop.npk}</strong>)<br>
  Recommended quantity (approx): <strong>${qtyKg} kg</strong> for <strong>${area} acre(s)</strong>.<br>
  Expected yield: <strong>${crop.yield} qtl/acre</strong> (avg)</div>`;
  const tipsHtml = tips.map(t=>`<div class="advice">${t}</div>`).join('');

  const caution = `<div class="result-item"><strong>Precautions:</strong> Wear protective gloves/mask during mixing; follow label instructions for any pesticide/fertilizer used.</div>`;
  byid('result-output').innerHTML = header + body + tipsHtml + caution;
}

/* 2. Pesticide Guide */
function showPesticideGuide(){
  const cropName = byid('f2-crop').value.trim();
  if(!cropName){ showError('invalidInput'); return; }
  const crop = findCrop(cropName);
  if(!crop){ showError('invalidCrop'); return; }

  const header = `<div class="result-item"><h4>${UI[currentLang].cards[1]} — ${crop.name}</h4></div>`;
  const body = `<div class="result-item">Common Pest: <strong>${crop.pest}</strong><br>Pesticide (example): <strong>${crop.pesticide}</strong></div>`;
  const safe = `<div class="advice">Safe use: Follow label dose, avoid spraying during flowering (if pollinators active), keep distance from water sources, wear protective gear.</div>`;
  byid('result-output').innerHTML = header + body + safe;
}

/* 3. Market Price Analysis (shows current and last 5 years, plus 2-line farmer advice) */
function showMarketPrice(){
  const cropName = byid('f3-crop').value.trim();
  const state = byid('f3-state').value || 'National';
  if(!cropName){ showError('invalidInput'); return; }
  const crop = findCrop(cropName);
  if(!crop){ showError('invalidCrop'); return; }

  // Build year-wise history sorted descending
  const years = Object.keys(crop.history).sort((a,b)=>b-a);
  let histHtml = '<div class="result-item"><strong>Historical Prices (₹/quintal)</strong><br>';
  years.forEach(y=>{
    histHtml += `${y}: ₹${crop.history[y]}<br>`;
  });
  histHtml += '</div>';

  // Current price (use 2025 if present else crop.price)
  const currentPrice = crop.history[2025] || crop.price;

  // Two-line farmer advice (localized)
  const adv1 = UI[currentLang].marketAdviceShort1;
  const adv2 = UI[currentLang].marketAdviceShort2;

  const header = `<div class="result-item"><h4>${UI[currentLang].cards[2]} — ${crop.name}</h4></div>`;
  const region = `<div class="result-item"><strong>Region:</strong> ${state}</div>`;
  const current = `<div class="result-item"><strong>Current Price:</strong> ₹${currentPrice} per quintal</div>`;

  byid('result-output').innerHTML = header + region + current + histHtml + `<div class="advice">${adv1}</div><div class="advice" style="margin-top:8px">${adv2}</div>`;
}

/* 4. Profit Calculator */
function calculateProfit(){
  const cropName = byid('f4-crop').value.trim();
  const area = parseFloat(byid('f4-land').value);
  const cost = parseFloat(byid('f4-cost').value);
  if(!cropName || !area || isNaN(area) || area<=0 || isNaN(cost)){ showError('invalidInput'); return; }
  const crop = findCrop(cropName);
  if(!crop){ showError('invalidCrop'); return; }
  // revenue = area * yield(qtl/acre) * price(₹/qtl)
  const price = crop.history[2025] || crop.price;
  const revenue = area * crop.yield * price;
  const profit = revenue - cost;
  const header = `<div class="result-item"><h4>${UI[currentLang].cards[3]} — ${crop.name}</h4></div>`;
  const body = `<div class="result-item">Estimated Revenue: <strong>₹${revenue.toFixed(2)}</strong><br>Estimated Profit: <strong>₹${profit.toFixed(2)}</strong></div>`;
  const tips = `<div class="advice">Tip: Reduce input costs (bulk seed/fertilizer purchase), improve storage, or sell to cooperative for better rates.</div>`;
  byid('result-output').innerHTML = header + body + tips;
}

/* 5. Soil & Weather Advisory (uses user temp input; if not provided simulate) */
function showSoilWeatherAdvisory(){
  const cropName = byid('f5-crop').value.trim();
  const soil = byid('f5-soil').value;
  const ph = byid('f5-ph').value;
  let temp = byid('f5-temp').value;
  const state = byid('f5-state').value;
  if(!cropName || !soil || !state){ showError('invalidInput'); return; }
  const crop = findCrop(cropName);
  if(!crop){ showError('invalidCrop'); return; }

  // Use provided temp if given else simulate range
  if(temp === "" || isNaN(temp)){
    // simulate temp based on state (approx)
    temp = (20 + Math.random()*10).toFixed(1);
    // show a note that simulated value used
  }
  // derive humidity and rainfall approx (for advisory only)
  const humidity = (40 + Math.floor(Math.random()*50));
  const rainfall = (Math.random()*20).toFixed(1);

  // Advice rules (simple heuristics)
  let advice = [];
  // pH advice
  if(ph){
    const phNum = parseFloat(ph);
    if(!isNaN(phNum)){
      if(phNum < 5.5) advice.push("Soil is acidic — consider liming before sowing.");
      else if(phNum > 8) advice.push("Soil is alkaline — consider organic matter and gypsum where recommended.");
      else advice.push("pH is within recommended range for most crops.");
    }
  } else {
    advice.push("pH not provided — soil test recommended for precise recommendations.");
  }
  // temp advice
  const tnum = parseFloat(temp);
  if(!isNaN(tnum)){
    if(tnum < 10) advice.push("Low temperature — protect seedlings from cold and avoid late sowing.");
    else if(tnum > 35) advice.push("High temperature — consider mulching and adequate irrigation.");
    else advice.push("Temperature is suitable for most crop operations.");
  }
  // soil type tips
  if(soil.toLowerCase().includes('sandy')) advice.push("Sandy soil drains quickly — increase organic matter and consider split fertilizer application.");
  if(soil.toLowerCase().includes('clay')) advice.push("Clay soil retains moisture — ensure proper drainage and avoid waterlogging.");
  // summary
  const header = `<div class="result-item"><h4>${UI[currentLang].cards[4]} — ${crop.name}</h4></div>`;
  const body = `<div class="result-item">State: <strong>${state}</strong><br>Soil: <strong>${soil}</strong> | pH: <strong>${ph || "N/A"}</strong><br>Temperature: <strong>${temp}°C</strong> | Humidity: <strong>${humidity}%</strong> | Rainfall (est): <strong>${rainfall} mm</strong></div>`;
  const advHtml = advice.map(a=>`<div class="advice">${a}</div>`).join('');
  const note = `<div style="margin-top:8px" class="result-item"><em>${UI[currentLang].messages.weatherError}</em></div>`;
  byid('result-output').innerHTML = header + body + advHtml + note;
}

/* 6. Seed Recommendation */
function showSeedRecommendation(){
  const cropName = byid('f6-crop').value.trim();
  const landType = byid('f6-landtype').value;
  const season = byid('f6-season').value;
  if(!cropName){ showError('invalidInput'); return; }
  const crop = findCrop(cropName);
  if(!crop){ showError('invalidCrop'); return; }
  // sample variety suggestions (mock)
  const varieties = [`${crop.name} Hybrid A (High yield)`, `${crop.name} Variety B (Drought tolerant)`, `${crop.name} Local improved C`];
  const header = `<div class="result-item"><h4>${UI[currentLang].cards[5]} — ${crop.name}</h4></div>`;
  const body = `<div class="result-item">Recommended varieties:<ul>${varieties.map(v=>`<li>${v}</li>`).join('')}</ul></div>`;
  const qty = `<div class="result-item">Seed quantity guideline: <strong>${( (crop.name.toLowerCase() === 'wheat')? (0.1*1).toFixed(2): (0.02*1).toFixed(2))} quintal per acre (approx)</strong> — adjust per variety and seed purity.</div>`;
  const tips = `<div class="advice">Buy certified seed from authorised dealers; check germination % and seed treatment options.</div>`;
  byid('result-output').innerHTML = header + body + qty + tips;
}

/* 7. Govt Schemes (sample listing, state-aware) */
function showGovtSchemes(){
  const state = byid('f7-state').value;
  if(!state){ showError('invalidInput'); return; }
  const crop = byid('f7-crop').value.trim() || 'All Crops';
  // sample schemes (mock)
  const schemes = [
    "Subsidy on certified seed (Up to 50%)",
    "Fertilizer subsidy for small holders",
    "Crop insurance (PMFBY) — premium support",
    "Soil health card assistance"
  ];
  const header = `<div class="result-item"><h4>${UI[currentLang].cards[6]} — ${state}</h4></div>`;
  const list = `<div class="result-item"><strong>Applicable for:</strong> ${crop}<br><ul>${schemes.map(s=>`<li>${s}</li>`).join('')}</ul></div>`;
  const apply = `<div class="advice">How to apply: Contact your nearest KVK/DA office or visit state agriculture department portal. Keep land documents and Aadhar/ID ready.</div>`;
  byid('result-output').innerHTML = header + list + apply;
}

/* 8. Expert Connect */
function showExpertContact(){
  const crop = byid('f8-crop').value.trim();
  const problem = byid('f8-problem').value.trim();
  const phone = byid('f8-phone').value.trim();
  if(!crop || !problem){ showError('invalidInput'); return; }
  const header = `<div class="result-item"><h4>${UI[currentLang].cards[7]}</h4></div>`;
  const contact = `<div class="result-item">Local KVK / Extension Contact (example):<br>- Phone: 01234-567890<br>- Email: kvk@example.org</div>`;
  const note = `<div class="advice">Tip: When contacting, share clear photos of affected plants, field location (state), and recent treatments used. ${phone? "Provided contact: "+phone : ""}</div>`;
  byid('result-output').innerHTML = header + contact + note;
}

/* ---------- errors & helpers ---------- */
function showError(code){
  const msg = UI[currentLang].messages[code] || UI[currentLang].messages.invalidInput;
  byid('result-output').innerHTML = `<div class="error">${msg}</div>`;
}

/* ---------- initial call to set default language labels (shows language screen) ---------- */
(function ready(){
  // ensure language section visible, app hidden
  byid('language-section').style.display = 'block';
  byid('app-container').style.display = 'none';
  // prepare selects
  populateStateSelects();
  // apply language UI (for placeholders visible in language screen)
  applyLanguageUI();
})();
