/* All wording: [Hindi, English]. */
const STR = {
  brand: ['नारायणी शिला मंदिर', 'Narayani Shila Mandir'],
  tHome: ['मुखपृष्ठ', 'Home'], tBook: ['पूजा बुकिंग', 'Book pooja'], tKundli: ['कुंडली', 'Kundli'], tSaved: ['मेरी सूची', 'My list'],
  heroP: ['मायापुर, हरिद्वार। पूजा का अनुरोध भेजें और अपनी जन्म कुंडली बनाएँ।', 'Mayapur, Haridwar. Request a pooja and make your janam kundli.'],
  bBook: ['पूजा बुक करें', 'Book a pooja'], bKundli: ['कुंडली बनाएँ', 'Make a kundli'],
  nextAma: ['अगली अमावस्या', 'Next Amavasya'], somvati: ['सोमवती अमावस्या', 'Somvati Amavasya'], bookThis: ['इस दिन बुक करें', 'Book this day'],
  today: ['आज का पंचांग, हरिद्वार', 'Today’s panchang, Haridwar'],
  tithi: ['तिथि', 'Tithi'], nak: ['नक्षत्र', 'Nakshatra'], sunrise: ['सूर्योदय', 'Sunrise'], sunset: ['सूर्यास्त', 'Sunset'], atSunrise: ['तिथि और नक्षत्र सूर्योदय के समय के हैं।', 'Tithi and nakshatra are as at sunrise.'],
  contact: ['पंडित जी से बात करें', 'Speak to Pandit ji'], pandit: ['शास्त्री मनोज कुमार त्रिपाठी', 'Shastri Manoj Kumar Tripathi'],
  addr: ['देवपुरा चौक के पास, मायापुर, हरिद्वार 249401', 'Near Devpura Chowk, Mayapur, Haridwar 249401'],
  call: ['कॉल करें', 'Call'], wa: ['व्हाट्सऐप', 'WhatsApp'], map: ['रास्ता देखें', 'Directions'],
  install: ['फ़ोन में ऐप लगाएँ', 'Install the app'], installHow: ['iPhone पर Safari में Share दबाकर “Add to Home Screen” चुनें। Android पर Chrome के मेन्यू में “Install app” या “Add to Home screen” चुनें।', 'On iPhone, open in Safari, tap Share, then “Add to Home Screen”. On Android, open the Chrome menu and choose “Install app” or “Add to Home screen”.'],
  site: ['मंदिर की वेबसाइट देखें', 'Visit the temple website'],
  credit: ['स्थानों की सूची: GeoNames (CC BY 4.0)। ग्रह गणना: Astronomy Engine।', 'Place list: GeoNames (CC BY 4.0). Planet positions: Astronomy Engine.'],

  s1: ['पूजा', 'Pooja'], s2: ['तिथि', 'Date'], s3: ['विवरण', 'Details'],
  h1: ['कौन सी पूजा करानी है?', 'Which pooja would you like?'], h2: ['पूजा कब करानी है?', 'When should it be done?'], h3: ['संकल्प का विवरण', 'Details for the sankalp'],
  next: ['आगे बढ़ें', 'Continue'], back: ['पीछे', 'Back'],
  amaDates: ['आने वाली अमावस्या', 'Upcoming Amavasyas'], otherDate: ['तारीख चुनें', 'Choose a date'],
  onDay: ['इस दिन सूर्योदय पर', 'At sunrise that day'], time: ['समय', 'Time'],
  yours: ['आपकी जानकारी', 'About you'], name: ['आपका नाम', 'Your name'], phone: ['मोबाइल नंबर', 'Mobile number'], gotra: ['गोत्र', 'Gotra'], gotraHint: ['पता न हो तो खाली छोड़ दें', 'Leave blank if not known'],
  city: ['शहर / गाँव', 'City or village'], people: ['कितने लोग आएँगे', 'How many people will come'],
  dep: ['जिनके निमित्त पूजा है', 'For whom the rite is performed'], depHint: ['पितृ कर्म के लिए भरें। जो पता न हो, खाली छोड़ दें।', 'For ancestral rites. Leave blank anything you don’t know.'],
  depName: ['दिवंगत का नाम', 'Name of the departed'], rel: ['आपसे संबंध', 'Relation to you'], relHint: ['जैसे पिताजी, दादी जी', 'Such as father, grandmother'], died: ['देहांत की तिथि', 'Date of passing'], diedHint: ['तारीख या तिथि, जितनी पता हो', 'Date or tithi, as much as you know'],
  more: ['और कुछ बताना हो', 'Anything else'], review: ['जाँचकर भेजें', 'Review and send'],
  revH: ['भेजने से पहले जाँच लें', 'Check before you send'],
  revP: ['बटन दबाने पर व्हाट्सऐप में पूरा संदेश लिखा हुआ खुलेगा। वहाँ “भेजें” दबाएँ। शास्त्री जी के उत्तर के बाद ही तिथि, समय और दक्षिणा तय मानी जाएगी।', 'The button opens WhatsApp with the message already written. Press Send there. The date, time and dakshina are fixed only once Shastri ji replies.'],
  sendWa: ['व्हाट्सऐप पर भेजें', 'Send on WhatsApp'], edit: ['बदलें', 'Edit'],
  sentH: ['अब व्हाट्सऐप में “भेजें” दबाएँ', 'Now press Send in WhatsApp'],
  sentP: ['यह अनुरोध “मेरी सूची” में रखा गया है। उत्तर न आए तो 98374 36389 पर कॉल करें।', 'This request is kept in “My list”. If you get no reply, call 98374 36389.'],
  again: ['व्हाट्सऐप फिर खोलें', 'Open WhatsApp again'], another: ['दूसरी पूजा बुक करें', 'Book another pooja'], goList: ['मेरी सूची देखें', 'See my list'],
  copy: ['संदेश कॉपी करें', 'Copy the message'], copied: ['कॉपी हो गया', 'Copied'], copyNo: ['कॉपी नहीं हो सका', 'Could not copy'],
  ref: ['संदर्भ', 'Reference'], pooja: ['पूजा', 'Pooja'], date: ['तारीख', 'Date'],
  ePooja: ['एक पूजा चुनें।', 'Choose a pooja.'], eDate: ['आज या आगे की तारीख चुनें।', 'Choose today or a later date.'], eName: ['नाम लिखें।', 'Enter a name.'], ePhone: ['सही मोबाइल नंबर लिखें। भारत का नंबर 10 अंकों का होता है।', 'Enter a valid mobile number. Indian numbers have 10 digits.'],

  kH: ['जन्म कुंडली बनाएँ', 'Make a janam kundli'], kP: ['जानकारी आपके फ़ोन में ही रहती है।', 'The details stay on your phone.'],
  kName: ['नाम', 'Name'], dob: ['जन्म तारीख', 'Date of birth'], tob: ['जन्म समय', 'Time of birth'], tobHint: ['घड़ी का समय लिखें। लग्न लगभग हर दो घंटे में बदलता है, इसलिए सही समय ज़रूरी है।', 'Use clock time. The lagna changes about every two hours, so the exact time matters.'],
  pob: ['जन्म स्थान', 'Place of birth'], pobHint: ['नाम लिखकर सूची से चुनें। गाँव न मिले तो पास का शहर चुनें।', 'Type and pick from the list. If your village is missing, pick the nearest town.'],
  day: ['दिन', 'Day'], month: ['महीना', 'Month'], year: ['वर्ष', 'Year'], hour: ['घंटा', 'Hour'], minute: ['मिनट', 'Minute'], ampm: ['सुबह/शाम', 'AM/PM'],
  make: ['कुंडली देखें', 'Show the kundli'], noPlace: ['यह स्थान सूची में नहीं है। पास का शहर लिखें।', 'Not in the list. Try the nearest town.'], loadFail: ['स्थानों की सूची नहीं खुली। इंटरनेट जाँचकर पेज फिर खोलें।', 'The place list did not load. Check your internet and reopen the page.'],
  eDob: ['सही जन्म तारीख चुनें।', 'Choose a valid date of birth.'], eFuture: ['जन्म तारीख और समय आगे के नहीं हो सकते।', 'The birth date and time cannot be in the future.'], eTob: ['जन्म समय चुनें।', 'Choose the time of birth.'], ePob: ['सूची से जन्म स्थान चुनें।', 'Pick the place of birth from the list.'],
  newK: ['नई कुंडली', 'New kundli'], editK: ['विवरण बदलें', 'Edit details'],
  lagna: ['लग्न', 'Lagna'], rashi: ['चंद्र राशि', 'Moon sign'], charan: ['चरण', 'pada'], runs: ['चल रही दशा', 'Current dasha'],
  edge: ['लग्न राशि की सीमा के बहुत पास है। जन्म समय में 2 मिनट का अंतर भी लग्न बदल सकता है, इसलिए समय फिर से जाँच लें।', 'The lagna is very close to a sign boundary. A difference of 2 minutes could change it, so please recheck the birth time.'],
  d1: ['लग्न कुंडली', 'Lagna chart (D1)'], d9: ['नवांश कुंडली', 'Navamsa chart (D9)'], chartNote: ['अंक राशि बताते हैं (1 मेष से 12 मीन)। सबसे ऊपर का बीच वाला खाना पहला भाव है। (व) यानी वक्री।', 'Numbers are signs (1 Aries to 12 Pisces). The top centre box is the first house. (R) means retrograde.'],
  grahas: ['ग्रह स्थिति', 'Planet positions'], graha: ['ग्रह', 'Planet'], sign: ['राशि और अंश', 'Sign and degree'], house: ['भाव', 'House'],
  panch: ['जन्म का पंचांग', 'Birth panchang'], vara: ['वार', 'Weekday'], yoga: ['योग', 'Yoga'], akshar: ['नाम का अक्षर', 'Name syllable'], gana: ['गण', 'Gana'], nadi: ['नाड़ी', 'Nadi'], rlord: ['राशि स्वामी', 'Sign lord'],
  dashaH: ['विंशोत्तरी दशा', 'Vimshottari dasha'], till: ['तक', 'until'],
  mang: ['मंगल दोष', 'Mangal dosha'],
  mNo: ['लग्न और चंद्र दोनों से मंगल 1, 4, 7, 8 या 12वें भाव में नहीं है, इसलिए मंगल दोष नहीं बनता।', 'Mars is not in the 1st, 4th, 7th, 8th or 12th house from the lagna or the Moon, so there is no Mangal dosha.'],
  mYes: ['मंगल {x} है, इसलिए मंगल दोष का विचार बनता है। दोष के परिहार भी होते हैं, इसलिए विवाह का निर्णय केवल इसी से न लें।', 'Mars is {x}, so Mangal dosha is indicated. Classical rules also list cancellations, so do not decide a marriage on this alone.'],
  mL: ['लग्न से भाव {n} में', 'in house {n} from the lagna'], mM: ['चंद्र से भाव {n} में', 'in house {n} from the Moon'], and: [' और ', ' and '],
  ask: ['शास्त्री जी से कुंडली का विचार', 'Ask Shastri ji about this kundli'], askP: ['पितृ दोष और अन्य योगों का निर्णय पूरी कुंडली देखकर शास्त्री जी करेंगे। बटन से यह जन्म विवरण व्हाट्सऐप में लिखा हुआ खुलेगा।', 'Shastri ji judges Pitru dosh and other yogas from the whole chart. The button opens WhatsApp with these birth details written out.'],
  method: ['लाहिड़ी अयनांश, मध्यम राहु और राशि-भाव पद्धति से गणना। अलग अयनांश वाले पंचांग से थोड़ा अंतर आ सकता है।', 'Calculated with the Lahiri ayanamsa, mean Rahu and whole-sign houses. Panchangs using another ayanamsa may differ slightly.'],

  sH: ['मेरी सूची', 'My list'], sBook: ['पूजा के अनुरोध', 'Pooja requests'], sKun: ['कुंडलियाँ', 'Kundlis'],
  sNoB: ['अभी कोई अनुरोध नहीं है।', 'No requests yet.'], sNoK: ['अभी कोई कुंडली नहीं है।', 'No kundlis yet.'],
  sNote: ['यह सूची केवल इसी फ़ोन में है। अनुरोध पक्का होने की सूचना शास्त्री जी व्हाट्सऐप या फ़ोन पर देंगे।', 'This list is only on this phone. Shastri ji confirms requests on WhatsApp or by phone.'],
  open: ['खोलें', 'Open'], del: ['हटाएँ', 'Remove'], undo: ['वापस लाएँ', 'Undo'], removed: ['हटा दिया', 'Removed']
};

const POOJAS = [
  ['पिंडदान', 'Pind Daan', 'पितरों की शांति और मोक्ष के लिए जौ, तिल और चावल के पिंड अर्पित करना।', 'Offering pindas of barley, sesame and rice for the peace of ancestors.'],
  ['श्राद्ध कर्म', 'Shraddh', 'पितृ पक्ष, अमावस्या या पुण्यतिथि पर श्राद्ध, ब्राह्मण भोजन और दान।', 'Shraddh with Brahmin bhojan and daan on Pitru Paksha, Amavasya or a death anniversary.'],
  ['तर्पण', 'Tarpan', 'गंगा जल, तिल और कुश से पितरों, देवताओं और ऋषियों को जल अर्पण।', 'Offering Ganga jal with sesame and kusha to ancestors, devas and rishis.'],
  ['नारायण बलि', 'Narayan Bali', 'अकाल मृत्यु या दुर्घटना से दिवंगत आत्माओं की मुक्ति के लिए।', 'For souls who died untimely or in accidents.'],
  ['नाग बलि', 'Naag Bali', 'सर्प दोष के निवारण और परिवार की शांति के लिए।', 'To remove sarpa dosha and bring peace to the family.'],
  ['त्रिपिंडी श्राद्ध', 'Tripindi Shraddh', 'तीन पीढ़ियों के अतृप्त पितरों की तृप्ति के लिए।', 'To satisfy unappeased ancestors of three generations.'],
  ['पितृ दोष शांति', 'Pitru Dosh Shanti', 'कुंडली में पितृ दोष होने पर जप, हवन और पूजा।', 'Japa, havan and pooja when the kundli shows Pitru dosh.'],
  ['पितृ मोक्ष जप व हवन', 'Pitru Moksh Jap & Havan', 'पितरों की सद्गति के लिए मंत्र जाप, हवन और यज्ञ।', 'Mantra japa, havan and yajna for the good passage of ancestors.'],
  ['प्रेत बाधा निवारण', 'Pret Badha Nivaran', 'भटकती आत्माओं की मुक्ति और परिवार की बाधा दूर करने के लिए।', 'For the release of wandering souls and relief for the family.'],
  ['पता नहीं, शास्त्री जी बताएँ', 'Not sure, ask Shastri ji', 'शास्त्री जी आपकी बात सुनकर उचित पूजा बताएँगे।', 'Shastri ji will suggest the right pooja for your situation.']
];
const SLOTS = [['शास्त्री जी तय करें', 'Shastri ji decides'], ['प्रातः 6 से 9', '6 to 9 AM'], ['9 से 12', '9 AM to 12'], ['12 के बाद', 'After 12 noon']];
const PEOPLE = [['1-2', '1-2'], ['3-5', '3-5'], ['6-10', '6-10'], ['10 से अधिक', 'More than 10']];

const RASHI = [['मेष', 'Aries (Mesha)'], ['वृषभ', 'Taurus (Vrishabha)'], ['मिथुन', 'Gemini (Mithuna)'], ['कर्क', 'Cancer (Karka)'], ['सिंह', 'Leo (Simha)'], ['कन्या', 'Virgo (Kanya)'], ['तुला', 'Libra (Tula)'], ['वृश्चिक', 'Scorpio (Vrishchika)'], ['धनु', 'Sagittarius (Dhanu)'], ['मकर', 'Capricorn (Makara)'], ['कुंभ', 'Aquarius (Kumbha)'], ['मीन', 'Pisces (Meena)']];
const RLORD = ['Mars', 'Venus', 'Mercury', 'Moon', 'Sun', 'Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'Saturn', 'Jupiter'];
const GRAHA = { Lagna: ['लग्न', 'Lagna', 'ल', 'As'], Sun: ['सूर्य', 'Sun', 'सू', 'Su'], Moon: ['चंद्र', 'Moon', 'चं', 'Mo'], Mars: ['मंगल', 'Mars', 'मं', 'Ma'], Mercury: ['बुध', 'Mercury', 'बु', 'Me'], Jupiter: ['गुरु', 'Jupiter', 'गु', 'Ju'], Venus: ['शुक्र', 'Venus', 'शु', 'Ve'], Saturn: ['शनि', 'Saturn', 'श', 'Sa'], Rahu: ['राहु', 'Rahu', 'रा', 'Ra'], Ketu: ['केतु', 'Ketu', 'के', 'Ke'] };
/* name, name, gana (0 Dev, 1 Manushya, 2 Rakshasa), nadi (0 Adi, 1 Madhya, 2 Antya), syllables by pada */
const NAKS = [
  ['अश्विनी', 'Ashwini', 0, 0, 'चू चे चो ला'], ['भरणी', 'Bharani', 1, 1, 'ली लू ले लो'], ['कृत्तिका', 'Krittika', 2, 2, 'अ ई उ ए'],
  ['रोहिणी', 'Rohini', 1, 2, 'ओ वा वी वू'], ['मृगशिरा', 'Mrigashira', 0, 1, 'वे वो का की'], ['आर्द्रा', 'Ardra', 1, 0, 'कु घ ङ छ'],
  ['पुनर्वसु', 'Punarvasu', 0, 0, 'के को हा ही'], ['पुष्य', 'Pushya', 0, 1, 'हू हे हो डा'], ['आश्लेषा', 'Ashlesha', 2, 2, 'डी डू डे डो'],
  ['मघा', 'Magha', 2, 2, 'मा मी मू मे'], ['पूर्वा फाल्गुनी', 'Purva Phalguni', 1, 1, 'मो टा टी टू'], ['उत्तरा फाल्गुनी', 'Uttara Phalguni', 1, 0, 'टे टो पा पी'],
  ['हस्त', 'Hasta', 0, 0, 'पू ष ण ठ'], ['चित्रा', 'Chitra', 2, 1, 'पे पो रा री'], ['स्वाति', 'Swati', 0, 2, 'रू रे रो ता'],
  ['विशाखा', 'Vishakha', 2, 2, 'ती तू ते तो'], ['अनुराधा', 'Anuradha', 0, 1, 'ना नी नू ने'], ['ज्येष्ठा', 'Jyeshtha', 2, 0, 'नो या यी यू'],
  ['मूल', 'Mula', 2, 0, 'ये यो भा भी'], ['पूर्वाषाढ़ा', 'Purva Ashadha', 1, 1, 'भू धा फा ढा'], ['उत्तराषाढ़ा', 'Uttara Ashadha', 1, 2, 'भे भो जा जी'],
  ['श्रवण', 'Shravana', 0, 2, 'खी खू खे खो'], ['धनिष्ठा', 'Dhanishta', 2, 1, 'गा गी गू गे'], ['शतभिषा', 'Shatabhisha', 2, 0, 'गो सा सी सू'],
  ['पूर्वा भाद्रपद', 'Purva Bhadrapada', 1, 0, 'से सो दा दी'], ['उत्तरा भाद्रपद', 'Uttara Bhadrapada', 1, 1, 'दू थ झ ञ'], ['रेवती', 'Revati', 0, 2, 'दे दो चा ची']];
const GANA = [['देव', 'Deva'], ['मनुष्य', 'Manushya'], ['राक्षस', 'Rakshasa']];
const NADI = [['आदि', 'Adi'], ['मध्य', 'Madhya'], ['अंत्य', 'Antya']];
const TITHI = [['प्रतिपदा', 'Pratipada'], ['द्वितीया', 'Dwitiya'], ['तृतीया', 'Tritiya'], ['चतुर्थी', 'Chaturthi'], ['पंचमी', 'Panchami'], ['षष्ठी', 'Shashthi'], ['सप्तमी', 'Saptami'], ['अष्टमी', 'Ashtami'], ['नवमी', 'Navami'], ['दशमी', 'Dashami'], ['एकादशी', 'Ekadashi'], ['द्वादशी', 'Dwadashi'], ['त्रयोदशी', 'Trayodashi'], ['चतुर्दशी', 'Chaturdashi'], ['पूर्णिमा', 'Purnima'], ['अमावस्या', 'Amavasya']];
const PAKSHA = [['शुक्ल', 'Shukla'], ['कृष्ण', 'Krishna']];
const YOGA = [['विष्कम्भ', 'Vishkambha'], ['प्रीति', 'Priti'], ['आयुष्मान', 'Ayushman'], ['सौभाग्य', 'Saubhagya'], ['शोभन', 'Shobhana'], ['अतिगण्ड', 'Atiganda'], ['सुकर्मा', 'Sukarma'], ['धृति', 'Dhriti'], ['शूल', 'Shula'], ['गण्ड', 'Ganda'], ['वृद्धि', 'Vriddhi'], ['ध्रुव', 'Dhruva'], ['व्याघात', 'Vyaghata'], ['हर्षण', 'Harshana'], ['वज्र', 'Vajra'], ['सिद्धि', 'Siddhi'], ['व्यतीपात', 'Vyatipata'], ['वरीयान', 'Variyana'], ['परिघ', 'Parigha'], ['शिव', 'Shiva'], ['सिद्ध', 'Siddha'], ['साध्य', 'Sadhya'], ['शुभ', 'Shubha'], ['शुक्ल', 'Shukla'], ['ब्रह्म', 'Brahma'], ['इन्द्र', 'Indra'], ['वैधृति', 'Vaidhriti']];
const VARA = [['रविवार', 'Sunday'], ['सोमवार', 'Monday'], ['मंगलवार', 'Tuesday'], ['बुधवार', 'Wednesday'], ['गुरुवार', 'Thursday'], ['शुक्रवार', 'Friday'], ['शनिवार', 'Saturday']];
const MONTH = [['जनवरी', 'January'], ['फ़रवरी', 'February'], ['मार्च', 'March'], ['अप्रैल', 'April'], ['मई', 'May'], ['जून', 'June'], ['जुलाई', 'July'], ['अगस्त', 'August'], ['सितंबर', 'September'], ['अक्टूबर', 'October'], ['नवंबर', 'November'], ['दिसंबर', 'December']];
const DAYPART = [['AM (सुबह)', 'AM'], ['PM (शाम)', 'PM']];
