/* بيانات الألعاب بالأربع لغات: [ar, en, fr, de] */
window.HEROES = [
  { id: 'aladdin', ch: 2, img: 'c02_03', n: ['علاء الدين', 'Aladdin', 'Aladin', 'Aladin'] },
  { id: 'sinbad', ch: 3, img: 'c03_02', n: ['السندباد', 'Sinbad', 'Sinbad', 'Sindbad'] },
  { id: 'alibaba', ch: 4, img: 'c04_03', n: ['علي بابا', 'Ali Baba', 'Ali Baba', 'Ali Baba'] },
  { id: 'juha', ch: 5, img: 'c05_05', n: ['جحا', 'Juha', 'Djoha', 'Dschuha'] },
  { id: 'cinderella', ch: 6, img: 'c06_07', n: ['سندريلا', 'Cinderella', 'Cendrillon', 'Aschenputtel'] },
  { id: 'ashab', ch: 7, img: 'c07_15', n: ['أشعب', 'Ash’ab', 'Ach’ab', 'Asch’ab'] },
  { id: 'pinocchio', ch: 8, img: 'c08_21', n: ['بينوكيو', 'Pinocchio', 'Pinocchio', 'Pinocchio'] },
  { id: 'layla', ch: 9, img: 'c09_02', n: ['ذات الرداء الأحمر', 'Little Red Riding Hood', 'Le Petit Chaperon rouge', 'Rotkäppchen'] },
  { id: 'snow', ch: 10, img: 'c10_07', n: ['سنووايت', 'Snow White', 'Blanche-Neige', 'Schneewittchen'] },
  { id: 'robin', ch: 11, img: 'c11_02', n: ['روبن هود', 'Robin Hood', 'Robin des Bois', 'Robin Hood'] },
  { id: 'gulliver', ch: 12, img: 'c12_05', n: ['جَالِيفَر', 'Gulliver', 'Gulliver', 'Gulliver'] },
  { id: 'alice', ch: 13, img: 'c13_01', n: ['أليس', 'Alice', 'Alice', 'Alice'] },
  { id: 'prince', ch: 14, img: 'c14_02', n: ['الأمير الصغير', 'The Little Prince', 'Le Petit Prince', 'Der kleine Prinz'] },
  { id: 'hassan', ch: 15, img: 'c15_01', n: ['الشاطر حسن', 'Al-Shater Hassan', 'Al-Chater Hassan', 'Al-Schater Hassan'] },
];

/* 1) حاجة مين دي؟ */
window.G_WHOSE = [
  ['aladdin', '🪔', ['المصباح السحري', 'The magic lamp', 'La lampe magique', 'Die Wunderlampe']],
  ['aladdin', '🐒', ['القرد رفيق الرحلة', 'The monkey companion', 'Le singe compagnon', 'Der Affe als Begleiter']],
  ['sinbad', '🐋', ['الجزيرة التي كانت حوتًا', 'The island that was a whale', 'L’île qui était une baleine', 'Die Insel, die ein Wal war']],
  ['sinbad', '🥚', ['بيضة الطائر العملاق', 'The giant bird’s egg', 'L’œuf de l’oiseau géant', 'Das Ei des Riesenvogels']],
  ['alibaba', '🪨', ['«افتح يا سمسم»', '“Open Sesame!”', '« Sésame, ouvre-toi ! »', '„Sesam, öffne dich!“']],
  ['alibaba', '🏺', ['الأربعون جرة زيت', 'The forty jars of oil', 'Les quarante jarres d’huile', 'Die vierzig Ölkrüge']],
  ['juha', '🫏', ['الحمار النائم تحت العنب', 'The donkey asleep under the grapes', 'L’âne endormi sous la vigne', 'Der schlafende Esel unter den Trauben']],
  ['juha', '👳', ['العمامة الكبيرة والطربوش الأحمر', 'The big turban and red fez', 'Le grand turban et le fez rouge', 'Der große Turban mit rotem Fes']],
  ['cinderella', '👠', ['الحذاء الذي ضاع في الحفل', 'The shoe lost at the ball', 'La chaussure perdue au bal', 'Der beim Ball verlorene Schuh']],
  ['cinderella', '🕛', ['العودة قبل منتصف الليل', 'Home before midnight', 'Rentrer avant minuit', 'Vor Mitternacht zurück']],
  ['ashab', '🥭', ['المانجو المخبأة في الثياب', 'The mango hidden in his robes', 'La mangue cachée dans sa robe', 'Die Mango in seinem Gewand']],
  ['ashab', '🍽️', ['الطواف على كل الموائد', 'Visiting every banquet table', 'Faire le tour de toutes les tables', 'Von Tisch zu Tisch eilen']],
  ['pinocchio', '👃', ['الأنف الذي يطول مع الكذب', 'The nose that grows with lies', 'Le nez qui s’allonge avec les mensonges', 'Die Nase, die beim Lügen wächst']],
  ['pinocchio', '🎪', ['تذكرة السيرك', 'The circus ticket', 'Le billet du cirque', 'Die Zirkuskarte']],
  ['layla', '🧺', ['سلة بشريط أحمر', 'A basket with a red ribbon', 'Un panier au ruban rouge', 'Ein Korb mit roter Schleife']],
  ['layla', '🐺', ['الذئب في ثياب الجدة', 'The wolf in Grandma’s clothes', 'Le loup dans les habits de la grand-mère', 'Der Wolf in Großmutters Kleidern']],
  ['snow', '🍎', ['التفاحة المسمومة', 'The poisoned apple', 'La pomme empoisonnée', 'Der vergiftete Apfel']],
  ['snow', '🪞', ['المرآة المسحورة', 'The enchanted mirror', 'Le miroir enchanté', 'Der Zauberspiegel']],
  ['robin', '🏹', ['القوس والسهام', 'The bow and arrows', 'L’arc et les flèches', 'Pfeil und Bogen']],
  ['robin', '🐇', ['الأرنب الذي أنقذه من الفخ', 'The rabbit saved from a trap', 'Le lapin sauvé du piège', 'Das aus der Falle befreite Kaninchen']],
  ['gulliver', '🔭', ['المنظار الطويل', 'The long spyglass', 'La longue-vue', 'Das lange Fernrohr']],
  ['gulliver', '🧍', ['رجل طوله 15 سم', 'A man only 15 cm tall', 'Un homme de 15 cm', 'Ein nur 15 cm großer Mann']],
  ['alice', '🎈', ['البالون الطائر', 'The drifting balloon', 'Le ballon qui s’envole', 'Der davonfliegende Ballon']],
  ['alice', '🐰', ['الأرنب الأبيض وساعته', 'The white rabbit and his watch', 'Le lapin blanc et sa montre', 'Das weiße Kaninchen mit Uhr']],
  ['prince', '🐑', ['«ارسم لي خروفًا»', '“Draw me a sheep”', '« Dessine-moi un mouton »', '„Zeichne mir ein Schaf“']],
  ['prince', '🌹', ['الوردة في البيت الزجاجي', 'The rose in the glass house', 'La rose sous la cloche de verre', 'Die Rose im Glashaus']],
  ['hassan', '🗝️', ['أربعون مفتاحًا للقصر', 'Forty keys to the palace', 'Quarante clés du palais', 'Vierzig Schlüssel zum Palast']],
  ['hassan', '🐎', ['الحصان الذي يتكلم', 'The horse that talks', 'Le cheval qui parle', 'Das sprechende Pferd']],
];

/* 3) مين اللي قال؟ — الجمل بتتاخد من نص القصة نفسه في كل لغة (فصل، فقرة) */
window.G_QUOTES = [
  ['aladdin', 2, 6], ['sinbad', 3, 15], ['alibaba', 4, 8], ['juha', 5, 2], ['cinderella', 6, 3],
  ['ashab', 7, 9], ['pinocchio', 8, 12], ['layla', 9, 3], ['snow', 10, 4], ['robin', 11, 2],
  ['gulliver', 12, 4], ['alice', 13, 12], ['prince', 14, 8], ['hassan', 15, 12],
];

/* بنك الأسئلة: [سؤال، [الصح، غلط، غلط]] بالأربع لغات */
const Q = (q, a, b, c) => ({ q, o: [a, b, c] });
window.G_ALIBABA = [
  Q(['ما الكلمة السحرية التي تفتح المغارة؟', 'What magic words open the cave?', 'Quels mots magiques ouvrent la grotte ?', 'Welche Zauberworte öffnen die Höhle?'],
    ['افتح يا سمسم', 'Open Sesame', 'Sésame, ouvre-toi', 'Sesam, öffne dich'], ['افتح يا باب', 'Open, Door', 'Ouvre-toi, porte', 'Öffne dich, Tür'], ['افتحي يا صخرة', 'Open, Rock', 'Ouvre-toi, rocher', 'Öffne dich, Fels']),
  Q(['ماذا كان يعمل علي بابا في شبابه؟', 'What was Ali Baba’s job when he was young?', 'Quel était le métier d’Ali Baba jeune ?', 'Was war Ali Babas Beruf als junger Mann?'],
    ['حطّابًا فقيرًا', 'A poor woodcutter', 'Un pauvre bûcheron', 'Ein armer Holzfäller'], ['تاجرًا غنيًا', 'A rich merchant', 'Un riche marchand', 'Ein reicher Händler'], ['صيادًا', 'A fisherman', 'Un pêcheur', 'Ein Fischer']),
  Q(['كم جرة زيت أحضرها زعيم اللصوص؟', 'How many jars of oil did the thieves’ leader bring?', 'Combien de jarres d’huile le chef des voleurs apporta-t-il ?', 'Wie viele Ölkrüge brachte der Anführer der Räuber?'],
    ['أربعين', 'Forty', 'Quarante', 'Vierzig'], ['عشرين', 'Twenty', 'Vingt', 'Zwanzig'], ['مئة', 'One hundred', 'Cent', 'Hundert']),
  Q(['ماذا بنى علي بابا خلف بيته على الجزيرة؟', 'What did Ali Baba build behind his house on the island?', 'Qu’a construit Ali Baba derrière sa maison sur l’île ?', 'Was baute Ali Baba hinter seinem Haus auf der Insel?'],
    ['نسخة من المغارة', 'A copy of the cave', 'Une copie de la grotte', 'Eine Nachbildung der Höhle'], ['سفينة', 'A ship', 'Un navire', 'Ein Schiff'], ['برجًا عاليًا', 'A tall tower', 'Une haute tour', 'Einen hohen Turm']),
  Q(['ما اسم بطلة الحكاية التي جلست بجوار البحيرة؟', 'Who was the heroine sitting by the pond?', 'Qui était l’héroïne assise près de l’étang ?', 'Welche Heldin saß am Teich?'],
    ['مرجانة', 'Morgiana', 'Morgiane', 'Morgiana'], ['ياسمينة', 'Jasmine', 'Jasmine', 'Jasmin'], ['ليلى', 'Layla', 'Layla', 'Laila']),
  Q(['لماذا لم يكن علي بابا سعيدًا؟', 'Why wasn’t Ali Baba happy?', 'Pourquoi Ali Baba n’était-il pas heureux ?', 'Warum war Ali Baba nicht glücklich?'],
    ['لأن البعض يراه لصًا', 'Some people see him as a thief', 'Certains le voient comme un voleur', 'Manche halten ihn für einen Dieb'], ['لأن حماره ضاع', 'His donkey was lost', 'Son âne s’était perdu', 'Sein Esel war verschwunden'], ['لأنه لا يحب الكنز', 'He dislikes treasure', 'Il n’aime pas le trésor', 'Er mag keine Schätze']),
  Q(['ماذا شرب علي بابا مع يونس؟', 'What did Ali Baba drink with Younes?', 'Qu’a bu Ali Baba avec Younès ?', 'Was trank Ali Baba mit Younes?'],
    ['عصير رمان بالعسل', 'Pomegranate juice with honey', 'Du jus de grenade au miel', 'Granatapfelsaft mit Honig'], ['لبنًا', 'Milk', 'Du lait', 'Milch'], ['عصير تفاح', 'Apple juice', 'Du jus de pomme', 'Apfelsaft']),
];

/* بنك عام للغرفة الأربعين وسهم روبن هود */
window.G_BANK = [
  Q(['من هو عمّ يونس؟', 'Who is Younes’s uncle?', 'Qui est l’oncle de Younès ?', 'Wer ist Younes’ Onkel?'],
    ['قبطان سفينة', 'A ship captain', 'Un capitaine de navire', 'Ein Schiffskapitän'], ['طبيب', 'A doctor', 'Un médecin', 'Ein Arzt'], ['رسام', 'A painter', 'Un peintre', 'Ein Maler']),
  Q(['ما هواية يونس المفضلة؟', 'What is Younes’s favorite hobby?', 'Quel est le passe-temps préféré de Younès ?', 'Was ist Younes’ liebstes Hobby?'],
    ['الرسم', 'Drawing', 'Le dessin', 'Zeichnen'], ['الطبخ', 'Cooking', 'La cuisine', 'Kochen'], ['الصيد', 'Fishing', 'La pêche', 'Angeln']),
  Q(['ما السؤال الذي سأله يونس لكل الأبطال؟', 'What did Younes ask every hero?', 'Quelle question Younès posait-il à chaque héros ?', 'Was fragte Younes jeden Helden?'],
    ['هل أنت سعيد؟', 'Are you happy?', 'Es-tu heureux ?', 'Bist du glücklich?'], ['أين بيتك؟', 'Where is your home?', 'Où est ta maison ?', 'Wo ist dein Zuhause?'], ['كم عمرك؟', 'How old are you?', 'Quel âge as-tu ?', 'Wie alt bist du?']),
  Q(['ماذا وجد السندباد بعد أن ظن أنه كوخ؟', 'What did Sinbad find that he thought was a hut?', 'Qu’a trouvé Sinbad qu’il prenait pour une cabane ?', 'Was hielt Sindbad für eine Hütte?'],
    ['بيضة طائر عملاق', 'A giant bird’s egg', 'Un œuf d’oiseau géant', 'Das Ei eines Riesenvogels'], ['صخرة', 'A rock', 'Un rocher', 'Einen Felsen'], ['سفينة', 'A ship', 'Un navire', 'Ein Schiff']),
  Q(['ما اسم الطائر الذي رافق السندباد؟', 'What is the name of Sinbad’s bird?', 'Comment s’appelle l’oiseau de Sinbad ?', 'Wie heißt Sindbads Vogel?'],
    ['ياسمينة', 'Yasmina', 'Yasmina', 'Jasmina'], ['مرجانة', 'Morgiana', 'Morgiane', 'Morgiana'], ['قمرزاد', 'Qamarzad', 'Qamarzad', 'Qamarzad']),
  Q(['من أين حصل يونس على ملابس الاحتفال؟', 'Who gave Younes his festival clothes?', 'Qui a offert à Younès ses habits de fête ?', 'Wer schenkte Younes die Festkleidung?'],
    ['الأميرة سندريلا', 'Princess Cinderella', 'La princesse Cendrillon', 'Prinzessin Aschenputtel'], ['جحا', 'Juha', 'Djoha', 'Dschuha'], ['علاء الدين', 'Aladdin', 'Aladin', 'Aladin']),
  Q(['ماذا كان يحمل جحا تحت شجرة التوت؟', 'What did Juha drink from under the mulberry tree?', 'Dans quoi Djoha a-t-il bu sous le mûrier ?', 'Woraus trank Dschuha unter dem Maulbeerbaum?'],
    ['قربة ماء', 'A waterskin', 'Une outre d’eau', 'Einen Wasserschlauch'], ['كوب عصير', 'A cup of juice', 'Un verre de jus', 'Ein Glas Saft'], ['إبريق شاي', 'A teapot', 'Une théière', 'Eine Teekanne']),
  Q(['ماذا كان يصنع والد بينوكيو؟', 'What did Pinocchio’s father make?', 'Que fabriquait le père de Pinocchio ?', 'Was stellte Pinocchios Vater her?'],
    ['دمى خشبية', 'Wooden puppets', 'Des marionnettes en bois', 'Holzpuppen'], ['أحذية', 'Shoes', 'Des chaussures', 'Schuhe'], ['خبزًا', 'Bread', 'Du pain', 'Brot']),
  Q(['من خدع بينوكيو وأضاع نقوده؟', 'Who tricked Pinocchio out of his money?', 'Qui a trompé Pinocchio pour son argent ?', 'Wer betrog Pinocchio um sein Geld?'],
    ['الثعلب والقط', 'The Fox and the Cat', 'Le Renard et le Chat', 'Der Fuchs und die Katze'], ['الذئب', 'The Wolf', 'Le Loup', 'Der Wolf'], ['مدير السيرك وحده', 'Only the circus master', 'Seulement le directeur du cirque', 'Nur der Zirkusdirektor']),
  Q(['ما اسم ذات الرداء الأحمر؟', 'What is Little Red Riding Hood’s name?', 'Comment s’appelle le Petit Chaperon rouge ?', 'Wie heißt Rotkäppchen?'],
    ['ليلى', 'Layla', 'Layla', 'Laila'], ['أليس', 'Alice', 'Alice', 'Alice'], ['ياسمين', 'Jasmine', 'Jasmine', 'Jasmin']),
  Q(['من صنع الرداء الأحمر؟', 'Who made the red cloak?', 'Qui a cousu le chaperon rouge ?', 'Wer nähte das rote Käppchen?'],
    ['الجدة', 'Grandmother', 'La grand-mère', 'Die Großmutter'], ['الأم', 'Mother', 'La mère', 'Die Mutter'], ['الصياد', 'The hunter', 'Le chasseur', 'Der Jäger']),
  Q(['ماذا كانت توزع سنووايت مجانًا؟', 'What did Snow White give away for free?', 'Que distribuait Blanche-Neige gratuitement ?', 'Was verschenkte Schneewittchen?'],
    ['الحطب', 'Firewood', 'Du bois de chauffage', 'Brennholz'], ['التفاح', 'Apples', 'Des pommes', 'Äpfel'], ['الذهب', 'Gold', 'De l’or', 'Gold']),
  Q(['كم عدد الأقزام؟', 'How many dwarfs were there?', 'Combien y avait-il de nains ?', 'Wie viele Zwerge gab es?'],
    ['سبعة', 'Seven', 'Sept', 'Sieben'], ['خمسة', 'Five', 'Cinq', 'Fünf'], ['عشرة', 'Ten', 'Dix', 'Zehn']),
  Q(['ما اسم الأميرة صاحبة المرآة المسحورة؟', 'Who owned the enchanted mirror?', 'Qui possédait le miroir enchanté ?', 'Wem gehörte der Zauberspiegel?'],
    ['الأميرة هيلا', 'Princess Hila', 'La princesse Hila', 'Prinzessin Hila'], ['سندريلا', 'Cinderella', 'Cendrillon', 'Aschenputtel'], ['ياسمين', 'Jasmine', 'Jasmine', 'Jasmin']),
  Q(['ماذا أعطى روبن هود لحصانه؟', 'What did Robin Hood give his horse?', 'Qu’a donné Robin des Bois à son cheval ?', 'Was gab Robin Hood seinem Pferd?'],
    ['مكعبات سكر', 'Sugar cubes', 'Des morceaux de sucre', 'Zuckerwürfel'], ['جزرًا', 'Carrots', 'Des carottes', 'Karotten'], ['تفاحًا', 'Apples', 'Des pommes', 'Äpfel']),
  Q(['لمن كان روبن هود يعطي الغنائم؟', 'Who did Robin Hood give the spoils to?', 'À qui Robin des Bois donnait-il le butin ?', 'Wem gab Robin Hood die Beute?'],
    ['للفقراء والمحتاجين', 'The poor and needy', 'Aux pauvres', 'Den Armen'], ['للحاكم', 'The ruler', 'Au souverain', 'Dem Herrscher'], ['لنفسه', 'Himself', 'À lui-même', 'Sich selbst']),
  Q(['ماذا درس جَالِيفَر إرضاءً لأسرته؟', 'What did Gulliver study to please his family?', 'Qu’a étudié Gulliver pour sa famille ?', 'Was studierte Gulliver seiner Familie zuliebe?'],
    ['الطب', 'Medicine', 'La médecine', 'Medizin'], ['الرسم', 'Art', 'Le dessin', 'Kunst'], ['التجارة', 'Trade', 'Le commerce', 'Handel']),
  Q(['ماذا ينتظر جَالِيفَر كل يوم؟', 'What does Gulliver wait for every day?', 'Qu’attend Gulliver chaque jour ?', 'Worauf wartet Gulliver jeden Tag?'],
    ['سفينة تعيده لوطنه', 'A ship to take him home', 'Un navire pour rentrer chez lui', 'Ein Schiff nach Hause'], ['العمالقة', 'The giants', 'Les géants', 'Die Riesen'], ['المطر', 'The rain', 'La pluie', 'Den Regen']),
  Q(['ماذا أهدت أليس ليونس؟', 'What did Alice give Younes?', 'Qu’a offert Alice à Younès ?', 'Was schenkte Alice Younes?'],
    ['زهرة ياسمين', 'A jasmine blossom', 'Une fleur de jasmin', 'Eine Jasminblüte'], ['بالونًا', 'A balloon', 'Un ballon', 'Einen Ballon'], ['مفتاحًا', 'A key', 'Une clé', 'Einen Schlüssel']),
  Q(['ماذا طلب الأمير الصغير من يونس؟', 'What did the Little Prince ask Younes for?', 'Que demanda le Petit Prince à Younès ?', 'Worum bat der kleine Prinz Younes?'],
    ['أن يرسم له خروفًا', 'To draw him a sheep', 'De lui dessiner un mouton', 'Ihm ein Schaf zu zeichnen'], ['أن يعطيه وردة', 'To give him a rose', 'De lui donner une rose', 'Ihm eine Rose zu geben'], ['أن يصلح طائرته', 'To fix his plane', 'De réparer son avion', 'Sein Flugzeug zu reparieren']),
  Q(['مع من صادق الأمير الصغير في رحلته؟', 'Who did the Little Prince befriend?', 'De qui le Petit Prince devint-il l’ami ?', 'Mit wem freundete sich der kleine Prinz an?'],
    ['ثعلب', 'A fox', 'Un renard', 'Einen Fuchs'], ['قط', 'A cat', 'Un chat', 'Eine Katze'], ['حصان', 'A horse', 'Un cheval', 'Ein Pferd']),
  Q(['ماذا وجد الشاطر حسن في الغرفة الأربعين؟', 'What did Al-Shater Hassan find in the fortieth room?', 'Qu’a trouvé Al-Chater Hassan dans la quarantième pièce ?', 'Was fand Al-Schater Hassan im vierzigsten Zimmer?'],
    ['خصلة شعر مضيئة', 'A glowing lock of hair', 'Une mèche de cheveux lumineuse', 'Eine leuchtende Haarsträhne'], ['كنزًا من الذهب', 'A pile of gold', 'Un tas d’or', 'Einen Haufen Gold'], ['مصباحًا سحريًا', 'A magic lamp', 'Une lampe magique', 'Eine Wunderlampe']),
  Q(['من أنقذ الشاطر حسن في مغامراته؟', 'Who rescued Al-Shater Hassan again and again?', 'Qui a sauvé Al-Chater Hassan à chaque fois ?', 'Wer rettete Al-Schater Hassan immer wieder?'],
    ['حصانه', 'His horse', 'Son cheval', 'Sein Pferd'], ['أبوه', 'His father', 'Son père', 'Sein Vater'], ['الملك', 'The king', 'Le roi', 'Der König']),
  Q(['ما سر السعادة كما قال الشاطر حسن؟', 'What is the secret of happiness, says Al-Shater Hassan?', 'Quel est le secret du bonheur selon Al-Chater Hassan ?', 'Was ist laut Al-Schater Hassan das Geheimnis des Glücks?'],
    ['أن تفرح بما عندك', 'Finding joy in what you have', 'Se réjouir de ce que l’on a', 'Sich über das zu freuen, was man hat'], ['أن تملك كل شيء', 'Owning everything', 'Tout posséder', 'Alles zu besitzen'], ['أن تصبح ملكًا', 'Becoming a king', 'Devenir roi', 'König zu werden']),
  Q(['ماذا يوجد داخل كل واحد منا كما قال الشاطر حسن؟', 'What does each of us hold inside, says Hassan?', 'Que porte chacun de nous en lui, selon Hassan ?', 'Was trägt jeder von uns in sich, sagt Hassan?'],
    ['بذرة سعادة', 'A seed of happiness', 'Une graine de bonheur', 'Einen Samen des Glücks'], ['كنز علي بابا', 'Ali Baba’s treasure', 'Le trésor d’Ali Baba', 'Ali Babas Schatz'], ['حذاء سندريلا', 'Cinderella’s shoe', 'La chaussure de Cendrillon', 'Aschenputtels Schuh']),
  Q(['كيف انتهت رحلة يونس؟', 'How did Younes’s journey end?', 'Comment s’est terminé le voyage de Younès ?', 'Wie endete Younes’ Reise?'],
    ['استيقظ على يد أمه', 'He woke to his mother’s touch', 'Il s’est réveillé par la main de sa mère', 'Er wachte durch die Hand seiner Mutter auf'], ['ركب سفينة عمه', 'He boarded his uncle’s ship', 'Il a pris le navire de son oncle', 'Er bestieg das Schiff seines Onkels'], ['بقي في الجزيرة', 'He stayed on the island', 'Il est resté sur l’île', 'Er blieb auf der Insel']),
  Q(['ما الطائر الذي دلّ يونس على قصر علاء الدين؟', 'Which bird showed Younes the way to Aladdin’s palace?', 'Quel oiseau a guidé Younès vers le palais d’Aladin ?', 'Welcher Vogel zeigte Younes den Weg zu Aladins Palast?'],
    ['الكَرَوان', 'The curlew', 'Le courlis', 'Der Brachvogel'], ['الهدهد', 'The hoopoe', 'La huppe', 'Der Wiedehopf'], ['النسر', 'The eagle', 'L’aigle', 'Der Adler']),
];

/* 6) مناخير بينوكيو — جمل صح أو غلط */
window.G_TRUEFALSE = [
  [true, ['صنع النجار بينوكيو من خشب الصنوبر.', 'The carpenter made Pinocchio from pinewood.', 'Le menuisier a fabriqué Pinocchio en bois de pin.', 'Der Schreiner schnitzte Pinocchio aus Kiefernholz.']],
  [false, ['اشترى بينوكيو كتبًا بنقود المدرسة.', 'Pinocchio bought books with his school money.', 'Pinocchio a acheté des livres avec l’argent de l’école.', 'Pinocchio kaufte mit dem Schulgeld Bücher.']],
  [true, ['اشترى بينوكيو تذكرة للسيرك.', 'Pinocchio bought a circus ticket.', 'Pinocchio a acheté un billet de cirque.', 'Pinocchio kaufte eine Zirkuskarte.']],
  [true, ['كان أنف بينوكيو يطول كلما كذب.', 'Pinocchio’s nose grew whenever he lied.', 'Le nez de Pinocchio s’allongeait à chaque mensonge.', 'Pinocchios Nase wuchs bei jeder Lüge.']],
  [false, ['الذئب هو الذي خدع بينوكيو.', 'The wolf tricked Pinocchio.', 'C’est le loup qui a trompé Pinocchio.', 'Der Wolf betrog Pinocchio.']],
  [true, ['أنقذت الجنية الطيبة بينوكيو وأباه من البحر.', 'The Good Fairy saved Pinocchio and his father from the sea.', 'La bonne fée a sauvé Pinocchio et son père de la mer.', 'Die gute Fee rettete Pinocchio und seinen Vater aus dem Meer.']],
  [true, ['تحوّل بينوكيو إلى ولد حقيقي بعد أن وعد ألا يكذب.', 'Pinocchio became a real boy after promising not to lie.', 'Pinocchio est devenu un vrai garçon après avoir promis de ne plus mentir.', 'Pinocchio wurde ein echter Junge, nachdem er versprach, nicht mehr zu lügen.']],
  [false, ['بينوكيو سعيد لأن الجميع يتذكره عند الصدق.', 'Pinocchio is happy because people remember him for honesty.', 'Pinocchio est heureux car on pense à lui pour l’honnêteté.', 'Pinocchio ist glücklich, weil man bei Ehrlichkeit an ihn denkt.']],
  [true, ['صنع بينوكيو أرجوحة من حبل.', 'Pinocchio made a swing from a rope.', 'Pinocchio a fabriqué une balançoire avec une corde.', 'Pinocchio baute eine Schaukel aus einem Seil.']],
  [false, ['كان والد بينوكيو تاجرًا غنيًا.', 'Pinocchio’s father was a rich merchant.', 'Le père de Pinocchio était un riche marchand.', 'Pinocchios Vater war ein reicher Händler.']],
  [true, ['أحيانًا يهدي النجار ألعابه للأطفال الفقراء.', 'The carpenter sometimes gives toys to poor children.', 'Le menuisier offre parfois ses jouets aux enfants pauvres.', 'Der Schreiner verschenkt manchmal Spielzeug an arme Kinder.']],
  [false, ['هرب بينوكيو من السيرك وحده بلا مساعدة.', 'Pinocchio escaped the circus with no help.', 'Pinocchio s’est échappé du cirque sans aide.', 'Pinocchio floh ohne Hilfe aus dem Zirkus.']],
];

/* 10) عملاق ولا قزم؟ — true = جزيرة الأقزام ، false = جزيرة العمالقة */
window.G_GULLIVER = [
  [true, ['رجل طوله 15 سم جلس بجوار أذنه', 'A 15 cm man sat beside his ear', 'Un homme de 15 cm s’assit près de son oreille', 'Ein 15 cm großer Mann saß an seinem Ohr']],
  [true, ['استيقظ فوجد نفسه مربوطًا في الأرض', 'He woke up tied to the ground', 'Il s’est réveillé attaché au sol', 'Er wachte am Boden gefesselt auf']],
  [true, ['تعلّم لغتهم وساعدهم في حربهم', 'He learned their language and helped in their war', 'Il a appris leur langue et les a aidés dans leur guerre', 'Er lernte ihre Sprache und half im Krieg']],
  [true, ['رفض أمر الملك باستخدام قوته في الأذى', 'He refused the king’s order to use his strength for harm', 'Il a refusé d’utiliser sa force pour faire du mal', 'Er weigerte sich, seine Kraft für Böses zu nutzen']],
  [false, ['كلاب في حجم الأحصنة', 'Dogs as big as horses', 'Des chiens grands comme des chevaux', 'Hunde so groß wie Pferde']],
  [false, ['طيور تشبه الديناصورات الطائرة', 'Birds like flying dinosaurs', 'Des oiseaux comme des dinosaures volants', 'Vögel wie fliegende Dinosaurier']],
  [false, ['معركة مع فئران عملاقة', 'A battle with giant rats', 'Une bataille contre des rats géants', 'Ein Kampf mit Riesenratten']],
  [false, ['صياد أراد أن يبيعه كدمية صغيرة', 'A hunter wanted to sell him as a tiny doll', 'Un chasseur voulait le vendre comme une poupée', 'Ein Jäger wollte ihn als Püppchen verkaufen']],
  [false, ['سمع ضحكات مدوية في مبنى ضخم', 'He heard booming laughter in an enormous building', 'Il entendit des rires tonitruants dans un énorme bâtiment', 'Er hörte dröhnendes Lachen in einem riesigen Gebäude']],
  [true, ['هرب بقارب صغير مهترئ إلى سفينة', 'He escaped in a battered little boat to a ship', 'Il s’est enfui dans un petit bateau abîmé', 'Er floh in einem kaputten Boot zu einem Schiff']],
];

/* 12) كواكب الأمير الصغير */
window.G_PLANETS = [
  ['c14_11', ['ملك متسلط يعطي أوامر مستحيلة', 'A bossy king who gives impossible orders', 'Un roi autoritaire aux ordres impossibles', 'Ein herrischer König mit unmöglichen Befehlen']],
  ['c14_12', ['رجل مغرور معجب بنفسه', 'A vain man in love with himself', 'Un vaniteux amoureux de lui-même', 'Ein eitler Mann, der sich selbst bewundert']],
  ['c14_13', ['رجل حزين يحاول نسيان ذكرياته', 'A sad man trying to forget his memories', 'Un homme triste qui veut oublier', 'Ein trauriger Mann, der vergessen will']],
  ['c14_15', ['رجل يعدّ النجوم ويظن أنه يملكها', 'A man who counts the stars and thinks he owns them', 'Un homme qui compte les étoiles', 'Ein Mann, der die Sterne zählt']],
  ['c14_16', ['رجل يطفئ المصباح ويشعله لأن اليوم دقيقة', 'A lamplighter on a planet where a day is one minute', 'Un allumeur de réverbère sur une planète où le jour dure une minute', 'Ein Laternenanzünder, wo ein Tag eine Minute dauert']],
  ['c14_17', ['رجل عجوز يدوّن الحقائق في دفتر', 'An old man who writes facts in a notebook', 'Un vieil homme qui note des faits dans un carnet', 'Ein alter Mann, der Fakten notiert']],
  ['c14_06', ['الكويكب الصغير بيت الأمير والوردة', 'The tiny asteroid — home of the prince and the rose', 'Le petit astéroïde, maison du prince et de la rose', 'Der kleine Asteroid – Heimat von Prinz und Rose']],
  ['c14_19', ['الثعلب الذي تعلّم الحب والوفاء', 'The fox who learned love and loyalty', 'Le renard qui apprit l’amour et la fidélité', 'Der Fuchs, der Liebe und Treue lernte']],
];

/* 7) سفرة أشعب */
window.G_FOODS = [
  ['🍗', ['دجاج', 'Chicken', 'Poulet', 'Hähnchen']], ['🍇', ['عنب', 'Grapes', 'Raisin', 'Trauben']], ['🥭', ['مانجو', 'Mango', 'Mangue', 'Mango']],
  ['🍞', ['خبز', 'Bread', 'Pain', 'Brot']], ['🍉', ['بطيخ', 'Watermelon', 'Pastèque', 'Wassermelone']], ['🧀', ['جبن', 'Cheese', 'Fromage', 'Käse']],
  ['🍎', ['تفاح', 'Apple', 'Pomme', 'Apfel']], ['🍯', ['عسل', 'Honey', 'Miel', 'Honig']], ['🥚', ['بيض', 'Eggs', 'Œufs', 'Eier']],
  ['🍌', ['موز', 'Banana', 'Banane', 'Banane']], ['🥕', ['جزر', 'Carrot', 'Carotte', 'Karotte']], ['🍊', ['برتقال', 'Orange', 'Orange', 'Orange']],
  ['🫓', ['فطير', 'Flatbread', 'Galette', 'Fladenbrot']], ['🍐', ['كمثرى', 'Pear', 'Poire', 'Birne']], ['🍋', ['ليمون', 'Lemon', 'Citron', 'Zitrone']],
];

/* 11) كبرت ولا صغرت؟ — need: 'big' أو 'small' */
window.G_ALICE = [
  ['small', ['الباب الصغير في جذع الشجرة لا يكفي لمرورها', 'The tiny door in the tree trunk is too small for her', 'La petite porte dans l’arbre est trop petite pour elle', 'Die winzige Tür im Baum ist zu klein für sie']],
  ['big', ['المفتاح السحري فوق طاولة عالية جدًا', 'The magic key is on a very high table', 'La clé magique est sur une table très haute', 'Der Zauberschlüssel liegt auf einem sehr hohen Tisch']],
  ['small', ['تريد أن تختبئ خلف زهرة', 'She wants to hide behind a flower', 'Elle veut se cacher derrière une fleur', 'Sie will sich hinter einer Blume verstecken']],
  ['big', ['البالون عالق في أعلى الشجرة', 'Her balloon is stuck at the top of a tree', 'Son ballon est coincé en haut d’un arbre', 'Ihr Ballon hängt oben im Baum fest']],
  ['small', ['تريد أن تمرّ في الممر الطويل بين الأبواب الصغيرة', 'She wants to walk down the hall of little doors', 'Elle veut passer dans le couloir des petites portes', 'Sie will durch den Gang der kleinen Türen']],
  ['big', ['تريد أن ترى الحديقة من فوق السور', 'She wants to see the garden over the wall', 'Elle veut voir le jardin par-dessus le mur', 'Sie will über die Mauer in den Garten sehen']],
  ['small', ['تريد أن تركب على ظهر الأرنب الأبيض', 'She wants to ride on the White Rabbit’s back', 'Elle veut monter sur le dos du lapin blanc', 'Sie will auf dem weißen Kaninchen reiten']],
  ['big', ['تريد أن تقطف ثمرة من أعلى غصن', 'She wants to pick fruit from the highest branch', 'Elle veut cueillir un fruit tout en haut', 'Sie will eine Frucht vom höchsten Ast pflücken']],
];
