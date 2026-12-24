/* Wording for the detailed kundli: [Hindi, English]. Traditional readings, stated as tendencies. */
const RT = {
  tabs: { sum: ['सारांश', 'Summary'], ask: ['आम प्रश्न', 'Questions'], charts: ['कुंडलियाँ', 'Charts'], planets: ['ग्रह', 'Planets'], dasha: ['दशा', 'Dasha'], yoga: ['योग व दोष', 'Yogas, doshas'], phal: ['फलादेश', 'Readings'] },
  dignity: { exalted: ['उच्च', 'Exalted'], debilitated: ['नीच', 'Debilitated'], own: ['स्वराशि', 'Own sign'], friend: ['मित्र राशि', 'Friendly sign'], enemy: ['शत्रु राशि', 'Enemy sign'], neutral: ['सम राशि', 'Neutral sign'] },
  combust: ['अस्त', 'Combust'], retro: ['वक्री', 'Retrograde'], state: ['स्थिति', 'State'], nakLord: ['नक्षत्र स्वामी', 'Star lord'], subLord: ['उप स्वामी', 'Sub lord'], lord: ['स्वामी', 'Lord'], lordIn: ['स्वामी का भाव', 'Lord in house'], cusp: ['भाव मध्य', 'Cusp'], bindu: ['बिंदु', 'Bindus'], total: ['कुल', 'Total'],
  varna: ['वर्ण', 'Varna'], yoni: ['योनि', 'Yoni'], tatva: ['तत्व', 'Element'], karana: ['करण', 'Karana'], ayan: ['अयनांश (लाहिड़ी)', 'Ayanamsa (Lahiri)'], naklord: ['नक्षत्र स्वामी', 'Nakshatra lord'], lagnalord: ['लग्न स्वामी', 'Lagna lord'], sunset: ['सूर्यास्त', 'Sunset'],
  avak: ['अवकहड़ा व पंचांग', 'Birth panchang and avakahada'], state2: ['ग्रहों का बल', 'Planet condition'], housesH: ['भाव', 'Houses'], avH: ['अष्टकवर्ग', 'Ashtakavarga'], avP: ['जिस राशि में 28 या अधिक बिंदु हों, वहाँ से ग्रह का गोचर अनुकूल माना जाता है।', 'Transits through signs with 28 or more bindus are considered favourable.'],
  chalitN: ['श्रीपति पद्धति। ग्रह अपने वास्तविक भाव में दिखाए हैं।', 'Sripati method. Planets are shown in the house they actually fall in.'],
  pratyH: ['चल रही प्रत्यंतर दशाएँ', 'Current pratyantar dashas'], yoginiH: ['योगिनी दशा', 'Yogini dasha'],
  yogaH: ['कुंडली के योग', 'Yogas in the chart'], noYoga: ['सूची के मुख्य योगों में से कोई नहीं बना।', 'None of the main yogas in our list is formed.'],
  ksH: ['कालसर्प योग', 'Kaal Sarp yoga'], ksNo: ['सातों ग्रह राहु-केतु के एक ओर नहीं हैं, इसलिए कालसर्प योग नहीं है।', 'The seven planets are not all on one side of Rahu and Ketu, so there is no Kaal Sarp yoga.'], ksYes: ['सातों ग्रह राहु-केतु के एक ओर हैं। राहु भाव {n} में होने से इसे {x} कालसर्प कहते हैं।', 'All seven planets lie on one side of Rahu and Ketu. With Rahu in house {n} it is called {x} Kaal Sarp.'],
  ssH: ['शनि की साढ़ेसाती', 'Saturn’s Sade Sati'], ssNow: ['अभी साढ़ेसाती चल रही है, जो {x} तक है।', 'Sade Sati is running now, until {x}.'], ssNext: ['अभी साढ़ेसाती नहीं है। अगली {x} से शुरू होगी।', 'There is no Sade Sati now. The next begins in {x}.'], ssNone: ['अभी साढ़ेसाती नहीं है।', 'There is no Sade Sati now.'], ssP: ['जब शनि जन्म राशि से 12वीं, पहली और दूसरी राशि में रहते हैं।', 'When Saturn moves through the 12th, 1st and 2nd signs from the birth Moon.'],
  dhNow: ['अभी शनि की ढैया चल रही है, जो {x} तक है।', 'Saturn’s Dhaiya is running now, until {x}.'],
  pdH: ['पितृ दोष के संकेत', 'Signs of Pitru dosh'], pdNo: ['सूर्य और नवम भाव पर राहु, केतु या शनि की वे स्थितियाँ नहीं हैं जिन्हें आम तौर पर पितृ दोष का संकेत माना जाता है।', 'The Sun and 9th house do not have the Rahu, Ketu or Saturn placements usually read as signs of Pitru dosh.'], pdYes: ['कई आचार्य इन स्थितियों को पितृ दोष का संकेत मानते हैं। अंतिम निर्णय गुरु जी पूरी कुंडली देखकर करेंगे।', 'Many acharyas read these placements as signs of Pitru dosh. Guru ji decides after seeing the whole chart.'],
  pd: { sunNode: ['सूर्य के साथ {p}', 'The Sun is with {p}'], node9: ['नवम भाव में {p}', '{p} is in the 9th house'], lord9: ['नवम भाव के स्वामी {q} के साथ {p}', '{q}, lord of the 9th house, is with {p}'], sunSaturn: ['सूर्य के साथ शनि', 'The Sun is with Saturn'] },
  gemH: ['रत्न', 'Gemstones'], gemP: ['पारंपरिक नियम से लग्न, पंचम और नवम भाव के स्वामियों के रत्न। कोई भी रत्न गुरु जी से पूछे बिना न पहनें।', 'By the traditional rule, the stones of the lords of the 1st, 5th and 9th houses. Do not wear any stone without asking Guru ji.'], gemL: [['जीवन रत्न', 'Life stone'], ['विद्या व संतान', 'Learning and children'], ['भाग्य रत्न', 'Fortune stone']],
  lagnaPh: ['लग्न फल', 'Lagna reading'], moonPh: ['चंद्र राशि फल', 'Moon sign reading'], planetPh: ['भावों में ग्रहों का फल', 'Planets in houses'], inHouse: ['भाव', 'house'],
  disclaimer: ['ये उत्तर ज्योतिष के पारंपरिक नियमों से अपने आप बनते हैं और केवल मार्गदर्शन हैं। स्वास्थ्य, धन या कानूनी निर्णय के लिए संबंधित विशेषज्ञ से मिलें।', 'These answers are generated from traditional rules of astrology and are for guidance only. For health, money or legal decisions, see a qualified professional.'],
  askGuru: ['यह प्रश्न गुरु जी से पूछें', 'Ask Guru ji this question'], why: ['कुंडली में आधार', 'Basis in the chart'], when: ['अनुकूल मानी जाने वाली दशाएँ', 'Periods considered favourable'], full: ['पूरी रिपोर्ट / PDF', 'Full report / PDF'], savePdf: ['PDF सेव या प्रिंट करें', 'Save PDF or print'], backK: ['कुंडली पर लौटें', 'Back to the kundli'],
  l1: ['{h} भाव में {s} राशि है। इसके स्वामी {l} भाव {n} में हैं ({d})।', 'The {h} house is in {s}. Its lord {l} is in house {n} ({d}).'], l2: ['इस भाव में {x} हैं।', '{x} in this house.'], l3: ['इस भाव में कोई ग्रह नहीं है, इसलिए फल मुख्य रूप से स्वामी से देखा जाता है।', 'No planet sits here, so the lord carries the result.'], l4: ['गुरु की दृष्टि इस भाव पर है, जो शुभ मानी जाती है।', 'Jupiter aspects this house, which is considered auspicious.'], l5: ['शनि की दृष्टि है, इसलिए फल धैर्य से मिलता है।', 'Saturn aspects it, so results come with patience.']
};
const ORD = [['पहले', '1st'], ['दूसरे', '2nd'], ['तीसरे', '3rd'], ['चौथे', '4th'], ['पाँचवें', '5th'], ['छठे', '6th'], ['सातवें', '7th'], ['आठवें', '8th'], ['नौवें', '9th'], ['दसवें', '10th'], ['ग्यारहवें', '11th'], ['बारहवें', '12th']];
const VARGA_NAME = { 1: ['लग्न', 'Lagna', 'पूरा जीवन और शरीर', 'Whole life and body'], 0: ['भाव चलित', 'Bhav Chalit', '', ''], M: ['चंद्र कुंडली', 'Moon chart', 'मन और गोचर', 'Mind and transits'], 2: ['होरा', 'Hora', 'धन', 'Wealth'], 3: ['द्रेष्काण', 'Drekkana', 'भाई-बहन', 'Siblings'], 4: ['चतुर्थांश', 'Chaturthamsa', 'संपत्ति और भाग्य', 'Property and fortune'], 7: ['सप्तांश', 'Saptamsa', 'संतान', 'Children'], 9: ['नवांश', 'Navamsa', 'विवाह और ग्रहों का बल', 'Marriage and planet strength'], 10: ['दशांश', 'Dasamsa', 'कर्म और करियर', 'Work and career'], 12: ['द्वादशांश', 'Dwadasamsa', 'माता-पिता', 'Parents'], 16: ['षोडशांश', 'Shodasamsa', 'वाहन और सुख', 'Vehicles and comforts'], 20: ['विंशांश', 'Vimsamsa', 'उपासना', 'Worship'], 24: ['चतुर्विंशांश', 'Chaturvimsamsa', 'विद्या', 'Learning'], 27: ['सप्तविंशांश', 'Saptavimsamsa', 'बल', 'Strengths'], 30: ['त्रिंशांश', 'Trimsamsa', 'कष्ट', 'Difficulties'], 40: ['खवेदांश', 'Khavedamsa', 'शुभ-अशुभ फल', 'Good and bad effects'], 45: ['अक्षवेदांश', 'Akshavedamsa', 'चरित्र', 'Character'], 60: ['षष्ट्यंश', 'Shashtyamsa', 'सभी विषय', 'All matters'] };
const YONI = 'अश्व|Horse,गज|Elephant,मेष|Sheep,सर्प|Serpent,सर्प|Serpent,श्वान|Dog,मार्जार|Cat,मेष|Sheep,मार्जार|Cat,मूषक|Rat,मूषक|Rat,गौ|Cow,महिष|Buffalo,व्याघ्र|Tiger,महिष|Buffalo,व्याघ्र|Tiger,मृग|Deer,मृग|Deer,श्वान|Dog,वानर|Monkey,नकुल|Mongoose,वानर|Monkey,सिंह|Lion,अश्व|Horse,सिंह|Lion,गौ|Cow,गज|Elephant'.split(',').map(x => x.split('|'));
const VARNA = [['क्षत्रिय', 'Kshatriya'], ['वैश्य', 'Vaishya'], ['शूद्र', 'Shudra'], ['ब्राह्मण', 'Brahmin']];   // by sign % 4
const TATVA = [['अग्नि', 'Fire'], ['पृथ्वी', 'Earth'], ['वायु', 'Air'], ['जल', 'Water']];
const KARANA = [['बव', 'Bava'], ['बालव', 'Balava'], ['कौलव', 'Kaulava'], ['तैतिल', 'Taitila'], ['गर', 'Gara'], ['वणिज', 'Vanija'], ['विष्टि (भद्रा)', 'Vishti (Bhadra)'], ['शकुनि', 'Shakuni'], ['चतुष्पद', 'Chatushpada'], ['नाग', 'Naga'], ['किंस्तुघ्न', 'Kimstughna']];
const YOGINI_NAME = [['मंगला', 'Mangala'], ['पिंगला', 'Pingala'], ['धान्या', 'Dhanya'], ['भ्रामरी', 'Bhramari'], ['भद्रिका', 'Bhadrika'], ['उल्का', 'Ulka'], ['सिद्धा', 'Siddha'], ['संकटा', 'Sankata']];
const KAALSARP = [['अनंत', 'Anant'], ['कुलिक', 'Kulik'], ['वासुकि', 'Vasuki'], ['शंखपाल', 'Shankhpal'], ['पद्म', 'Padma'], ['महापद्म', 'Mahapadma'], ['तक्षक', 'Takshak'], ['कर्कोटक', 'Karkotak'], ['शंखचूड़', 'Shankhachud'], ['घातक', 'Ghatak'], ['विषधर', 'Vishdhar'], ['शेषनाग', 'Sheshnag']];
const GEM = { Sun: ['माणिक्य', 'Ruby'], Moon: ['मोती', 'Pearl'], Mars: ['मूँगा', 'Red coral'], Mercury: ['पन्ना', 'Emerald'], Jupiter: ['पुखराज', 'Yellow sapphire'], Venus: ['हीरा या ओपल', 'Diamond or opal'], Saturn: ['नीलम', 'Blue sapphire'] };
const YOGA_TEXT = {
  gajakesari: ['गजकेसरी योग', 'Gajakesari yoga', 'चंद्र से केंद्र में गुरु। मान-सम्मान, समझ और लोगों का साथ देता है।', 'Jupiter in a kendra from the Moon. Gives respect, good sense and people’s support.'],
  budhaditya: ['बुधादित्य योग', 'Budhaditya yoga', 'सूर्य और बुध एक राशि में। बुद्धि, वाणी और काम की कुशलता बढ़ाता है।', 'Sun and Mercury in one sign. Sharpens intellect, speech and skill at work.'],
  chandramangal: ['चंद्र-मंगल योग', 'Chandra Mangal yoga', 'चंद्र और मंगल एक राशि में। कमाने का साहस देता है, मन को तेज़ रखता है।', 'Moon and Mars in one sign. Gives drive to earn and a quick temper to manage.'],
  ruchaka: ['रुचक योग', 'Ruchaka yoga', 'केंद्र में बली मंगल, पंच महापुरुष योग। साहस और नेतृत्व।', 'Strong Mars in a kendra, a Pancha Mahapurusha yoga. Courage and leadership.'],
  bhadra: ['भद्र योग', 'Bhadra yoga', 'केंद्र में बली बुध, पंच महापुरुष योग। विद्या, वाणी और व्यापार बुद्धि।', 'Strong Mercury in a kendra, a Pancha Mahapurusha yoga. Learning, speech and business sense.'],
  hamsa: ['हंस योग', 'Hamsa yoga', 'केंद्र में बली गुरु, पंच महापुरुष योग। धर्म, ज्ञान और आदर।', 'Strong Jupiter in a kendra, a Pancha Mahapurusha yoga. Dharma, wisdom and respect.'],
  malavya: ['मालव्य योग', 'Malavya yoga', 'केंद्र में बली शुक्र, पंच महापुरुष योग। सुख, कला और अच्छा दांपत्य।', 'Strong Venus in a kendra, a Pancha Mahapurusha yoga. Comfort, art and a happy marriage.'],
  shasha: ['शश योग', 'Shasha yoga', 'केंद्र में बली शनि, पंच महापुरुष योग। अनुशासन, अधिकार और स्थायी सफलता।', 'Strong Saturn in a kendra, a Pancha Mahapurusha yoga. Discipline, authority and lasting success.'],
  sunapha: ['सुनफा योग', 'Sunapha yoga', 'चंद्र से दूसरे भाव में ग्रह। अपनी मेहनत से धन और नाम।', 'A planet in the 2nd from the Moon. Wealth and name through one’s own effort.'],
  anapha: ['अनफा योग', 'Anapha yoga', 'चंद्र से बारहवें भाव में ग्रह। अच्छा स्वभाव और स्वास्थ्य।', 'A planet in the 12th from the Moon. Good nature and health.'],
  durudhara: ['दुरुधरा योग', 'Durudhara yoga', 'चंद्र के दोनों ओर ग्रह। साधन, वाहन और उदारता।', 'Planets on both sides of the Moon. Means, vehicles and generosity.'],
  kemadruma: ['केमद्रुम योग', 'Kemadruma yoga', 'चंद्र के आसपास और केंद्र में ग्रह नहीं। मन अकेलापन महसूस कर सकता है। चंद्र और शिव की उपासना बताई जाती है।', 'No planets beside or in a kendra from the Moon. The mind may feel alone; worship of Chandra and Shiva is advised.'],
  raja: ['राजयोग', 'Raja yoga', 'केंद्र और त्रिकोण के स्वामी एक साथ। पद और उन्नति के अवसर।', 'Lords of a kendra and a trikona together. Chances of position and progress.'],
  yogakaraka: ['योगकारक ग्रह', 'Yogakaraka planet', 'यह एक ही ग्रह केंद्र और त्रिकोण दोनों का स्वामी है। इसकी दशा उन्नति देने वाली मानी जाती है।', 'This one planet rules both a kendra and a trikona. Its dasha is considered to bring progress.'],
  dhana: ['धन योग', 'Dhana yoga', 'धन और लाभ भाव के स्वामियों का संबंध। आय और बचत के लिए अच्छा।', 'The lords of wealth and gains are linked. Good for income and savings.'],
  vipreet: ['विपरीत राजयोग', 'Vipreet Raja yoga', '6, 8 या 12 के स्वामी इन्हीं भावों में। कठिनाई के बाद लाभ।', 'Lords of 6, 8 or 12 placed in these houses. Gain after difficulty.'],
  neechabhanga: ['नीचभंग', 'Neecha Bhanga', 'नीच ग्रह का दोष कम होता है। संघर्ष के बाद सफलता।', 'The weakness of a debilitated planet is reduced. Success after struggle.'],
  guruchandal: ['गुरु चांडाल योग', 'Guru Chandal yoga', 'गुरु के साथ राहु या केतु। निर्णय में सही सलाह ज़रूरी है।', 'Jupiter with Rahu or Ketu. Good counsel matters in decisions.'],
  grahan: ['ग्रहण योग', 'Grahan yoga', 'सूर्य या चंद्र के साथ राहु या केतु। मन या आत्मविश्वास पर असर माना जाता है, इसके लिए जप और दान बताए जाते हैं।', 'Sun or Moon with Rahu or Ketu. Said to affect mind or confidence; japa and daan are advised.']
};
const LAGNA_TEXT = [
  ['साहसी, सीधे बोलने वाले और जल्दी शुरुआत करने वाले। नेतृत्व का गुण होता है। जल्दबाज़ी और क्रोध पर नियंत्रण रखें।', 'Bold, direct and quick to start things. Natural leaders. Watch haste and anger.'],
  ['धैर्यवान, भरोसेमंद और सुख-सुविधा पसंद करने वाले। धीरे पर टिकाऊ काम करते हैं। ज़िद कम रखें।', 'Patient, dependable and fond of comfort. Work slowly but lastingly. Soften stubbornness.'],
  ['बातचीत में कुशल, जिज्ञासु और कई काम एक साथ करने वाले। मन को एक दिशा में रखने से सफलता मिलती है।', 'Good with words, curious and able to do many things. Success comes from staying with one direction.'],
  ['भावुक, परिवार से जुड़े और देखभाल करने वाले। याददाश्त अच्छी होती है। मन के उतार-चढ़ाव सँभालें।', 'Emotional, close to family and caring. Good memory. Take care of changing moods.'],
  ['आत्मविश्वासी, उदार और सम्मान चाहने वाले। बड़े काम सँभाल लेते हैं। अहंकार से बचें।', 'Confident, generous and drawn to respect. Can carry big responsibilities. Avoid pride.'],
  ['बारीकी से काम करने वाले, व्यवस्थित और विश्लेषण में तेज़। चिंता और अधिक आलोचना से बचें।', 'Careful, organised and analytical. Avoid worry and too much criticism.'],
  ['संतुलित, मिलनसार और न्यायप्रिय। साझेदारी में अच्छा करते हैं। निर्णय टालने की आदत छोड़ें।', 'Balanced, friendly and fair. Do well in partnership. Avoid putting off decisions.'],
  ['गहरे, दृढ़ और रहस्य रखने वाले। मुश्किल से उबरने की शक्ति होती है। मन में बात न दबाएँ।', 'Deep, determined and private. Strong at recovering from trouble. Do not hold things inside.'],
  ['आशावादी, धार्मिक और ज्ञान के प्रेमी। यात्रा और शिक्षण पसंद होते हैं। वादे सोचकर करें।', 'Hopeful, religious and fond of knowledge. Enjoy travel and teaching. Promise with care.'],
  ['मेहनती, अनुशासित और लक्ष्य पर टिके रहने वाले। सफलता समय के साथ बढ़ती है। आराम भी ज़रूरी है।', 'Hard-working, disciplined and steady towards goals. Success grows with time. Rest matters too.'],
  ['स्वतंत्र सोच वाले, समाज से जुड़े और नए विचारों के धनी। अपनों को भी समय दें।', 'Independent thinkers, socially minded and full of new ideas. Give time to loved ones too.'],
  ['दयालु, कल्पनाशील और आध्यात्मिक। दूसरों की मदद करते हैं। स्पष्ट सीमाएँ रखना सीखें।', 'Kind, imaginative and spiritual. Helpful to others. Learn to set clear limits.']
];
const MOON_TEXT = [
  ['मन तेज़ और उत्साही रहता है। जल्दी निर्णय लेते हैं और जल्दी ही शांत भी हो जाते हैं।', 'A quick, eager mind. Decides fast and calms down just as fast.'],
  ['मन स्थिर और स्नेही रहता है। चंद्र यहाँ उच्च होते हैं, इसलिए भावनात्मक संतुलन अच्छा माना जाता है।', 'A steady, affectionate mind. The Moon is exalted here, so emotional balance is considered good.'],
  ['मन हमेशा कुछ नया जानना चाहता है। बात करने से मन हल्का होता है।', 'The mind always wants something new. Talking things over brings relief.'],
  ['मन कोमल और माँ व घर से जुड़ा रहता है। अपनापन सबसे बड़ी शक्ति है।', 'A tender mind tied to mother and home. Belonging is the greatest strength.'],
  ['मन उदार और स्वाभिमानी रहता है। प्रशंसा से उत्साह बढ़ता है।', 'A generous, proud mind. Appreciation lifts the spirits.'],
  ['मन व्यावहारिक और विश्लेषण करने वाला रहता है। छोटी बातों की चिंता कम करें।', 'A practical, analysing mind. Worry less about small things.'],
  ['मन को शांति और सामंजस्य चाहिए। अच्छे संबंध मन को स्थिर रखते हैं।', 'The mind seeks peace and harmony. Good relationships keep it steady.'],
  ['भावनाएँ गहरी होती हैं और आसानी से दिखती नहीं। ध्यान और भक्ति से मन शांत होता है।', 'Feelings run deep and are not easily shown. Meditation and devotion calm the mind.'],
  ['मन आशावादी और धर्म में रुचि रखने वाला होता है। खुलापन पसंद होता है।', 'A hopeful mind drawn to dharma. Likes openness and space.'],
  ['मन गंभीर और ज़िम्मेदार रहता है। भावनाएँ बाँटने से बोझ हल्का होता है।', 'A serious, responsible mind. Sharing feelings lightens the load.'],
  ['मन स्वतंत्र और मानवता के लिए सोचने वाला होता है। मित्र बहुत महत्व रखते हैं।', 'An independent mind that thinks of others. Friends matter a great deal.'],
  ['मन संवेदनशील और भक्तिमय होता है। संगीत, सेवा और उपासना से शक्ति मिलती है।', 'A sensitive, devotional mind. Music, service and worship give strength.']
];
/* One line per house, 1 to 12: Hindi | English */
const L = s => s.trim().split('\n').map(x => x.split(' | '));
const PLANET_HOUSE = {
  Sun: L(`आत्मविश्वास और नेतृत्व देता है। अहंकार से बचें। | Gives confidence and leadership. Guard against ego.
परिवार और धन में ज़िम्मेदारी देता है। वाणी मधुर रखें। | Brings responsibility for family and money. Keep speech gentle.
साहस और पराक्रम बढ़ाता है। अपने प्रयास से सफलता। | Increases courage. Success through your own effort.
घर और माता के विषय में ध्यान चाहता है। सरकारी संपत्ति से लाभ संभव। | Home and mother need attention. Gain through official property is possible.
बुद्धि तेज़ और संतान पर गर्व। शिक्षा में मान। | A bright mind and pride in children. Honour in studies.
विरोधियों पर विजय और सेवा कार्य में सफलता। | Victory over opponents and success in service.
जीवनसाथी स्वाभिमानी हो सकते हैं। संबंध में बराबरी रखें। | The partner may be proud. Keep the relationship equal.
शोध और गहरी समझ देता है। दिनचर्या नियमित रखें। | Gives research ability and insight. Keep a regular routine.
धर्म, पिता और भाग्य के लिए महत्वपूर्ण। तीर्थ और दान शुभ। | Important for dharma, father and fortune. Pilgrimage and daan are auspicious.
करियर में अधिकार और पहचान देता है। यह सूर्य का बली स्थान है। | Gives authority and recognition at work. The Sun is strong here.
आय और प्रभावशाली मित्र देता है। | Gives income and influential friends.
विदेश, सेवा और अध्यात्म की ओर ले जाता है। खर्च पर ध्यान रखें। | Leads towards foreign places, service and spirituality. Watch expenses.`),
  Moon: L(`कोमल स्वभाव और लोगों में प्रियता देता है। | Gives a gentle nature and popularity.
परिवार से स्नेह और धन का आना-जाना। | Affection for family; money comes and goes.
कल्पनाशील लेखन और भाई-बहनों से लगाव। | Imaginative expression and closeness to siblings.
माता, घर और वाहन का सुख देता है। | Gives happiness from mother, home and vehicles.
रचनात्मक बुद्धि और संतान से प्रेम। | A creative mind and love for children.
सेवा का भाव देता है। मन और पेट का ध्यान रखें। | Gives a spirit of service. Take care of mind and digestion.
स्नेही जीवनसाथी और साझेदारी में लाभ। | An affectionate partner and gain in partnership.
गहरी भावनाएँ और अंतर्ज्ञान देता है। ध्यान लाभकारी। | Gives deep feelings and intuition. Meditation helps.
धार्मिक मन, यात्रा और माता का आशीर्वाद। | A religious mind, travel and mother’s blessings.
जनता से जुड़ा काम और बदलते पद। | Work with the public and changing roles.
आय, मित्र और इच्छाओं की पूर्ति। | Income, friends and fulfilled wishes.
एकांत और अध्यात्म प्रिय। नींद और खर्च पर ध्यान दें। | Fond of solitude and spirituality. Mind sleep and expenses.`),
  Mars: L(`ऊर्जा और साहस देता है। क्रोध और चोट से सावधान रहें। | Gives energy and courage. Be careful with anger and injury.
कमाने की लगन देता है। वाणी में कठोरता से बचें। | Gives drive to earn. Avoid harsh speech.
पराक्रम का बली स्थान। खेल और साहस के काम में सफलता। | A strong place for valour. Success in sport and bold work.
भूमि और मकान से लाभ संभव। घर में शांति बनाए रखें। | Gain from land and house is possible. Keep peace at home.
तेज़ बुद्धि और तकनीकी शिक्षा। संतान के साथ धैर्य रखें। | Quick mind and technical study. Be patient with children.
शत्रुओं और प्रतियोगिता में विजय। | Victory over rivals and in competition.
संबंध में जोश देता है। विवाह से पहले मंगल का विचार कराएँ। | Brings intensity to relationships. Have Mars considered before marriage.
शोध और संकट में धैर्य देता है। वाहन सावधानी से चलाएँ। | Gives research ability and nerve in crisis. Drive carefully.
धर्म के लिए दृढ़ता। पिता से मतभेद सँभालें। | Firmness in dharma. Handle differences with father.
करियर में ऊँची सफलता। मंगल यहाँ दिग्बली होता है। | High achievement at work. Mars has directional strength here.
मेहनत से अच्छी आय और संपत्ति। | Good income and property through effort.
विदेश या एकांत में काम। छिपे खर्च और विवाद से बचें। | Work abroad or in solitude. Avoid hidden expenses and disputes.`),
  Mercury: L(`बुद्धिमान, हँसमुख और बोलने में कुशल बनाता है। | Makes one clever, cheerful and well spoken.
वाणी और हिसाब से धन। | Wealth through speech and accounts.
लेखन, संचार और व्यापार में कुशलता। | Skill in writing, communication and trade.
अच्छी शिक्षा और सुखी घर। | Good education and a pleasant home.
तेज़ बुद्धि, सलाह और रचनात्मक काम में सफलता। | Sharp intellect; success in advice and creative work.
तर्क में कुशल। लेखा, कानून या चिकित्सा में रुचि। | Good at reasoning. Interest in accounts, law or medicine.
समझदार जीवनसाथी और व्यापारिक साझेदारी। | A sensible partner and business partnerships.
शोध, बीमा या गूढ़ विद्या में रुचि। | Interest in research, insurance or hidden knowledge.
शास्त्र, शिक्षा और लेखन से भाग्य। | Fortune through scriptures, teaching and writing.
व्यापार, संचार या लेखा में करियर। | Career in business, communication or accounts.
कई स्रोतों से आय और बुद्धिमान मित्र। | Income from several sources and clever friends.
कल्पना और विदेश से काम। निर्णय लिखकर लें। | Imagination and foreign work. Put decisions in writing.`),
  Jupiter: L(`ज्ञान, अच्छा स्वभाव और सम्मान देता है। गुरु यहाँ दिग्बली होता है। | Gives wisdom, good nature and respect. Jupiter has directional strength here.
धन, मधुर वाणी और परिवार का सुख। | Wealth, sweet speech and family happiness.
भाई-बहनों से सहयोग और उपदेश देने की क्षमता। | Support from siblings and ability to teach.
घर, माता और शिक्षा का सुख। | Happiness from home, mother and education.
विद्या, संतान और मंत्र सिद्धि के लिए शुभ। | Auspicious for learning, children and mantra.
सेवा से सम्मान। खानपान में संयम रखें। | Respect through service. Be moderate with food.
सदाचारी जीवनसाथी और विवाह के बाद उन्नति। | A virtuous partner and progress after marriage.
गूढ़ ज्ञान और विरासत से लाभ संभव। | Deep knowledge and possible gain from inheritance.
धर्म, भाग्य और गुरु कृपा का श्रेष्ठ स्थान। | An excellent place for dharma, fortune and a guru’s grace.
सम्मानित पद। शिक्षा, सलाह या न्याय में करियर। | A respected position. Career in teaching, advice or justice.
अच्छी आय और बड़े लोगों का साथ। | Good income and support of elders.
दान, अध्यात्म और मोक्ष की ओर रुचि। | Inclined to charity, spirituality and moksha.`),
  Venus: L(`आकर्षक व्यक्तित्व और कला में रुचि। | An attractive personality and interest in art.
धन, स्वादिष्ट भोजन और मीठी वाणी। | Wealth, good food and sweet speech.
कला, मीडिया और भाई-बहनों से स्नेह। | Art, media and affection for siblings.
सुंदर घर और वाहन का सुख। शुक्र यहाँ दिग्बली होता है। | A beautiful home and vehicles. Venus has directional strength here.
प्रेम, कला और संतान का सुख। | Love, art and happiness from children.
सेवा में रुचि। संबंध और स्वास्थ्य में संयम रखें। | Interest in service. Be moderate in relationships and health.
सुखी दांपत्य और साझेदारी से लाभ। | A happy marriage and gain from partnership.
जीवनसाथी से धन संभव। संबंध में विश्वास बनाए रखें। | Money through the partner is possible. Keep trust in relationships.
भाग्य, यात्रा और धर्म में श्रद्धा। | Fortune, travel and faith in dharma.
कला, सौंदर्य या आतिथ्य से जुड़ा करियर। | Career linked to art, beauty or hospitality.
आय, मित्र और सुख-सुविधा में वृद्धि। | Growth in income, friends and comforts.
विदेश और निजी सुख। विलास के खर्च पर ध्यान दें। | Foreign places and private pleasures. Watch luxury spending.`),
  Saturn: L(`गंभीर और मेहनती बनाता है। सफलता समय से मिलती है। | Makes one serious and hard-working. Success comes with time.
धन धीरे-धीरे जुड़ता है। बोलने में संयम रखें। | Wealth builds slowly. Speak with restraint.
धैर्य और दृढ़ साहस। यह शनि के लिए अच्छा स्थान है। | Patience and steady courage. A good place for Saturn.
घर के सुख में देरी संभव। माता की सेवा शुभ। | Comfort at home may take time. Serving one’s mother is auspicious.
गहरी पढ़ाई और संतान के विषय में धैर्य। | Deep study, and patience in matters of children.
विरोधियों पर विजय और नौकरी में स्थिरता। | Victory over opponents and stability in a job.
परिपक्व जीवनसाथी। विवाह में देरी संभव, पर संबंध टिकाऊ। शनि यहाँ दिग्बली होता है। | A mature partner. Marriage may be delayed but lasting. Saturn has directional strength here.
सहनशक्ति और शोध में गहराई। दिनचर्या नियमित रखें। | Endurance and depth in research. Keep a regular routine.
धर्म में अनुशासन। भाग्य मेहनत के बाद साथ देता है। | Discipline in dharma. Fortune follows effort.
करियर में मेहनत से ऊँचा और स्थायी पद। | A high and lasting position through hard work.
स्थायी आय और दीर्घकालिक लाभ। | Steady income and long-term gains.
एकांत, सेवा और विदेश से संबंध। खर्च की योजना बनाएँ। | Solitude, service and foreign links. Plan expenses.`),
  Rahu: L(`अलग पहचान और महत्वाकांक्षा देता है। भ्रम से बचें। | Gives a distinct identity and ambition. Avoid confusion.
धन की तीव्र इच्छा। वाणी और खानपान में सावधानी रखें। | A strong wish for wealth. Take care with speech and food.
साहस, तकनीक और मीडिया में सफलता। | Success through courage, technology and media.
घर या स्थान बदलने के योग। माता का ध्यान रखें। | Changes of home or place. Look after your mother.
अलग सोच और नई विद्या। सट्टे से बचें। | Unusual thinking and new subjects. Avoid speculation.
विरोधियों पर विजय। यह राहु के लिए अच्छा स्थान है। | Victory over opponents. A good place for Rahu.
अलग पृष्ठभूमि के जीवनसाथी संभव। साझेदारी लिखित रखें। | A partner of different background is possible. Keep partnerships in writing.
गूढ़ विषय और अचानक बदलाव। जोखिम से बचें। | Hidden subjects and sudden change. Avoid risk.
परंपरा से अलग सोच और दूर की यात्रा। पितरों का स्मरण शुभ। | Unconventional belief and long travel. Remembering ancestors is auspicious.
करियर में तेज़ उन्नति और प्रसिद्धि की इच्छा। | Fast rise at work and desire for fame.
बड़े लाभ और व्यापक संपर्क। | Large gains and wide contacts.
विदेश से लाभ। नींद और छिपे खर्च पर ध्यान दें। | Gain from abroad. Mind sleep and hidden expenses.`),
  Ketu: L(`अंतर्मुखी और आध्यात्मिक स्वभाव। | An inward and spiritual nature.
धन से वैराग्य और सीधी वाणी। बचत की आदत बनाएँ। | Detachment from wealth and blunt speech. Build a saving habit.
साहस और अलग रास्ता चुनने की शक्ति। | Courage and strength to choose a different path.
घर से दूर रहने के योग। मन की शांति के लिए पूजा करें। | May live away from home. Worship for peace of mind.
मंत्र और गूढ़ विद्या में रुचि। | Interest in mantra and hidden knowledge.
रोग और शत्रु से लड़ने की शक्ति। | Strength to overcome illness and enemies.
संबंध में वैराग्य। जीवनसाथी से खुलकर बात करें। | Detachment in relationships. Talk openly with your partner.
गहरा अंतर्ज्ञान और शोध। | Deep intuition and research.
तीर्थ और अध्यात्म से भाग्य। पितरों का स्मरण शुभ। | Fortune through pilgrimage and spirituality. Remembering ancestors is auspicious.
काम में बदलाव और सेवा भाव। | Changes in work and a spirit of service.
कम इच्छा, फिर भी अचानक लाभ। | Few desires, yet sudden gains.
मोक्ष और ध्यान का श्रेष्ठ स्थान। | An excellent place for moksha and meditation.`)
};
const FIELD = { Sun: ['सरकारी सेवा, प्रशासन, चिकित्सा', 'government service, administration, medicine'], Moon: ['जनसेवा, खानपान, यात्रा, देखभाल', 'public service, food, travel, care'], Mars: ['सेना, पुलिस, इंजीनियरिंग, भूमि', 'army, police, engineering, land'], Mercury: ['व्यापार, लेखा, लेखन, आईटी', 'business, accounts, writing, IT'], Jupiter: ['शिक्षा, कानून, बैंक, सलाह, धर्म', 'teaching, law, banking, advice, religion'], Venus: ['कला, फ़ैशन, होटल, मीडिया', 'art, fashion, hotels, media'], Saturn: ['उद्योग, निर्माण, तेल-लोहा, न्याय, सेवा', 'industry, construction, oil and metal, justice, service'] };
/* key: [question hi, question en, house, karaka, extra window planets/houses, minimum age, verdicts from weak to strong] */
const QUESTIONS = [
  { k: 'marriage', q: ['विवाह कब होगा और दांपत्य कैसा रहेगा?', 'When will I marry and how will married life be?'], h: 7, kar: 'Venus', also: [2, 11], age: 21, v: [['विवाह में देरी या समझ बनाने में समय लग सकता है। धैर्य और सही मिलान से संबंध अच्छा चलता है।', 'Marriage may take time, or need effort to settle. Patience and proper matching help it go well.'], ['दांपत्य के लिए सामान्य रूप से अच्छे योग हैं। आपसी बातचीत से संबंध मज़बूत रहेगा।', 'The chart is generally good for married life. Open talk keeps it strong.'], ['विवाह और दांपत्य सुख के योग मज़बूत हैं।', 'The signs for marriage and a happy married life are strong.']] },
  { k: 'love', q: ['क्या प्रेम विवाह के योग हैं?', 'Is a love marriage indicated?'], special: 'love' },
  { k: 'career', q: ['मेरे लिए कौन सा करियर अच्छा रहेगा?', 'Which career suits me?'], h: 10, kar: 'Saturn', also: [6, 11], age: 21, field: true, v: [['करियर में बदलाव या शुरुआती संघर्ष हो सकता है। कौशल बढ़ाते रहने से स्थिति बनती है।', 'There may be changes or early struggle at work. Building skills brings stability.'], ['करियर में मेहनत के अनुसार स्थिर उन्नति के योग हैं।', 'Steady progress at work in line with effort.'], ['करियर में पद और सम्मान के मज़बूत योग हैं।', 'Strong signs of position and respect at work.']] },
  { k: 'job', q: ['नौकरी अच्छी रहेगी या व्यापार?', 'Is a job or a business better for me?'], special: 'job' },
  { k: 'money', q: ['धन की स्थिति कैसी रहेगी?', 'How will my finances be?'], h: 2, kar: 'Jupiter', also: [11], age: 18, v: [['धन रुक-रुक कर आ सकता है। बचत की योजना और उधार से दूरी ज़रूरी है।', 'Money may come unevenly. Plan savings and avoid debt.'], ['आय ठीक रहने के योग हैं। नियमित बचत से स्थिति मज़बूत होगी।', 'Income looks fair. Regular saving will strengthen it.'], ['धन संचय के अच्छे योग हैं।', 'Good signs for building wealth.']] },
  { k: 'children', q: ['संतान सुख कैसा रहेगा?', 'What does the chart say about children?'], h: 5, kar: 'Jupiter', also: [9], age: 22, v: [['संतान के विषय में धैर्य की ज़रूरत हो सकती है। गुरु जी से पूजा का विचार करें और चिकित्सक की सलाह भी लें।', 'Patience may be needed about children. Ask Guru ji about a pooja, and also take a doctor’s advice.'], ['संतान सुख के सामान्य रूप से अच्छे योग हैं।', 'Generally good signs for happiness from children.'], ['संतान सुख के मज़बूत योग हैं।', 'Strong signs for happiness from children.']] },
  { k: 'study', q: ['पढ़ाई और परीक्षा में सफलता मिलेगी?', 'Will I succeed in studies and exams?'], h: 5, kar: 'Mercury', also: [4, 9], age: 5, v: [['पढ़ाई में ध्यान बनाए रखने के लिए नियमित अभ्यास ज़रूरी है।', 'Regular practice is needed to keep focus on studies.'], ['मेहनत के अनुसार अच्छे परिणाम के योग हैं।', 'Good results in line with effort.'], ['विद्या और परीक्षा के लिए मज़बूत योग हैं।', 'Strong signs for learning and exams.']] },
  { k: 'home', q: ['अपना मकान या वाहन कब होगा?', 'When will I own a house or vehicle?'], h: 4, kar: 'Mars', also: [11], age: 21, v: [['संपत्ति बनने में समय लग सकता है। कागज़ अच्छी तरह जाँचकर ही निर्णय लें।', 'Property may take time. Check all papers well before deciding.'], ['योजना और बचत से मकान या वाहन के योग हैं।', 'A house or vehicle is indicated with planning and saving.'], ['मकान और वाहन सुख के मज़बूत योग हैं।', 'Strong signs for a house and vehicle.']] },
  { k: 'abroad', q: ['विदेश जाने के योग हैं?', 'Is travel abroad indicated?'], special: 'abroad' },
  { k: 'health', q: ['स्वास्थ्य के लिए किन बातों का ध्यान रखूँ?', 'What should I take care of in health?'], special: 'health' },
  { k: 'now', q: ['अभी मेरा समय कैसा चल रहा है?', 'How is my present period?'], special: 'now' },
  { k: 'pitru', q: ['क्या मेरी कुंडली में पितृ दोष है?', 'Does my kundli show Pitru dosh?'], special: 'pitru' },
  { k: 'gem', q: ['मुझे कौन सा रत्न पहनना चाहिए?', 'Which gemstone should I wear?'], special: 'gem' }
];
const QA = {
  loveYes: ['पंचम (प्रेम) और सप्तम (विवाह) भाव के स्वामियों {a} और {b} का संबंध बनता है। यह प्रेम विवाह का पारंपरिक संकेत है।', 'The lords of the 5th (love) and 7th (marriage), {a} and {b}, are linked. This is the traditional sign of a love marriage.'],
  loveVR: ['शुक्र और राहु एक साथ हैं या राहु सप्तम भाव में है। परंपरा से अलग या अपनी पसंद के विवाह का संकेत माना जाता है।', 'Venus is with Rahu, or Rahu is in the 7th. This is read as a sign of an unconventional or self-chosen marriage.'],
  loveNo: ['पंचम और सप्तम भाव के स्वामियों {a} और {b} का सीधा संबंध नहीं है। प्रेम विवाह का विशेष योग नहीं दिखता, परिवार की सहमति से विवाह अधिक अनुकूल है।', 'The lords of the 5th and 7th, {a} and {b}, are not directly linked. There is no special sign of a love marriage; one with family agreement looks more favourable.'],
  job: ['नौकरी (छठा भाव) के योग व्यापार (सातवाँ भाव) से मज़बूत हैं। नौकरी अधिक अनुकूल है।', 'The house of service (6th) is stronger than that of business (7th). A job looks more favourable.'], biz: ['व्यापार (सातवाँ भाव) के योग नौकरी (छठा भाव) से मज़बूत हैं। अनुभव लेकर अपना काम करना अनुकूल है।', 'The house of business (7th) is stronger than that of service (6th). Your own work, after gaining experience, looks favourable.'], both: ['नौकरी और व्यापार दोनों भाव बराबर बल के हैं। नौकरी से शुरुआत करके छोटा व्यापार जोड़ना सुरक्षित रास्ता है।', 'The houses of service and business are equally strong. Starting with a job and adding a small business is a safe path.'],
  abYes: ['विदेश या जन्म स्थान से दूर जाने के योग हैं: {x}।', 'Going abroad or far from the birthplace is indicated: {x}.'], abNo: ['विदेश यात्रा का विशेष योग नहीं दिखता। छोटी अवधि की यात्राएँ फिर भी संभव हैं।', 'There is no special sign of living abroad. Short trips are still possible.'],
  ab: { rahu: ['राहु भाव {n} में', 'Rahu in house {n}'], l12: ['बारहवें भाव के स्वामी भाव {n} में', 'the 12th lord in house {n}'], l9: ['नवम भाव के स्वामी बारहवें भाव में', 'the 9th lord in the 12th house'], l1: ['लग्न स्वामी बारहवें भाव में', 'the lagna lord in the 12th house'] },
  health: ['आपका लग्न {s} है। परंपरा में इस राशि से {b} का संबंध माना जाता है, इसलिए इनका विशेष ध्यान रखें। नियमित भोजन, नींद और व्यायाम रखें। कोई तकलीफ़ हो तो चिकित्सक को दिखाएँ, कुंडली से रोग की जाँच नहीं होती।', 'Your lagna is {s}. Tradition links this sign with {b}, so take extra care of these. Keep regular meals, sleep and exercise. See a doctor for any complaint; a kundli cannot diagnose illness.'],
  body: [['सिर और आँखें', 'the head and eyes'], ['गला और गर्दन', 'the throat and neck'], ['कंधे, हाथ और फेफड़े', 'the shoulders, arms and lungs'], ['छाती और पाचन', 'the chest and digestion'], ['हृदय और पीठ', 'the heart and back'], ['पेट और आँतें', 'the stomach and bowels'], ['कमर और गुर्दे', 'the lower back and kidneys'], ['मूत्र तंत्र', 'the urinary system'], ['जाँघें और यकृत', 'the thighs and liver'], ['घुटने, हड्डियाँ और त्वचा', 'the knees, bones and skin'], ['पिंडलियाँ और रक्त संचार', 'the calves and circulation'], ['पैर और नींद', 'the feet and sleep']],
  now: ['{x} तक {a} की महादशा में {b} की अंतर्दशा चल रही है।', 'You are in the {a} mahadasha and {b} antardasha until {x}.'],
  nowLord: ['{p} आपकी कुंडली में भाव {n} में हैं: ', '{p} is in house {n} of your chart: '],
  nowGood: ['कुल मिलाकर समय आगे बढ़ने के लिए अनुकूल माना जाएगा।', 'Overall the period would be considered good for moving ahead.'], nowMix: ['कुल मिलाकर समय मिला-जुला है। योजना से चलें तो लाभ होगा।', 'Overall the period is mixed. Moving with a plan will help.'], nowHard: ['कुल मिलाकर यह धैर्य और सावधानी का समय माना जाएगा। बड़े जोखिम से बचें।', 'Overall this would be considered a time for patience and care. Avoid big risks.'],
  field: ['दशम भाव के स्वामी {l} से जुड़े क्षेत्र: {f}।', 'Fields linked to the 10th lord {l}: {f}.'], poojaBtn: ['पितृ दोष शांति पूजा बुक करें', 'Book Pitru Dosh Shanti pooja']
};
