{
/* ===== محتوى إضافي: واجهة، مفردات، أسئلة، صح/خطأ، أمان ===== */
const U = (a, e, f) => ({ ar: a, en: e, fr: f });

window.LANGS = {
  ar: { name: 'العربية', dir: 'rtl', speech: 'ar-SA', flag: '🇪🇬' },
  en: { name: 'English', dir: 'ltr', speech: 'en-US', flag: '🇬🇧' },
  fr: { name: 'Français', dir: 'ltr', speech: 'fr-FR', flag: '🇫🇷' },
  de: { name: 'Deutsch', dir: 'ltr', speech: 'de-DE', flag: '🇩🇪', soon: true }
};

window.UI = {
  title: U('رحلة إلى مدن الظواهر الطبيعية', 'A Journey to the Cities of Natural Phenomena', 'Voyage vers les villes des phénomènes naturels'),
  stories: U('القصص', 'Stories', 'Histoires'),
  games: U('الألعاب', 'Games', 'Jeux'),
  words: U('الكلمات', 'Words', 'Mots'),
  trophies: U('الإنجازات', 'Achievements', 'Succès'),
  home: U('الرئيسية', 'Home', 'Accueil'),
  back: U('رجوع', 'Back', 'Retour'),
  play: U('استمع', 'Listen', 'Écouter'),
  pause: U('إيقاف', 'Pause', 'Pause'),
  next: U('التالي', 'Next', 'Suivant'),
  prev: U('السابق', 'Previous', 'Précédent'),
  intro: U('المقدمة', 'Introduction', 'Introduction'),
  chapter: U('الفصل', 'Chapter', 'Chapitre'),
  soon: U('قريبًا', 'Coming soon', 'Bientôt'),
  stars: U('نجوم', 'stars', 'étoiles'),
  score: U('النتيجة', 'Score', 'Score'),
  again: U('العب مرة أخرى', 'Play again', 'Rejouer'),
  great: U('أحسنت!', 'Well done!', 'Bravo !'),
  tryagain: U('حاول مرة أخرى', 'Try again', 'Réessaie'),
  correct: U('إجابة صحيحة!', 'Correct!', 'Correct !'),
  wrong: U('ليست هذه', 'Not quite', 'Pas tout à fait'),
  tap: U('اضغط على أي كلمة لتبدأ القراءة منها', 'Tap any word to start reading from it', 'Touche un mot pour lire à partir de là'),
  voiceDemo: U('صوت تجريبي من الجهاز', 'Device voice (demo)', 'Voix de l’appareil (démo)'),
  speed: U('السرعة', 'Speed', 'Vitesse'),
  learn: U('تعلّم', 'Learn', 'Apprendre'),
  practice: U('تدرّب', 'Practice', 'S’entraîner'),
  chooseWord: U('اختر الكلمة المناسبة للصورة', 'Pick the word that matches the picture', 'Choisis le mot qui correspond à l’image'),
  listenPick: U('اسمع ثم اختر الصورة', 'Listen, then pick the picture', 'Écoute, puis choisis l’image'),
  spell: U('رتّب الحروف لتكوّن الكلمة', 'Arrange the letters to make the word', 'Remets les lettres dans l’ordre'),
  learned: U('كلمة تعلّمتها', 'words learned', 'mots appris'),
  gotit: U('عرفتها ✓', 'I know it ✓', 'Je la connais ✓'),
  targetLang: U('اللغة التي أتعلمها', 'Language I’m learning', 'Langue que j’apprends'),
  read: U('قراءة واستماع', 'Reading & listening', 'Lecture & écoute'),
  gamesStars: U('الألعاب', 'Games', 'Jeux'),
  wordsStars: U('المفردات', 'Vocabulary', 'Vocabulaire'),
  honor: U('لوحة الشرف', 'Honor Board', 'Tableau d’honneur'),
  total: U('إنجازك الكلي', 'Your total progress', 'Ta progression totale'),
  rewardTitle: U('مكافأة الأبطال!', 'Heroes’ reward!', 'La récompense des héros !'),
  rewardText: U('أكملت كل شيء! انضم الآن إلى مجموعة نادي الفنان الصغير على تيليجرام.', 'You completed everything! Join the Little Artist Club group on Telegram.', 'Tu as tout terminé ! Rejoins le groupe du Club du Petit Artiste sur Telegram.'),
  rewardOpen: U('افتح مجموعة تيليجرام', 'Open the Telegram group', 'Ouvrir le groupe Telegram'),
  rewardLocked: U('أكمل 100٪ لتفتح المكافأة', 'Reach 100% to unlock the reward', 'Atteins 100 % pour débloquer la récompense'),
  level: U('المستوى', 'Level', 'Niveau'),
  rotate: U('أدر جهازك بالعرض', 'Please rotate your device', 'Tourne ton appareil en mode paysage'),
  tfTrue: U('صح', 'True', 'Vrai'),
  tfFalse: U('خطأ', 'False', 'Faux'),
  safe: U('آمن', 'Safe', 'Sûr'),
  unsafe: U('غير آمن', 'Unsafe', 'Dangereux'),
  found: U('وجدت', 'Found', 'Trouvé'),
  moves: U('حركات', 'Moves', 'Coups'),
  time: U('الوقت', 'Time', 'Temps'),
  ofText: U('من', 'of', 'sur'),
  lives: U('محاولات', 'Lives', 'Vies'),
  hearWord: U('اضغط لتسمع', 'Tap to hear', 'Touche pour écouter'),
  langLabel: U('اللغة', 'Language', 'Langue'),
  qaTitle: U('هل تعلم؟ سؤال وجواب', 'Did you know? Q & A', 'Le savais-tu ? Questions et réponses'),
  finished: U('أنهيت هذا الفصل', 'Chapter finished', 'Chapitre terminé'),
  start: U('ابدأ', 'Start', 'Commencer'),
  continue_: U('تابع', 'Continue', 'Continuer'),
  hello: U('أهلًا! أنا لانجو، دليلك في هذه الرحلة!', 'Hi! I’m Lango, your guide on this journey!', 'Salut ! Je suis Lango, ton guide pour ce voyage !'),
  pickGame: U('اختر لعبة وابدأ التحدي!', 'Pick a game and start the challenge!', 'Choisis un jeu et relève le défi !'),
  pickChapter: U('اختر فصلًا لنقرأه معًا', 'Choose a chapter to read together', 'Choisis un chapitre à lire ensemble'),
  german: U('الألمانية ستُضاف قريبًا', 'German is coming soon', 'L’allemand arrive bientôt')
};

/* ----- الألعاب ----- */
window.GAMES = [
  { id: 'match', emoji: '🧩', color: '#ff7a59', name: U('طابق الكلمة', 'Word Match', 'Associe les mots'), desc: U('صِل كل صورة بكلمتها', 'Match each picture with its word', 'Relie chaque image à son mot') },
  { id: 'memory', emoji: '🃏', color: '#6c5ce7', name: U('ذاكرة الظواهر', 'Memory Cards', 'Jeu de mémoire'), desc: U('اعثر على الأزواج المتطابقة', 'Find the matching pairs', 'Trouve les paires') },
  { id: 'quiz', emoji: '🧠', color: '#00b894', name: U('اختبر معلوماتك', 'Brain Quiz', 'Quiz malin'), desc: U('أسئلة من الكتاب', 'Questions from the book', 'Des questions du livre') },
  { id: 'diff', emoji: '🔍', color: '#0984e3', name: U('اكتشف الاختلافات', 'Spot the Differences', 'Trouve les différences'), desc: U('٥ اختلافات في كل صورة', '5 differences in each picture', '5 différences par image') },
  { id: 'scramble', emoji: '🔤', color: '#e17055', name: U('رتّب الحروف', 'Letter Scramble', 'Lettres mélangées'), desc: U('كوّن الكلمة من حروفها', 'Build the word from its letters', 'Reconstitue le mot') },
  { id: 'order', emoji: '🗺️', color: '#fdcb6e', name: U('ترتيب الرحلة', 'Journey Order', 'L’ordre du voyage'), desc: U('رتّب المدن كما زرناها', 'Put the cities in the order we visited', 'Remets les villes dans l’ordre') },
  { id: 'tf', emoji: '⚡', color: '#e84393', name: U('صح أم خطأ؟', 'True or False?', 'Vrai ou faux ?'), desc: U('قرّر بسرعة قبل أن ينتهي الوقت', 'Decide fast before time runs out', 'Décide vite avant la fin du temps') },
  { id: 'dodge', emoji: '🌩️', color: '#2d3436', name: U('اهرب من العاصفة', 'Storm Dash', 'Cours sous l’orage'), desc: U('تجنّب البرق والتقط النجوم', 'Dodge lightning, grab stars', 'Évite les éclairs, prends les étoiles') },
  { id: 'safety', emoji: '🛡️', color: '#00cec9', name: U('تصرّف بأمان', 'Stay Safe', 'Sois prudent'), desc: U('آمن أم غير آمن؟', 'Safe or unsafe?', 'Sûr ou dangereux ?') },
  { id: 'puzzle', emoji: '🖼️', color: '#a29bfe', name: U('أحجية الصورة', 'Slide Puzzle', 'Puzzle coulissant'), desc: U('أعد ترتيب رسمة الكتاب', 'Rebuild a picture from the book', 'Reconstitue une image du livre') }
];

/* ----- مفردات: [emoji, ar, en, fr] ----- */
window.VOCAB = [
  ['🌍', 'الأرض', 'Earth', 'la Terre'], ['☀️', 'الشمس', 'sun', 'le soleil'], ['🌙', 'القمر', 'moon', 'la lune'],
  ['☁️', 'سحابة', 'cloud', 'le nuage'], ['🌧️', 'مطر', 'rain', 'la pluie'], ['⛈️', 'عاصفة', 'storm', 'l’orage'],
  ['⚡', 'برق', 'lightning', 'l’éclair'], ['🥁', 'رعد', 'thunder', 'le tonnerre'], ['💨', 'رياح', 'wind', 'le vent'],
  ['🌪️', 'إعصار', 'tornado', 'la tornade'], ['🌊', 'موجة', 'wave', 'la vague'], ['🏚️', 'زلزال', 'earthquake', 'le séisme'],
  ['🌋', 'بركان', 'volcano', 'le volcan'], ['🔥', 'نار', 'fire', 'le feu'], ['🪨', 'صخرة', 'rock', 'le rocher'],
  ['⛰️', 'جبل', 'mountain', 'la montagne'], ['🏜️', 'صحراء', 'desert', 'le désert'], ['❄️', 'ثلج', 'snow', 'la neige'],
  ['🧊', 'جليد', 'ice', 'la glace'], ['💧', 'ماء', 'water', 'l’eau'], ['🌫️', 'ضباب', 'fog', 'le brouillard'],
  ['🌈', 'قوس قزح', 'rainbow', 'l’arc-en-ciel'], ['🌡️', 'حرارة', 'temperature', 'la température'], ['🌳', 'شجرة', 'tree', 'l’arbre'],
  ['🌸', 'زهرة', 'flower', 'la fleur'], ['🌿', 'عشب', 'grass', 'l’herbe'], ['🏖️', 'شاطئ', 'beach', 'la plage'],
  ['🐟', 'سمكة', 'fish', 'le poisson'], ['⛵', 'مركب', 'boat', 'le bateau'], ['🚌', 'حافلة', 'bus', 'le bus'],
  ['✈️', 'طائرة', 'plane', 'l’avion'], ['🚁', 'هليكوبتر', 'helicopter', 'l’hélicoptère'], ['🚗', 'سيارة', 'car', 'la voiture'],
  ['🏨', 'فندق', 'hotel', 'l’hôtel'], ['⛺', 'خيمة', 'tent', 'la tente'], ['🪁', 'طائرة ورقية', 'kite', 'le cerf-volant'],
  ['🥽', 'نظارة', 'goggles', 'les lunettes'], ['📱', 'هاتف', 'phone', 'le téléphone'], ['🔦', 'مصباح', 'flashlight', 'la lampe de poche'],
  ['🔋', 'بطارية', 'battery', 'la pile'], ['📻', 'راديو', 'radio', 'la radio'], ['🧯', 'طفاية حريق', 'fire extinguisher', 'l’extincteur'],
  ['🩹', 'إسعاف', 'first aid', 'les premiers secours'], ['🧳', 'حقيبة', 'suitcase', 'la valise'], ['🗺️', 'خريطة', 'map', 'la carte'],
  ['🏆', 'جائزة', 'prize', 'le prix'], ['📖', 'كتاب', 'book', 'le livre'], ['🧑‍🔬', 'عالِم', 'scientist', 'le scientifique'],
  ['🧪', 'تجربة', 'experiment', 'l’expérience'], ['👦', 'ولد', 'boy', 'le garçon'], ['👧', 'بنت', 'girl', 'la fille'],
  ['👨‍👩‍👧', 'عائلة', 'family', 'la famille'], ['🧑‍🤝‍🧑', 'صديق', 'friend', 'l’ami'], ['🏠', 'بيت', 'house', 'la maison'],
  ['🏫', 'مدرسة', 'school', 'l’école'], ['🏙️', 'مدينة', 'city', 'la ville'], ['🌷', 'حديقة', 'garden', 'le jardin'],
  ['🍇', 'عنب', 'grapes', 'le raisin'], ['🍦', 'آيس كريم', 'ice cream', 'la crème glacée'], ['🍽️', 'غداء', 'lunch', 'le déjeuner'],
  ['📏', 'مقياس', 'scale', 'l’échelle'], ['🪐', 'كوكب', 'planet', 'la planète'], ['🔆', 'طاقة', 'energy', 'l’énergie'],
  ['🏃', 'يجري', 'to run', 'courir'], ['😨', 'خوف', 'fear', 'la peur'], ['😊', 'فرح', 'joy', 'la joie'],
  ['😲', 'مفاجأة', 'surprise', 'la surprise'], ['🤝', 'تعاون', 'teamwork', 'la coopération'], ['🦸', 'شجاعة', 'courage', 'le courage'],
  ['🥵', 'حار', 'hot', 'chaud'], ['🥶', 'بارد', 'cold', 'froid'], ['🦾', 'قوي', 'strong', 'fort'],
  ['⚠️', 'خطر', 'danger', 'le danger'], ['🛡️', 'أمان', 'safety', 'la sécurité'], ['🚨', 'تحذير', 'warning', 'l’avertissement'],
  ['🆘', 'مساعدة', 'help', 'l’aide'], ['🐚', 'بحر', 'sea', 'la mer'], ['🏞️', 'نهر', 'river', 'la rivière'],
  ['🏝️', 'جزيرة', 'island', 'l’île'], ['⚓', 'ميناء', 'port', 'le port'], ['🧂', 'ملح', 'salt', 'le sel'],
  ['🌌', 'سماء', 'sky', 'le ciel'], ['⭐', 'نجمة', 'star', 'l’étoile'], ['♨️', 'حمم', 'lava', 'la lave'],
  ['🔔', 'إنذار', 'alarm', 'l’alarme'], ['🧱', 'جدار', 'wall', 'le mur'], ['🏢', 'مبنى', 'building', 'le bâtiment'],
  ['🌉', 'جسر', 'bridge', 'le pont'], ['🛣️', 'طريق', 'road', 'la route'], ['🐕', 'كلب', 'dog', 'le chien'],
  ['🐦', 'طائر', 'bird', 'l’oiseau'], ['🐪', 'جمل', 'camel', 'le chameau'], ['🐻‍❄️', 'دب قطبي', 'polar bear', 'l’ours polaire'],
  ['🐧', 'بطريق', 'penguin', 'le pingouin'], ['🌱', 'نبات', 'plant', 'la plante'], ['🌤️', 'طقس', 'weather', 'la météo'],
  ['🍂', 'خريف', 'autumn', 'l’automne'], ['⛄', 'شتاء', 'winter', 'l’hiver'], ['🌼', 'ربيع', 'spring', 'le printemps'],
  ['🌞', 'صيف', 'summer', 'l’été'], ['🔑', 'مفتاح', 'key', 'la clé'], ['🎒', 'حقيبة ظهر', 'backpack', 'le sac à dos'],
  ['🧭', 'بوصلة', 'compass', 'la boussole'], ['🔭', 'تلسكوب', 'telescope', 'le télescope']
].map((v, i) => ({ id: i, e: v[0], ar: v[1], en: v[2], fr: v[3] }));

/* ----- أسئلة: q, options[], correct index (0) ثم نخلطها ----- */
const N = (x) => U(x, x, x);
window.QUIZ = [
  { q: U('ما أقصى ارتفاع تصل إليه أمواج التسونامي؟', 'How high can tsunami waves get?', 'Quelle hauteur les vagues de tsunami peuvent-elles atteindre ?'), o: [U('أكثر من ٤٠ مترًا', 'More than 40 meters', 'Plus de 40 mètres'), U('متر واحد', 'One meter', 'Un mètre'), U('٥ أمتار', '5 meters', '5 mètres'), U('٥٠٠ متر', '500 meters', '500 mètres')] },
  { q: U('ما اليوم العالمي للتوعية بالتسونامي؟', 'When is World Tsunami Awareness Day?', 'Quand est la Journée mondiale de sensibilisation aux tsunamis ?'), o: [U('٥ نوفمبر', 'November 5', '5 novembre'), U('١ يناير', 'January 1', '1er janvier'), U('١٧ يونيو', 'June 17', '17 juin'), U('٢١ مارس', 'March 21', '21 mars')] },
  { q: U('من أثبت بالتجربة عام ١٧٥٢ أن البرق طاقة كهربائية؟', 'Who proved by experiment in 1752 that lightning is electrical energy?', 'Qui a prouvé en 1752 que la foudre est de l’énergie électrique ?'), o: [N('Benjamin Franklin'), N('Richter'), N('Newton'), N('Einstein')] },
  { q: U('ماذا يقيس مقياس ريختر؟', 'What does the Richter scale measure?', 'Que mesure l’échelle de Richter ?'), o: [U('قوة الزلازل', 'Earthquake strength', 'La force des séismes'), U('سرعة الرياح', 'Wind speed', 'La vitesse du vent'), U('حرارة الجو', 'Air temperature', 'La température de l’air'), U('ارتفاع الجبال', 'Mountain height', 'La hauteur des montagnes')] },
  { q: U('أي دولة ذُكرت لأنها من أكثر الدول زلازل؟', 'Which country is mentioned as having the most earthquakes?', 'Quel pays est cité comme ayant le plus de séismes ?'), o: [U('اليابان', 'Japan', 'Le Japon'), U('مصر', 'Egypt', 'L’Égypte'), U('البرازيل', 'Brazil', 'Le Brésil'), U('أستراليا', 'Australia', 'L’Australie')] },
  { q: U('أين وقع أكبر زلزال في القرن الماضي (١٩٦٠)؟', 'Where was the largest earthquake of the last century (1960)?', 'Où a eu lieu le plus grand séisme du siècle dernier (1960) ?'), o: [U('تشيلي', 'Chile', 'Au Chili'), U('اليابان', 'Japan', 'Au Japon'), U('ألاسكا', 'Alaska', 'En Alaska'), U('المغرب', 'Morocco', 'Au Maroc')] },
  { q: U('متى يحتفل العالم باليوم العالمي لمكافحة التصحر والجفاف؟', 'When is the World Day to Combat Desertification and Drought?', 'Quand est la Journée mondiale de lutte contre la désertification et la sécheresse ?'), o: [U('١٧ يونيو', 'June 17', '17 juin'), U('٥ نوفمبر', 'November 5', '5 novembre'), U('٣١ ديسمبر', 'December 31', '31 décembre'), U('٨ مارس', 'March 8', '8 mars')] },
  { q: U('كم عدد البراكين النشطة تقريبًا حول العالم؟', 'About how many active volcanoes are there around the world?', 'Environ combien de volcans actifs y a-t-il dans le monde ?'), o: [N('1,510'), N('15'), N('150,000'), N('51')] },
  { q: U('من أي جزأين يتكوّن الإعصار؟', 'What are the two parts of a hurricane?', 'Quelles sont les deux parties d’un ouragan ?'), o: [U('العين وجدار العين', 'The eye and the eyewall', 'L’œil et le mur de l’œil'), U('الرأس والذيل', 'The head and the tail', 'La tête et la queue'), U('القمة والقاع', 'The top and the bottom', 'Le haut et le bas'), U('الشمال والجنوب', 'North and south', 'Le nord et le sud')] },
  { q: U('عند أي درجة حرارة تقريبًا يتجمّد الماء ويصير جليدًا؟', 'At about what temperature does water freeze into ice?', 'À quelle température environ l’eau gèle-t-elle ?'), o: [U('٠ درجة مئوية', '0 degrees Celsius', '0 degré Celsius'), U('٥٠ درجة', '50 degrees', '50 degrés'), U('١٠٠ درجة', '100 degrees', '100 degrés'), U('٣٠ درجة', '30 degrees', '30 degrés')] },
  { q: U('ما الفرق بين القطب الشمالي والجنوبي؟', 'What is the difference between the North Pole and the South Pole?', 'Quelle est la différence entre le pôle Nord et le pôle Sud ?'), o: [U('الشمالي محيط متجمد والجنوبي قارة', 'North is a frozen ocean, south is a continent', 'Le Nord est un océan gelé, le Sud un continent'), U('كلاهما قارة', 'Both are continents', 'Les deux sont des continents'), U('كلاهما محيط', 'Both are oceans', 'Les deux sont des océans'), U('كلاهما صحراء', 'Both are deserts', 'Les deux sont des déserts')] },
  { q: U('كم تقارب نسبة المياه من سطح الأرض؟', 'About what share of the Earth’s surface is water?', 'Quelle part de la surface de la Terre est couverte d’eau ?'), o: [N('71%'), N('10%'), N('25%'), N('99%')] },
  { q: U('أين تحدث أسرع الرياح على الأرض؟', 'Where do the fastest winds on Earth happen?', 'Où se produisent les vents les plus rapides sur Terre ?'), o: [U('داخل الأعاصير', 'Inside tornadoes', 'À l’intérieur des tornades'), U('في الصحراء', 'In the desert', 'Dans le désert'), U('في البحيرات', 'On lakes', 'Sur les lacs'), U('في الغابات', 'In forests', 'Dans les forêts')] },
  { q: U('بماذا شُبّهت الجبال الشاهقة في الكتاب؟', 'What are towering mountains compared to in the book?', 'À quoi sont comparées les hautes montagnes dans le livre ?'), o: [U('أوتاد تثبّت الأرض', 'Pegs that hold the Earth steady', 'Des piquets qui stabilisent la Terre'), U('سلالم', 'Ladders', 'Des échelles'), U('مظلات', 'Umbrellas', 'Des parapluies'), U('جسور', 'Bridges', 'Des ponts')] },
  { q: U('كم تبلغ حرارة البرق تقريبًا؟', 'About how hot is lightning?', 'Quelle est environ la chaleur de la foudre ?'), o: [U('٣٠٬٠٠٠ درجة مئوية', '30,000 °C', '30 000 °C'), U('١٠٠ درجة', '100 °C', '100 °C'), U('٥٬٠٠٠ درجة', '5,000 °C', '5 000 °C'), U('٥٠ درجة', '50 °C', '50 °C')] },
  { q: U('ما الذي يسبّب حدوث التسونامي غالبًا؟', 'What most often causes a tsunami?', 'Quelle est la cause la plus fréquente d’un tsunami ?'), o: [U('الزلازل', 'Earthquakes', 'Les séismes'), U('الرياح الخفيفة', 'Light breezes', 'Les brises légères'), U('القمر', 'The Moon', 'La Lune'), U('الأمطار الخفيفة', 'Light rain', 'La pluie fine')] },
  { q: U('ماذا نسمّي السحب الكثيفة التي تلامس الأرض؟', 'What do we call thick clouds that touch the ground?', 'Comment appelle-t-on les nuages épais qui touchent le sol ?'), o: [U('الضباب', 'Fog', 'Le brouillard'), U('الثلج', 'Snow', 'La neige'), U('الرعد', 'Thunder', 'Le tonnerre'), U('البرق', 'Lightning', 'L’éclair')] },
  { q: U('ماذا يُسمّى الصخر الذائب الساخن تحت الأرض؟', 'What is hot melted rock deep inside the Earth called?', 'Comment s’appelle la roche fondue très chaude sous la terre ?'), o: [U('الماغما', 'Magma', 'Le magma'), U('الجليد', 'Ice', 'La glace'), U('الرمل', 'Sand', 'Le sable'), U('الضباب', 'Fog', 'Le brouillard')] },
  { q: U('ما «زجاج الصواعق» (الفولجوريت)؟', 'What is “lightning glass” (fulgurite)?', 'Qu’est-ce que le « verre de foudre » (fulgurite) ?'), o: [U('رمل يذوب بفعل البرق', 'Sand melted by lightning', 'Du sable fondu par la foudre'), U('ثلج شفاف', 'Clear ice', 'De la glace transparente'), U('زجاج نافذة', 'Window glass', 'Une vitre'), U('قطرة مطر', 'A raindrop', 'Une goutte de pluie')] },
  { q: U('ماذا تكشف «حجارة الجوع» عندما ينخفض الماء؟', 'What do “hunger stones” reveal when the water drops?', 'Que révèlent les « pierres de la faim » quand l’eau baisse ?'), o: [U('رسائل قديمة عن الجفاف', 'Old messages about drought', 'De vieux messages sur la sécheresse'), U('كنوزًا من الذهب', 'Gold treasure', 'Un trésor d’or'), U('خرائط', 'Maps', 'Des cartes'), U('بيوضًا', 'Eggs', 'Des œufs')] },
  { q: U('كم نخسر تقريبًا من جليد القطب الشمالي كل عشر سنوات؟', 'About how much Arctic sea ice do we lose every ten years?', 'Quelle part de la banquise arctique perd-on environ tous les dix ans ?'), o: [N('13%'), N('1%'), N('50%'), N('90%')] },
  { q: U('ما الفرق بين الجليد والثلج؟', 'What is the difference between ice and snow?', 'Quelle est la différence entre la glace et la neige ?'), o: [U('الجليد جسم صلب واحد، والثلج بلورات كثيرة', 'Ice is one solid body; snow is many tiny crystals', 'La glace est un bloc solide ; la neige est faite de petits cristaux'), U('لا فرق', 'No difference', 'Aucune différence'), U('الثلج أثقل من الجليد', 'Snow is heavier', 'La neige est plus lourde'), U('الجليد أخف دائمًا', 'Ice is always lighter', 'La glace est toujours plus légère')] },
  { q: U('أيُّ هذه الحيوانات يتحمّل البرد الشديد جدًا؟', 'Which animal can bear extremely cold weather?', 'Quel animal supporte un froid extrême ?'), o: [U('الهاسكي', 'The husky', 'Le husky'), U('الجمل', 'The camel', 'Le chameau'), U('القرد', 'The monkey', 'Le singe'), U('الببغاء', 'The parrot', 'Le perroquet')] }
];

/* ----- صح / خطأ: [نص, الإجابة] ----- */
window.TF = [
  [U('أمواج التسونامي قد تصل إلى أكثر من ٤٠ مترًا.', 'Tsunami waves can reach more than 40 meters.', 'Les vagues de tsunami peuvent dépasser 40 mètres.'), true],
  [U('البرق يحدث دائمًا بدون غيوم.', 'Lightning always happens without clouds.', 'La foudre se produit toujours sans nuages.'), false],
  [U('الماء موصل جيد للكهرباء، فنبتعد عنه أثناء العاصفة.', 'Water conducts electricity well, so we stay away from it during storms.', 'L’eau conduit bien l’électricité, on s’en éloigne pendant l’orage.'), true],
  [U('الوقوف بجانب الأشجار آمن أثناء البرق.', 'Standing next to trees is safe during lightning.', 'Rester près des arbres est sûr pendant la foudre.'), false],
  [U('مقياس ريختر يقيس قوة الزلازل.', 'The Richter scale measures earthquake strength.', 'L’échelle de Richter mesure la force des séismes.'), true],
  [U('الزلازل لا تحدث إلا في الصيف.', 'Earthquakes only happen in summer.', 'Les séismes n’ont lieu qu’en été.'), false],
  [U('تتكوّن البراكين غالبًا حيث تلتقي الصفائح التكتونية.', 'Volcanoes often form where tectonic plates meet.', 'Les volcans se forment souvent là où les plaques tectoniques se rencontrent.'), true],
  [U('الجليد يتكوّن عندما ترتفع حرارة الماء.', 'Ice forms when water gets hotter.', 'La glace se forme quand l’eau se réchauffe.'), false],
  [U('القطب الجنوبي قارة مغطاة بالجليد.', 'The South Pole is a continent covered with ice.', 'Le pôle Sud est un continent couvert de glace.'), true],
  [U('الهاسكي كلب يتحمّل البرد القارس.', 'The husky is a dog that can bear freezing cold.', 'Le husky est un chien qui supporte le grand froid.'), true],
  [U('الإعصار لا يحتاج إلى مياه دافئة ليتكوّن.', 'A hurricane does not need warm water to form.', 'Un ouragan n’a pas besoin d’eau chaude pour se former.'), false],
  [U('الجفاف فترة طويلة من قلة الأمطار.', 'Drought is a long period of low rainfall.', 'La sécheresse est une longue période de faible pluie.'), true],
  [U('المطر هو المصدر الأول الذي يغذّي المياه الجوفية.', 'Rain is the first source that feeds groundwater.', 'La pluie est la première source qui alimente les nappes souterraines.'), true],
  [U('الرياح لا فائدة لها أبدًا.', 'Wind has no benefits at all.', 'Le vent ne sert à rien.'), false],
  [U('الرياح تساعد على تلقيح النباتات.', 'Wind helps pollinate plants.', 'Le vent aide à polliniser les plantes.'), true],
  [U('نحو ٧١٪ من سطح الأرض ماء.', 'About 71% of Earth’s surface is water.', 'Environ 71 % de la surface de la Terre est de l’eau.'), true],
  [U('السيارة مكان آمن تمامًا أثناء الصواعق.', 'A car is a completely safe place during lightning.', 'Une voiture est un abri totalement sûr pendant la foudre.'), false],
  [U('البحار أصغر من المحيطات عادةً.', 'Seas are usually smaller than oceans.', 'Les mers sont généralement plus petites que les océans.'), true],
  [U('لا يمكن أن يفيد التسونامي التربة بأي شكل.', 'A tsunami can never help the soil in any way.', 'Un tsunami ne peut jamais aider le sol.'), false],
  [U('الرعد هو صوت موجة الصدمة الناتجة عن البرق.', 'Thunder is the sound of the shock wave caused by lightning.', 'Le tonnerre est le bruit de l’onde de choc de l’éclair.'), true]
];

/* ----- أمان: [نص, آمن؟] ----- */
window.SAFETY = [
  [U('عند حدوث البرق: ادخل بسرعة إلى أقرب مبنى.', 'When lightning strikes: go quickly into the nearest building.', 'En cas d’éclair : entre vite dans le bâtiment le plus proche.'), true, '🏠'],
  [U('الوقوف تحت شجرة طويلة أثناء الرعد.', 'Standing under a tall tree during thunder.', 'Rester sous un grand arbre pendant le tonnerre.'), false, '🌳'],
  [U('الابتعاد عن البرك والبحيرات أثناء العاصفة.', 'Staying away from ponds and lakes during a storm.', 'S’éloigner des mares et des lacs pendant l’orage.'), true, '🏞️'],
  [U('لمس عمود كهرباء معدني وقت الصواعق.', 'Touching a metal electric pole during a thunderstorm.', 'Toucher un poteau électrique en métal pendant l’orage.'), false, '🔌'],
  [U('إن لم تجد مأوى فابقَ منخفضًا قرب الأرض.', 'If you find no shelter, stay low near the ground.', 'Sans abri, reste accroupi près du sol.'), true, '🧎'],
  [U('تجهيز مصباح وراديو وبطاريات في البيت للزلازل.', 'Keeping a flashlight, radio and batteries at home for earthquakes.', 'Garder à la maison une lampe, une radio et des piles pour les séismes.'), true, '🔦'],
  [U('تعلّم كيف تغلق الغاز والماء والكهرباء.', 'Learning how to turn off gas, water and electricity.', 'Apprendre à couper le gaz, l’eau et l’électricité.'), true, '🔧'],
  [U('الاتفاق مع الأسرة على مكان للقاء بعد الزلزال.', 'Agreeing with your family on a meeting place after an earthquake.', 'Convenir avec ta famille d’un lieu de rendez-vous après un séisme.'), true, '👨‍👩‍👧'],
  [U('الركض نحو الشاطئ لمشاهدة موجة التسونامي.', 'Running to the beach to watch a tsunami wave.', 'Courir vers la plage pour voir une vague de tsunami.'), false, '🏖️'],
  [U('تعلّم الإسعافات الأولية.', 'Learning first aid.', 'Apprendre les premiers secours.'), true, '🩹'],
  [U('الاستحمام بالماء أثناء عاصفة رعدية قوية.', 'Taking a shower during a strong thunderstorm.', 'Prendre une douche pendant un violent orage.'), false, '🚿'],
  [U('استخدام المياه بحكمة وقت الجفاف.', 'Using water wisely during a drought.', 'Utiliser l’eau avec sagesse en période de sécheresse.'), true, '🚰'],
  [U('ترك الماء يجري طوال اليوم أيام الجفاف.', 'Leaving the water running all day during a drought.', 'Laisser l’eau couler toute la journée pendant une sécheresse.'), false, '🚱'],
  [U('الاحتماء بجانب الأشياء المعدنية الطويلة وقت الصواعق.', 'Sheltering next to tall metal objects in a thunderstorm.', 'S’abriter près de grands objets métalliques pendant l’orage.'), false, '🗼']
];

/* ----- رحلة المدن (ترتيب الفصول) ----- */
window.TOWNS = {
  3: U('بداية الرحلة', 'The Start of the Journey', 'Le début du voyage'),
  4: U('موعد مع الزلازل', 'A Date with Earthquakes', 'Rendez-vous avec les séismes'),
  5: U('هزّات ريختر', 'Richter Tremors', 'Les secousses de Richter'),
  6: U('مدينة البراكين', 'City of Volcanoes', 'La ville des volcans'),
  7: U('مدينة الإعصار', 'City of Tornadoes', 'La ville des tornades'),
  8: U('مدينة القحط والجفاف', 'City of Drought', 'La ville de la sécheresse'),
  9: U('مدينة الجليد', 'City of Ice', 'La ville de glace'),
  10: U('مدينة التسونامي', 'City of Tsunami', 'La ville du tsunami'),
  11: U('الرعد والبرق والعودة', 'Thunder, Lightning & Home', 'Tonnerre, éclairs et retour')
};
window.CH_EMOJI = ['🤝', '🍇', '🚌', '🏚️', '📉', '🌋', '🌪️', '🏜️', '🧊', '🌊', '⛈️'];
window.CH_FX = ['sparkle', 'rain', 'bubbles', 'quake', 'quake', 'embers', 'wind', 'dust', 'snow', 'waves', 'storm'];
}
