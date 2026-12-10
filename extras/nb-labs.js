/* =====================================================================
   مختبرات العلوم الستة (نسخة جديدة): كل لعبة فيها 8 أسئلة من الكتاب
   بتتختار عشوائي من 10، مع الأداة التفاعلية فوق، وفي الآخر مستطيل
   في نص الشاشة: "العب من جديد" أو "عودة لقائمة الألعاب".
   + NBEnd: نفس مستطيل النهاية بيستخدمه باقي الألعاب.
   ===================================================================== */
(function () {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const L = () => state.lang;
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const U = (ar, en, fr, de) => ({ ar, en, fr, de });
  const tx = (o) => (o && (o[L()] || o.en)) || '';
  const dir = () => (L() === 'ar' ? 'rtl' : 'ltr');
  // سؤال: [نص السؤال, الإجابة الصح, غلط 1, غلط 2]
  const Q = (q, ok, b1, b2) => ({ q, o: [ok, b1, b2] });

  const T = {
    again: U('🔄 العب من جديد', '🔄 Play again', '🔄 Rejouer', '🔄 Nochmal spielen'),
    back: U('🎮 عودة لقائمة الألعاب', '🎮 Back to games', '🎮 Retour aux jeux', '🎮 Zurück zu den Spielen'),
    great: U('أحسنت!', 'Well done!', 'Bravo !', 'Super!'),
    good: U('كويس! تقدر تجيب أكتر', 'Good! You can do even better', 'Bien ! Tu peux faire encore mieux', 'Gut! Du schaffst noch mehr'),
    try: U('حاول مرة تانية', 'Try again', 'Essaie encore', 'Versuch es nochmal'),
    score: U('إجابات صحيحة', 'correct answers', 'bonnes réponses', 'richtige Antworten'),
    q: U('سؤال', 'Question', 'Question', 'Frage'),
    pick: U('اختار لعبة من القائمة 👆', 'Pick a game from the list 👆', 'Choisis un jeu dans la liste 👆', 'Wähle ein Spiel aus der Liste 👆'),
    timeUp: U('⏱ الوقت خلص!', '⏱ Time’s up!', '⏱ Temps écoulé !', '⏱ Die Zeit ist um!'),
    pairs: U('أزواج', 'pairs', 'paires', 'Paare'),
    moves: U('محاولات', 'moves', 'coups', 'Züge')
  };

  /* ---------- مستطيل النهاية (مشترك لكل الألعاب) ---------- */
  function close() { const o = document.getElementById('nbEnd'); if (o) o.remove(); }
  function backToList() {
    close();
    const st = document.getElementById('gameStage');
    if (st) st.innerHTML = '<div class="nbend-pick" dir="' + dir() + '">' + esc(tx(T.pick)) + '</div>';
    const hub = document.getElementById('view-games') || document.getElementById('gamesHub');
    if (hub) hub.scrollIntoView({ behavior: 'smooth', block: 'start' });
    try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch (e) { /* ignore */ }
  }
  window.NBEnd = {
    show(o) {
      close();
      const stars = Math.max(1, Math.min(3, o.stars || 1));
      const img = stars === 3 ? 'lango_celebrate' : stars === 2 ? 'lango_jump' : 'lango_ok';
      const ov = document.createElement('div'); ov.id = 'nbEnd'; ov.dir = dir();
      ov.innerHTML = '<div class="nbend-box"><img src="assets/' + img + '.png" alt="">' +
        '<h2>' + esc(o.title || tx(stars === 3 ? T.great : stars === 2 ? T.good : T.try)) + '</h2>' +
        '<div class="nbend-stars">' + '⭐'.repeat(stars) + '<span>' + '⭐'.repeat(3 - stars) + '</span></div>' +
        (o.sub ? '<div class="nbend-sub">' + esc(o.sub) + '</div>' : '') +
        '<div class="nbend-btns"><button class="nbend-again">' + esc(tx(T.again)) + '</button><button class="nbend-back">' + esc(tx(T.back)) + '</button></div></div>';
      document.body.appendChild(ov);
      ov.querySelector('.nbend-again').onclick = () => { close(); (o.onAgain || (() => renderActiveGame()))(); };
      ov.querySelector('.nbend-back').onclick = backToList;
    },
    close
  };
  // لو الطفل خرج من الألعاب، المستطيل يقفل
  const prevSwitch = switchView;
  switchView = function () { close(); return prevSwitch.apply(this, arguments); };

  /* ---------- بنوك الأسئلة (من الكتاب) ---------- */
  const BANK = {
    quake: [
      Q(U('ما هو الزلزال؟', 'What is an earthquake?', 'Qu’est-ce qu’un séisme ?', 'Was ist ein Erdbeben?'),
        U('هزة مفاجئة وسريعة لقشرة الأرض بسبب تحرك الصفائح الصخرية', 'A sudden, quick shaking of the Earth’s crust caused by moving rock plates', 'Une secousse soudaine de la croûte terrestre due au mouvement des plaques', 'Ein plötzliches Beben der Erdkruste, weil sich Gesteinsplatten bewegen'),
        U('رياح قوية بتلف حوالين نفسها', 'Strong winds spinning around', 'Des vents forts qui tournent', 'Starke Winde, die sich drehen'),
        U('أمواج عالية في المحيط', 'High waves in the ocean', 'De hautes vagues dans l’océan', 'Hohe Wellen im Ozean')),
      Q(U('متى تحدث الزلازل؟', 'When do earthquakes happen?', 'Quand les séismes se produisent-ils ?', 'Wann passieren Erdbeben?'),
        U('فجأة ومن غير إنذار وفي أي وقت', 'Suddenly, without warning, at any time', 'Soudainement, sans prévenir, à tout moment', 'Plötzlich, ohne Warnung, jederzeit'),
        U('في الشتاء بس', 'Only in winter', 'Seulement en hiver', 'Nur im Winter'),
        U('كل يوم في نفس الساعة', 'Every day at the same hour', 'Chaque jour à la même heure', 'Jeden Tag zur selben Uhrzeit')),
      Q(U('مين اخترع مقياس قوة الزلازل؟', 'Who invented the scale that measures earthquakes?', 'Qui a inventé l’échelle qui mesure les séismes ?', 'Wer hat die Skala zur Messung von Erdbeben erfunden?'),
        U('تشارلز ريختر', 'Charles Richter', 'Charles Richter', 'Charles Richter'),
        U('بنجامين فرانكلين', 'Benjamin Franklin', 'Benjamin Franklin', 'Benjamin Franklin'),
        U('إسحاق نيوتن', 'Isaac Newton', 'Isaac Newton', 'Isaac Newton')),
      Q(U('أكبر زلزال في القرن الماضي كان فين؟', 'Where was the biggest earthquake of the last century?', 'Où a eu lieu le plus grand séisme du siècle dernier ?', 'Wo war das stärkste Erdbeben des letzten Jahrhunderts?'),
        U('تشيلي سنة 1960 (حوالي 9.5 ريختر)', 'Chile, 1960 (about 9.5 Richter)', 'Au Chili en 1960 (environ 9,5)', 'Chile, 1960 (etwa 9,5 Richter)'),
        U('ألاسكا سنة 1964 (9.2)', 'Alaska, 1964 (9.2)', 'En Alaska en 1964 (9,2)', 'Alaska, 1964 (9,2)'),
        U('مصر سنة 1992', 'Egypt, 1992', 'En Égypte en 1992', 'Ägypten, 1992')),
      Q(U('زلزال قوته من 1 لـ 4 ريختر…', 'An earthquake of 1 to 4 on the Richter scale…', 'Un séisme de 1 à 4 sur l’échelle de Richter…', 'Ein Erdbeben der Stärke 1 bis 4 …'),
        U('ممكن يحس بيه بعض الناس من غير أضرار', 'May be felt by some people, with no damage', 'Peut être ressenti par certains, sans dégâts', 'Manche spüren es, ohne Schäden'),
        U('بيهد البيوت كلها', 'Knocks down all the houses', 'Détruit toutes les maisons', 'Zerstört alle Häuser'),
        U('بيعمل تسونامي على طول', 'Always causes a tsunami', 'Provoque toujours un tsunami', 'Löst immer einen Tsunami aus')),
      Q(U('إيه أكتر دولة بتحصل فيها زلازل؟', 'Which country has the most earthquakes?', 'Quel pays a le plus de séismes ?', 'Welches Land hat die meisten Erdbeben?'),
        U('اليابان', 'Japan', 'Le Japon', 'Japan'),
        U('البرازيل', 'Brazil', 'Le Brésil', 'Brasilien'),
        U('مصر', 'Egypt', 'L’Égypte', 'Ägypten')),
      Q(U('إيه أكتر سبب للوفيات في الزلازل؟', 'What causes most deaths in earthquakes?', 'Qu’est-ce qui cause le plus de morts lors des séismes ?', 'Was verursacht bei Erdbeben die meisten Todesfälle?'),
        U('انهيار المباني', 'Collapsing buildings', 'L’effondrement des bâtiments', 'Einstürzende Gebäude'),
        U('البرد الشديد', 'Very cold weather', 'Le grand froid', 'Große Kälte'),
        U('الرياح', 'The wind', 'Le vent', 'Der Wind')),
      Q(U('نجهّز إيه في البيت قبل الزلزال؟', 'What should we keep at home before an earthquake?', 'Que faut-il préparer à la maison avant un séisme ?', 'Was sollten wir vor einem Erdbeben zu Hause bereithalten?'),
        U('طفاية حريق وشنطة إسعافات وراديو بالبطارية وكشاف', 'A fire extinguisher, a first-aid kit, a battery radio and a flashlight', 'Un extincteur, une trousse de secours, une radio à piles et une lampe', 'Feuerlöscher, Erste-Hilfe-Set, Batterieradio und Taschenlampe'),
        U('حلويات وألعاب بس', 'Only sweets and toys', 'Seulement des bonbons et des jouets', 'Nur Süßigkeiten und Spielzeug'),
        U('ولا حاجة', 'Nothing at all', 'Rien du tout', 'Gar nichts')),
      Q(U('حصل زلزال وإنت في البيت، تعمل إيه فورًا؟', 'An earthquake hits while you are at home. What do you do?', 'Un séisme frappe pendant que tu es à la maison. Que fais-tu ?', 'Ein Erdbeben passiert, während du zu Hause bist. Was tust du?'),
        U('أستخبى تحت ترابيزة متينة وأغطي راسي', 'Get under a sturdy table and cover my head', 'Je me cache sous une table solide et je protège ma tête', 'Unter einen stabilen Tisch gehen und den Kopf schützen'),
        U('أقف جنب الشباك أتفرج', 'Stand next to the window and watch', 'Je reste près de la fenêtre pour regarder', 'Am Fenster stehen und zuschauen'),
        U('أركب الأسانسير بسرعة', 'Take the elevator quickly', 'Je prends vite l’ascenseur', 'Schnell den Aufzug nehmen')),
      Q(U('من فوايد الزلازل…', 'One benefit of earthquakes is…', 'Un des bienfaits des séismes…', 'Ein Nutzen von Erdbeben ist …'),
        U('بتطلّع طاقة باطن الأرض وبتساعد في تكوين الجبال', 'They release the Earth’s inner energy and help form mountains', 'Ils libèrent l’énergie de la Terre et aident à former les montagnes', 'Sie setzen Energie aus dem Erdinneren frei und helfen, Berge zu bilden'),
        U('بتجيب المطر', 'They bring rain', 'Ils apportent la pluie', 'Sie bringen Regen'),
        U('بتبرّد الجو', 'They cool the weather', 'Ils rafraîchissent l’air', 'Sie kühlen das Wetter ab'))
    ],
    volcano: [
      Q(U('إيه اسم الصخور المنصهرة لما تطلع على سطح الأرض؟', 'What is molten rock called once it reaches the surface?', 'Comment appelle-t-on la roche en fusion à la surface ?', 'Wie heißt geschmolzenes Gestein an der Oberfläche?'),
        U('الحمم (اللابة)', 'Lava', 'La lave', 'Lava'),
        U('الضباب', 'Fog', 'Le brouillard', 'Nebel'),
        U('الكثبان الرملية', 'Sand dunes', 'Les dunes', 'Sanddünen')),
      Q(U('وهي لسه جوه الأرض اسمها إيه؟', 'And what is it called while still inside the Earth?', 'Et comment s’appelle-t-elle à l’intérieur de la Terre ?', 'Und wie heißt es im Inneren der Erde?'),
        U('الصهارة (الماجما)', 'Magma', 'Le magma', 'Magma'),
        U('الجليد', 'Ice', 'La glace', 'Eis'),
        U('الرمل', 'Sand', 'Le sable', 'Sand')),
      Q(U('البركان هو…', 'A volcano is…', 'Un volcan est…', 'Ein Vulkan ist …'),
        U('فتحة في سطح الأرض بيطلع منها صخور منصهرة ورماد وغازات', 'An opening in the Earth’s surface where molten rock, ash and gases escape', 'Une ouverture dans la surface de la Terre d’où sortent roche fondue, cendres et gaz', 'Eine Öffnung in der Erdoberfläche, aus der geschmolzenes Gestein, Asche und Gase kommen'),
        U('سحابة كبيرة', 'A big cloud', 'Un gros nuage', 'Eine große Wolke'),
        U('نهر جاري', 'A flowing river', 'Une rivière', 'Ein fließender Fluss')),
      Q(U('ليه الصهارة بتطلع لفوق؟', 'Why does magma rise?', 'Pourquoi le magma monte-t-il ?', 'Warum steigt Magma nach oben?'),
        U('لأنها أخف من الصخور الصلبة اللي حواليها', 'Because it is lighter than the solid rock around it', 'Parce qu’il est plus léger que la roche solide autour', 'Weil es leichter ist als das feste Gestein drumherum'),
        U('لأن الرياح بتشدها', 'Because the wind pulls it', 'Parce que le vent le tire', 'Weil der Wind es hochzieht'),
        U('لأن المطر بيزقها', 'Because the rain pushes it', 'Parce que la pluie le pousse', 'Weil der Regen es drückt')),
      Q(U('عدد البراكين النشطة في العالم تقريبًا…', 'About how many active volcanoes are there in the world?', 'Combien y a-t-il environ de volcans actifs dans le monde ?', 'Wie viele aktive Vulkane gibt es ungefähr auf der Welt?'),
        U('حوالي 1510', 'About 1,510', 'Environ 1 510', 'Etwa 1.510'),
        U('حوالي 15', 'About 15', 'Environ 15', 'Etwa 15'),
        U('حوالي مليون', 'About one million', 'Environ un million', 'Etwa eine Million')),
      Q(U('كام بركان نشط تحت المحيطات؟', 'How many active volcanoes are under the oceans?', 'Combien de volcans actifs sont sous les océans ?', 'Wie viele aktive Vulkane liegen unter den Ozeanen?'),
        U('80 بركان', '80 volcanoes', '80 volcans', '80 Vulkane'),
        U('ولا واحد', 'None', 'Aucun', 'Keiner'),
        U('كلهم', 'All of them', 'Tous', 'Alle')),
      Q(U('أي دولة فيها أكتر البراكين النشطة؟', 'Which country has some of the most active volcanoes?', 'Quel pays a le plus de volcans actifs ?', 'Welches Land hat die meisten aktiven Vulkane?'),
        U('الولايات المتحدة الأمريكية', 'The United States', 'Les États-Unis', 'Die USA'),
        U('مصر', 'Egypt', 'L’Égypte', 'Ägypten'),
        U('إنجلترا', 'England', 'L’Angleterre', 'England')),
      Q(U('فيه براكين في الوطن العربي؟', 'Are there volcanoes in the Arab world?', 'Y a-t-il des volcans dans le monde arabe ?', 'Gibt es Vulkane in der arabischen Welt?'),
        U('أيوه: جبال الأطلس في المغرب والهقار في الجزائر وجبل العرب في سوريا', 'Yes: the Atlas (Morocco), the Ahaggar (Algeria) and Jabal al-Arab (Syria)', 'Oui : l’Atlas (Maroc), le Hoggar (Algérie) et le Djebel el-Arab (Syrie)', 'Ja: der Atlas (Marokko), der Ahaggar (Algerien) und der Dschebel al-Arab (Syrien)'),
        U('لأ، مفيش ولا بركان', 'No, not a single one', 'Non, aucun', 'Nein, keinen einzigen'),
        U('في دلتا النيل بس', 'Only in the Nile Delta', 'Seulement dans le delta du Nil', 'Nur im Nildelta')),
      Q(U('من فوايد البراكين…', 'One benefit of volcanoes is…', 'Un des bienfaits des volcans…', 'Ein Nutzen von Vulkanen ist …'),
        U('بتزوّد خصوبة التربة', 'They make the soil more fertile', 'Ils rendent le sol plus fertile', 'Sie machen den Boden fruchtbarer'),
        U('بتجمّد البحار', 'They freeze the seas', 'Ils gèlent les mers', 'Sie lassen die Meere gefrieren'),
        U('بتوقف المطر', 'They stop the rain', 'Ils arrêtent la pluie', 'Sie stoppen den Regen')),
      Q(U('البراكين بتكون غالبًا فين؟', 'Where are volcanoes usually found?', 'Où trouve-t-on généralement les volcans ?', 'Wo findet man Vulkane meistens?'),
        U('مكان ما الصفائح التكتونية بتتقابل أو بتبعد عن بعض', 'Where tectonic plates meet or separate', 'Là où les plaques tectoniques se rencontrent ou s’écartent', 'Wo tektonische Platten aufeinandertreffen oder sich trennen'),
        U('فوق السحاب', 'Above the clouds', 'Au-dessus des nuages', 'Über den Wolken'),
        U('جوه الأنهار بس', 'Only inside rivers', 'Seulement dans les rivières', 'Nur in Flüssen'))
    ],
    drought: [
      Q(U('الجفاف هو…', 'Drought is…', 'La sécheresse, c’est…', 'Dürre ist …'),
        U('فترة طويلة من قلة الأمطار بتسبب نقص المياه', 'A long period of little rain that causes a water shortage', 'Une longue période de faible pluie qui cause un manque d’eau', 'Eine lange Zeit mit wenig Regen, die zu Wassermangel führt'),
        U('فيضان كبير', 'A big flood', 'Une grande inondation', 'Eine große Überschwemmung'),
        U('زلزال قوي', 'A strong earthquake', 'Un fort séisme', 'Ein starkes Erdbeben')),
      Q(U('اليوم العالمي لمكافحة التصحر والجفاف…', 'The World Day to Combat Desertification and Drought is…', 'La Journée mondiale de lutte contre la désertification et la sécheresse est le…', 'Der Welttag zur Bekämpfung von Wüstenbildung und Dürre ist am …'),
        U('17 يونيو', 'June 17', '17 juin', '17. Juni'),
        U('5 نوفمبر', 'November 5', '5 novembre', '5. November'),
        U('1 يناير', 'January 1', '1er janvier', '1. Januar')),
      Q(U('يعني إيه "أحجار الجوع"؟', 'What are “hunger stones”?', 'Que sont les « pierres de la faim » ?', 'Was sind „Hungersteine“?'),
        U('صخور في قاع الأنهار بتبان لما المية تقل، عليها تحذيرات من الأجداد', 'Riverbed rocks that appear when water is low, carved with warnings from our ancestors', 'Des rochers au fond des rivières, visibles quand l’eau baisse, gravés d’avertissements', 'Steine im Flussbett, die bei Niedrigwasser auftauchen, mit Warnungen der Vorfahren'),
        U('حجارة بتتاكل', 'Stones you can eat', 'Des pierres qu’on mange', 'Steine, die man essen kann'),
        U('حجارة بركانية', 'Volcanic stones', 'Des pierres volcaniques', 'Vulkansteine')),
      Q(U('أي حل بيقلل الجفاف؟', 'Which solution reduces drought?', 'Quelle solution réduit la sécheresse ?', 'Welche Lösung hilft gegen Dürre?'),
        U('تحلية مية البحر للشرب والري', 'Desalinating sea water for drinking and irrigation', 'Dessaler l’eau de mer pour boire et irriguer', 'Meerwasser entsalzen zum Trinken und Bewässern'),
        U('نسيب الحنفية مفتوحة', 'Leaving the tap running', 'Laisser le robinet ouvert', 'Den Wasserhahn laufen lassen'),
        U('نردم الأنهار', 'Filling in the rivers', 'Combler les rivières', 'Flüsse zuschütten')),
      Q(U('أي تصرف بيوفر المية؟', 'Which habit saves water?', 'Quelle habitude économise l’eau ?', 'Welche Gewohnheit spart Wasser?'),
        U('ترشيد المية في الدش وغسيل العربيات', 'Using water wisely in the shower and when washing cars', 'Utiliser l’eau avec sagesse sous la douche et pour laver la voiture', 'Beim Duschen und Autowaschen Wasser sparen'),
        U('نغسل العربية بالخرطوم كل يوم', 'Washing the car with a hose every day', 'Laver la voiture au jet tous les jours', 'Das Auto jeden Tag mit dem Schlauch waschen'),
        U('نفضل في الدش ساعة', 'Staying in the shower for an hour', 'Rester une heure sous la douche', 'Eine Stunde lang duschen')),
      Q(U('إزاي نوصّل المية للمناطق الجافة؟', 'How can we bring water to dry areas?', 'Comment amener l’eau dans les zones sèches ?', 'Wie bringen wir Wasser in trockene Gebiete?'),
        U('نعمل قنوات صناعية توجّه المية ليها', 'Build man-made channels to guide water there', 'Construire des canaux pour y diriger l’eau', 'Künstliche Kanäle bauen, die das Wasser dorthin leiten'),
        U('نستنى الرياح تجيبها', 'Wait for the wind to bring it', 'Attendre que le vent l’apporte', 'Warten, bis der Wind es bringt'),
        U('مفيش أي طريقة', 'There is no way at all', 'C’est impossible', 'Das geht gar nicht')),
      Q(U('نزرع إيه في أوقات الجفاف؟', 'What should we grow during drought?', 'Que faut-il cultiver pendant la sécheresse ?', 'Was sollten wir bei Dürre anbauen?'),
        U('محاصيل مش محتاجة مية كتير', 'Crops that don’t need much water', 'Des cultures qui ont besoin de peu d’eau', 'Pflanzen, die wenig Wasser brauchen'),
        U('نباتات بتشرب مية كتير جدًا', 'Plants that drink a lot of water', 'Des plantes qui boivent beaucoup d’eau', 'Pflanzen, die sehr viel Wasser trinken'),
        U('مش لازم نزرع خالص', 'We should never plant anything', 'Ne rien planter du tout', 'Gar nichts anbauen')),
      Q(U('نقص المية ممكن يسبب إيه؟', 'What can a water shortage cause?', 'Que peut causer le manque d’eau ?', 'Was kann Wassermangel verursachen?'),
        U('نقص الأكل وانتشار الأمراض والهجرة', 'Food shortages, diseases and people having to move away', 'Le manque de nourriture, des maladies et des migrations', 'Nahrungsmangel, Krankheiten und dass Menschen wegziehen müssen'),
        U('مطر أكتر', 'More rain', 'Plus de pluie', 'Mehr Regen'),
        U('جو أبرد', 'Colder weather', 'Un temps plus froid', 'Kälteres Wetter')),
      Q(U('إيه أول مصدر بيغذي المية الجوفية؟', 'What is the first source that feeds groundwater?', 'Quelle est la première source des nappes souterraines ?', 'Was ist die wichtigste Quelle für das Grundwasser?'),
        U('المطر', 'Rain', 'La pluie', 'Regen'),
        U('الرياح', 'Wind', 'Le vent', 'Wind'),
        U('الرمل', 'Sand', 'Le sable', 'Sand')),
      Q(U('الصحراء هي…', 'A desert is…', 'Un désert est…', 'Eine Wüste ist …'),
        U('منطقة نباتاتها قليلة بسبب قلة المطر وجفاف التربة', 'An area with few plants because of little rain and dry soil', 'Une zone avec peu de plantes à cause du manque de pluie et du sol sec', 'Ein Gebiet mit wenigen Pflanzen wegen wenig Regen und trockenem Boden'),
        U('منطقة كلها جليد', 'An area covered with ice', 'Une zone couverte de glace', 'Ein Gebiet voller Eis'),
        U('غابة كثيفة', 'A thick forest', 'Une forêt épaisse', 'Ein dichter Wald'))
    ],
    storm: [
      Q(U('إمتى العاصفة تتسمى إعصار؟', 'When is a storm called a hurricane?', 'Quand une tempête devient-elle un ouragan ?', 'Wann heißt ein Sturm Hurrikan?'),
        U('لما سرعة الرياح تزيد عن 119 كم/ساعة', 'When wind speed is more than 119 km/h', 'Quand le vent dépasse 119 km/h', 'Wenn der Wind schneller als 119 km/h ist'),
        U('لما الرياح تبقى 15 كم/ساعة', 'When wind speed is 15 km/h', 'Quand le vent atteint 15 km/h', 'Wenn der Wind 15 km/h schnell ist'),
        U('لما الجو يبقى هادي', 'When the weather is calm', 'Quand il fait calme', 'Wenn das Wetter ruhig ist')),
      Q(U('الأعاصير بتتكون فين؟', 'Where do hurricanes form?', 'Où se forment les ouragans ?', 'Wo entstehen Hurrikane?'),
        U('فوق المية الدافية قرب خط الاستواء', 'Over warm water near the equator', 'Au-dessus des eaux chaudes près de l’équateur', 'Über warmem Wasser nahe dem Äquator'),
        U('فوق جليد القطب', 'Over polar ice', 'Sur la glace polaire', 'Über dem Polareis'),
        U('جوه الصحراء', 'Inside the desert', 'Dans le désert', 'In der Wüste')),
      Q(U('الإعصار ليه جزئين، هما…', 'A hurricane has two parts:', 'Un ouragan a deux parties :', 'Ein Hurrikan hat zwei Teile:'),
        U('العين وجدار العين', 'The eye and the eyewall', 'L’œil et le mur de l’œil', 'Das Auge und die Augenwand'),
        U('الراس والديل', 'The head and the tail', 'La tête et la queue', 'Kopf und Schwanz'),
        U('الجذر والساق', 'The root and the stem', 'La racine et la tige', 'Wurzel und Stiel')),
      Q(U('الإعصار في نص الكرة الشمالي بيلف إزاي؟', 'How does a hurricane spin in the Northern Hemisphere?', 'Dans quel sens tourne un ouragan dans l’hémisphère Nord ?', 'Wie dreht sich ein Hurrikan auf der Nordhalbkugel?'),
        U('عكس عقارب الساعة', 'Counterclockwise', 'Dans le sens inverse des aiguilles d’une montre', 'Gegen den Uhrzeigersinn'),
        U('مع عقارب الساعة', 'Clockwise', 'Dans le sens des aiguilles d’une montre', 'Im Uhrzeigersinn'),
        U('مش بيلف خالص', 'It doesn’t spin', 'Il ne tourne pas', 'Er dreht sich gar nicht')),
      Q(U('من فوايد الأعاصير…', 'One benefit of hurricanes is…', 'Un des bienfaits des ouragans…', 'Ein Nutzen von Hurrikanen ist …'),
        U('بتجيب المطر للأماكن المحتاجة وبتوازن الحرارة على الأرض', 'They bring rain where it is needed and balance Earth’s temperature', 'Ils apportent la pluie là où il en faut et équilibrent la température', 'Sie bringen Regen, wo er fehlt, und gleichen die Temperatur aus'),
        U('بتطفي البراكين', 'They put out volcanoes', 'Ils éteignent les volcans', 'Sie löschen Vulkane'),
        U('بتكبّر الجبال', 'They make mountains bigger', 'Ils agrandissent les montagnes', 'Sie machen Berge größer')),
      Q(U('برق ورعد وإنت بره البيت، تعمل إيه؟', 'Lightning and thunder while you are outside. What do you do?', 'Éclairs et tonnerre pendant que tu es dehors. Que fais-tu ?', 'Blitz und Donner, während du draußen bist. Was tust du?'),
        U('أدخل فورًا أقرب مبنى وأبعد عن المية والشجر', 'Go into the nearest building and stay away from water and trees', 'J’entre dans le bâtiment le plus proche, loin de l’eau et des arbres', 'Sofort ins nächste Gebäude gehen, weg von Wasser und Bäumen'),
        U('أقف تحت شجرة عالية', 'Stand under a tall tree', 'Je reste sous un grand arbre', 'Mich unter einen hohen Baum stellen'),
        U('أمسك عمود كهربا', 'Hold an electric pole', 'Je tiens un poteau électrique', 'Einen Strommast festhalten')),
      Q(U('العربية مكان آمن كفاية وقت البرق؟', 'Is a car a safe enough place during lightning?', 'Une voiture est-elle un abri assez sûr pendant la foudre ?', 'Ist ein Auto bei Blitz sicher genug?'),
        U('لأ، مش آمنة كفاية', 'No, it is not safe enough', 'Non, pas assez sûr', 'Nein, nicht sicher genug'),
        U('أيوه، آمنة تمامًا', 'Yes, completely safe', 'Oui, totalement sûr', 'Ja, völlig sicher'),
        U('أحسن من البيت', 'It’s better than a house', 'Mieux qu’une maison', 'Besser als ein Haus')),
      Q(U('الرعد هو…', 'Thunder is…', 'Le tonnerre, c’est…', 'Donner ist …'),
        U('صوت موجة الصدمة اللي بيعملها البرق', 'The sound of the shock wave caused by lightning', 'Le bruit de l’onde de choc de l’éclair', 'Das Geräusch der Druckwelle, die der Blitz erzeugt'),
        U('صوت المطر وهو نازل', 'The sound of falling rain', 'Le bruit de la pluie', 'Das Geräusch von Regen'),
        U('صوت الرياح', 'The sound of the wind', 'Le bruit du vent', 'Das Geräusch des Windes')),
      Q(U('مين أثبت سنة 1752 إن البرق طاقة كهربية؟', 'Who proved in 1752 that lightning is electricity?', 'Qui a prouvé en 1752 que la foudre est de l’électricité ?', 'Wer bewies 1752, dass Blitze Elektrizität sind?'),
        U('بنجامين فرانكلين', 'Benjamin Franklin', 'Benjamin Franklin', 'Benjamin Franklin'),
        U('تشارلز ريختر', 'Charles Richter', 'Charles Richter', 'Charles Richter'),
        U('ألبرت أينشتاين', 'Albert Einstein', 'Albert Einstein', 'Albert Einstein')),
      Q(U('أسرع رياح على الأرض بتكون فين؟', 'Where are the fastest winds on Earth?', 'Où sont les vents les plus rapides sur Terre ?', 'Wo gibt es die schnellsten Winde der Erde?'),
        U('جوه الأعاصير', 'Inside tornadoes', 'Dans les tornades', 'In Tornados'),
        U('على الشط', 'At the beach', 'À la plage', 'Am Strand'),
        U('جوه الكهوف', 'Inside caves', 'Dans les grottes', 'In Höhlen'))
    ],
    tsunami: [
      Q(U('التسونامي هو…', 'A tsunami is…', 'Un tsunami est…', 'Ein Tsunami ist …'),
        U('سلسلة أمواج ضخمة بسبب اضطرابات تحت سطح المية', 'A series of huge waves caused by disturbances under the water', 'Une série de vagues énormes causées sous l’eau', 'Eine Reihe riesiger Wellen durch Störungen unter Wasser'),
        U('عاصفة رملية', 'A sandstorm', 'Une tempête de sable', 'Ein Sandsturm'),
        U('مطر تلج', 'Snowfall', 'De la neige', 'Schneefall')),
      Q(U('إيه أكتر سبب للتسونامي؟', 'What most often causes a tsunami?', 'Quelle est la cause la plus fréquente d’un tsunami ?', 'Was verursacht am häufigsten einen Tsunami?'),
        U('الزلازل', 'Earthquakes', 'Les séismes', 'Erdbeben'),
        U('الرياح الخفيفة', 'Light winds', 'Les vents légers', 'Leichter Wind'),
        U('المطر', 'Rain', 'La pluie', 'Regen')),
      Q(U('أمواج التسونامي ممكن يوصل ارتفاعها لـ…', 'Tsunami waves can reach a height of…', 'Les vagues d’un tsunami peuvent atteindre…', 'Tsunamiwellen können so hoch werden:'),
        U('أكتر من 40 متر', 'More than 40 meters', 'Plus de 40 mètres', 'Über 40 Meter'),
        U('متر واحد بس', 'Only 1 meter', 'Seulement 1 mètre', 'Nur 1 Meter'),
        U('5 سنتي', '5 centimeters', '5 centimètres', '5 Zentimeter')),
      Q(U('اليوم العالمي للتوعية بالتسونامي…', 'World Tsunami Awareness Day is on…', 'La Journée mondiale des tsunamis est le…', 'Der Welt-Tsunami-Tag ist am …'),
        U('5 نوفمبر', 'November 5', '5 novembre', '5. November'),
        U('17 يونيو', 'June 17', '17 juin', '17. Juni'),
        U('1 يناير', 'January 1', '1er janvier', '1. Januar')),
      Q(U('من فوايد التسونامي…', 'One benefit of a tsunami is…', 'Un des bienfaits d’un tsunami…', 'Ein Nutzen eines Tsunamis ist …'),
        U('بيزوّد خصوبة التربة بالرواسب الطبيعية', 'It makes the soil more fertile with natural deposits', 'Il fertilise le sol avec des dépôts naturels', 'Er macht den Boden durch natürliche Ablagerungen fruchtbarer'),
        U('بيجمّد المحيط', 'It freezes the ocean', 'Il gèle l’océan', 'Er lässt den Ozean gefrieren'),
        U('بيوقف الزلازل', 'It stops earthquakes', 'Il arrête les séismes', 'Er stoppt Erdbeben')),
      Q(U('الفرق بين القطب الشمالي والجنوبي…', 'The difference between the North and South Poles:', 'La différence entre le pôle Nord et le pôle Sud :', 'Der Unterschied zwischen Nord- und Südpol:'),
        U('الشمالي محيط متجمد، والجنوبي قارة مغطية بالجليد', 'The North is a frozen ocean; the South is an ice-covered continent', 'Le Nord est un océan gelé ; le Sud un continent couvert de glace', 'Der Norden ist ein gefrorener Ozean, der Süden ein eisbedeckter Kontinent'),
        U('الاتنين صحرا رملية دافية', 'Both are warm sandy deserts', 'Les deux sont des déserts chauds', 'Beide sind warme Sandwüsten'),
        U('مفيش أي فرق', 'There is no difference', 'Il n’y a aucune différence', 'Es gibt keinen Unterschied')),
      Q(U('المية بتتحول لجليد لما حرارتها توصل…', 'Water turns into ice when its temperature reaches…', 'L’eau devient glace quand sa température atteint…', 'Wasser wird zu Eis, wenn es diese Temperatur erreicht:'),
        U('حوالي صفر درجة مئوية', 'About 0 °C', 'Environ 0 °C', 'Etwa 0 °C'),
        U('100 درجة مئوية', '100 °C', '100 °C', '100 °C'),
        U('50 درجة مئوية', '50 °C', '50 °C', '50 °C')),
      Q(U('كلاب الهاسكي بتستحمل برد يوصل لـ…', 'Husky dogs can bear cold down to…', 'Les huskies supportent un froid jusqu’à…', 'Huskys halten Kälte aus bis …'),
        U('50 درجة تحت الصفر', '50 °C below zero', '50 °C sous zéro', '50 °C unter null'),
        U('5 درجات بس', 'Only 5 °C', 'Seulement 5 °C', 'Nur 5 °C'),
        U('ولا درجة برد', 'No cold at all', 'Pas de froid du tout', 'Gar keine Kälte')),
      Q(U('الفرق بين التلج والجليد…', 'The difference between snow and ice:', 'La différence entre la neige et la glace :', 'Der Unterschied zwischen Schnee und Eis:'),
        U('التلج بلورات صغيرة هشة، والجليد جسم واحد صلب', 'Snow is many fragile crystals; ice is one solid body', 'La neige est faite de cristaux fragiles ; la glace est un bloc solide', 'Schnee besteht aus zerbrechlichen Kristallen, Eis ist ein fester Block'),
        U('هما نفس الحاجة بالظبط', 'They are exactly the same', 'C’est exactement pareil', 'Sie sind genau dasselbe'),
        U('التلج سخن والجليد بارد', 'Snow is hot and ice is cold', 'La neige est chaude et la glace froide', 'Schnee ist heiß und Eis ist kalt')),
      Q(U('سمعت تحذير تسونامي وإنت على البحر، تعمل إيه؟', 'You hear a tsunami warning at the beach. What do you do?', 'Tu entends une alerte tsunami à la plage. Que fais-tu ?', 'Du hörst am Strand eine Tsunami-Warnung. Was tust du?'),
        U('أبعد عن الشط وأطلع مكان عالي', 'Move away from the beach to high ground', 'Je m’éloigne de la plage vers un endroit élevé', 'Weg vom Strand an einen hohen Ort gehen'),
        U('أجري ناحية الشط أتفرج على الموجة', 'Run to the beach to watch the wave', 'Je cours à la plage pour voir la vague', 'Zum Strand laufen und die Welle anschauen'),
        U('أنزل أعوم', 'Go for a swim', 'Je vais nager', 'Schwimmen gehen'))
    ]
  };

  const MEM_PAIRS = [
    [U('تشارلز ريختر', 'Charles Richter', 'Charles Richter', 'Charles Richter'), U('مقياس الزلازل', 'Earthquake scale', 'Échelle des séismes', 'Erdbebenskala')],
    [U('بنجامين فرانكلين', 'Benjamin Franklin', 'Benjamin Franklin', 'Benjamin Franklin'), U('البرق كهربا 1752', 'Lightning is electricity, 1752', 'La foudre est électrique, 1752', 'Blitz ist Strom, 1752')],
    [U('جبال الهيمالايا', 'Himalayas', 'L’Himalaya', 'Himalaya'), U('الصفائح التكتونية', 'Tectonic plates', 'Plaques tectoniques', 'Tektonische Platten')],
    [U('أحجار الجوع', 'Hunger stones', 'Pierres de la faim', 'Hungersteine'), U('تحذير من الجفاف', 'Drought warning', 'Alerte sécheresse', 'Dürre-Warnung')],
    [U('كلاب الهاسكي', 'Husky dogs', 'Chiens husky', 'Huskys'), U('50- درجة ❄️', '-50 °C ❄️', '-50 °C ❄️', '-50 °C ❄️')],
    [U('تسونامي', 'Tsunami', 'Tsunami', 'Tsunami'), U('أمواج +40 متر', '40 m+ waves', 'Vagues de +40 m', 'Wellen über 40 m')],
    [U('جبل إيفرست', 'Mount Everest', 'Mont Everest', 'Mount Everest'), U('8848 متر', '8,848 m', '8 848 m', '8.848 m')],
    [U('زلزال تشيلي 1960', 'Chile earthquake 1960', 'Séisme du Chili 1960', 'Erdbeben in Chile 1960'), U('9.5 ريختر', '9.5 Richter', '9,5 Richter', '9,5 Richter')]
  ];

  const LABS = {
    quake: { icon: '🌍', name: U('محاكي الزلازل وريختر', 'Earthquake & Richter Lab', 'Labo Séismes & Richter', 'Erdbeben- & Richter-Labor') },
    volcano: { icon: '🌋', name: U('مختبر البركان', 'Volcano Lab', 'Labo Volcan', 'Vulkan-Labor') },
    drought: { icon: '💧', name: U('أنقذ مدينة الجفاف', 'Save the Drought City', 'Sauve la ville sèche', 'Rette die Dürre-Stadt') },
    storm: { icon: '🌪️', name: U('سباق الإعصار والبرق', 'Storm & Lightning Race', 'Course Tornade & Éclair', 'Sturm- & Blitz-Rennen') },
    memory: { icon: '🧠', name: U('ذاكرة الظواهر والعلماء', 'Phenomena & Scientists Memory', 'Mémoire Phénomènes & Savants', 'Memo: Phänomene & Forscher') },
    tsunami: { icon: '🌊', name: U('تحدي الأقطاب وتسونامي', 'Poles & Tsunami Challenge', 'Défi Pôles & Tsunami', 'Pole- & Tsunami-Challenge') }
  };
  // أسماء الألعاب في القائمة بالـ4 لغات
  GAMES_META.forEach((g) => { const m = LABS[g.id]; if (m) Object.assign(g, m.name, { icon: m.icon }); });

  /* ---------- الأدوات التفاعلية فوق الأسئلة ---------- */
  const W = {
    quake: {
      html: () => '<div class="lab-w lab-quake" id="labW"><div class="lab-big" id="rVal">3.0</div><input type="range" id="rSl" min="1" max="10" step="0.5" value="3"><div class="lab-cap" id="rInfo"></div></div>',
      init(st) {
        const d = [U('خفيف (1–4): ممكن يحس بيه بعض الناس من غير أضرار', 'Mild (1–4): felt by some people, no damage', 'Faible (1–4) : ressenti par certains, sans dégâts', 'Leicht (1–4): manche spüren es, keine Schäden'),
          U('قوي (4–6): خطر على البيوت والناس', 'Strong (4–6): dangerous for houses and people', 'Fort (4–6) : dangereux pour les maisons et les gens', 'Stark (4–6): gefährlich für Häuser und Menschen'),
          U('مدمّر (7–10): زلزال عنيف جدًا!', 'Destructive (7–10): a very violent quake!', 'Destructeur (7–10) : un séisme très violent !', 'Zerstörerisch (7–10): ein sehr heftiges Beben!')];
        const sl = $('#rSl', st), box = $('#labW', st);
        const upd = () => { const v = +sl.value; $('#rVal', st).textContent = v.toFixed(1) + ' Richter'; $('#rInfo', st).textContent = tx(v <= 4 ? d[0] : v < 7 ? d[1] : d[2]); box.classList.toggle('shaking', v >= 6.5); };
        sl.addEventListener('input', upd); upd();
      },
      step() {}
    },
    volcano: {
      html: () => '<div class="lab-w lab-volc" id="labW"><div class="lab-big" id="vEm">🏔️</div><div class="lab-meter"><i id="vBar" style="width:0%"></i></div><div class="lab-cap" id="vCap"></div></div>',
      init(st) { this.st = st; this.step(0, 8); },
      step(score, n) {
        const st = this.st; if (!st || !$('#vBar', st)) return; const p = Math.round(score / n * 100);
        $('#vBar', st).style.width = p + '%';
        $('#vEm', st).textContent = p < 35 ? '🏔️' : p < 75 ? '🌋💨' : '🌋🔥💥';
        $('#vCap', st).textContent = tx(U('كل إجابة صح بتسخّن الصهارة… وصّلها للثوران!', 'Each right answer heats the magma… make it erupt!', 'Chaque bonne réponse chauffe le magma… fais-le entrer en éruption !', 'Jede richtige Antwort heizt das Magma auf … bring den Vulkan zum Ausbruch!'));
      }
    },
    drought: {
      html: () => '<div class="lab-w lab-river" id="labW"><div class="lab-big" id="dLbl">💧 20%</div><div class="lab-meter"><i id="dBar" style="width:20%;background:#0ea5e9"></i></div><div class="lab-cap">' + esc(tx(U('كل إجابة صح بترفع مية النهر… وصّلها لـ 100%!', 'Each right answer raises the river… reach 100%!', 'Chaque bonne réponse fait monter la rivière… atteins 100 % !', 'Jede richtige Antwort füllt den Fluss … schaffe 100 %!'))) + '</div></div>',
      init(st) { this.st = st; },
      step(score) { const st = this.st; if (!st) return; const p = Math.min(100, 20 + score * 10); $('#dLbl', st).textContent = '💧 ' + p + '%'; $('#dBar', st).style.width = p + '%'; }
    },
    storm: {
      html: () => '<div class="lab-w lab-storm" id="labW"><div class="lab-cap">' + esc(tx(U('جاوب بسرعة قبل ما البرق يخلص الشريط! ⚡', 'Answer fast before the lightning bar runs out! ⚡', 'Réponds vite avant que la barre d’éclair se vide ! ⚡', 'Antworte schnell, bevor der Blitzbalken leer ist! ⚡'))) + '</div><div class="lab-meter"><i id="sBar" style="width:100%;background:#facc15"></i></div></div>',
      init(st) { this.st = st; },
      step() {},
      timer: 15
    },
    tsunami: {
      html: () => '<div class="lab-w lab-wave" id="labW"><div class="lab-big" id="tEm">🏖️</div><div class="lab-cap">' + esc(tx(U('كل إجابة صح بتقرّب الناس من المكان العالي الآمن ⛰️', 'Each right answer moves people closer to safe high ground ⛰️', 'Chaque bonne réponse rapproche les gens d’un endroit élevé et sûr ⛰️', 'Jede richtige Antwort bringt die Menschen näher an einen sicheren, hohen Ort ⛰️'))) + '</div><div class="lab-meter"><i id="tBar" style="width:0%;background:#06b6d4"></i></div></div>',
      init(st) { this.st = st; },
      step(score, n) { const st = this.st; if (!st) return; const p = Math.round(score / n * 100); $('#tBar', st).style.width = p + '%'; $('#tEm', st).textContent = p < 40 ? '🏖️' : p < 80 ? '🏃‍♂️🏃‍♀️' : '⛰️🎉'; }
    }
  };

  let tmr = null;
  const stopT = () => { clearInterval(tmr); tmr = null; };

  function starsOf(score, n) { return score >= n - 1 ? 3 : score >= Math.ceil(n * 0.6) ? 2 : 1; }
  function finishLab(id, stars, sub) {
    stopT();
    if (stars >= 2) { winGame(id); } // نجح: +20 نجمة أول مرة
    try { if (stars > (state.nbStars[id] || 0)) { state.nbStars[id] = stars; saveState(); } renderGamesHub(); } catch (e) { /* ignore */ }
    NBEnd.show({ stars, sub, onAgain: () => renderActiveGame() });
  }

  function quizLab(st, id) {
    const meta = LABS[id], w = W[id];
    const qs = shuffle(BANK[id]).slice(0, 8); const n = qs.length; let i = 0, score = 0;
    st.innerHTML = '<div class="nbx lab" dir="' + dir() + '"><div class="ghead"><h2>' + meta.icon + ' ' + esc(tx(meta.name)) + '</h2><div class="hud" id="labHud"></div></div>' +
      w.html() + '<div class="lab-q" id="labQ"></div></div>';
    w.init(st);
    const hud = () => ($('#labHud', st).innerHTML = '<span>' + esc(tx(T.q)) + ' ' + Math.min(i + 1, n) + '/' + n + '</span><span>⭐ ' + score + '</span>');
    function next() {
      stopT();
      if (!$('#labQ', st)) return; // اللاعب خرج من اللعبة قبل السؤال اللي بعده
      if (i >= n) { finishLab(id, starsOf(score, n), score + '/' + n + ' ' + tx(T.score)); return; }
      hud();
      const q = qs[i]; const opts = shuffle(q.o.map((o, k) => ({ o, ok: k === 0 })));
      const box = $('#labQ', st);
      box.innerHTML = '<p class="lab-qq">' + esc(tx(q.q)) + '</p><div class="lab-opts">' + opts.map((x, k) => '<button class="quiz-opt" data-k="' + k + '">' + esc(tx(x.o)) + '</button>').join('') + '</div>';
      let done = false;
      const answer = (k) => {
        if (done) return; done = true; stopT();
        const btns = Array.from(box.querySelectorAll('.quiz-opt')); btns.forEach((b) => (b.disabled = true));
        const right = k != null && opts[k].ok;
        if (right) { score++; btns[k].classList.add('correct'); }
        else { if (k != null) btns[k].classList.add('wrong'); else box.insertAdjacentHTML('beforeend', '<div class="lab-timeup">' + esc(tx(T.timeUp)) + '</div>'); btns[opts.findIndex((x) => x.ok)].classList.add('correct'); }
        if (!$('#labQ', st)) return;
        w.step(score, n); hud();
        i++; setTimeout(next, right ? 1100 : 1900);
      };
      box.onclick = (e) => { const b = e.target.closest('.quiz-opt'); if (b) answer(+b.dataset.k); };
      if (w.timer) {
        let left = w.timer; const bar = $('#sBar', st);
        tmr = setInterval(() => { left -= 0.1; if (bar) bar.style.width = Math.max(0, left / w.timer * 100) + '%'; if (left <= 0) answer(null); }, 100);
      }
    }
    next();
  }

  function memoryLab(st) {
    const meta = LABS.memory; let deck = [];
    MEM_PAIRS.forEach((p, id) => { deck.push({ id, t: tx(p[0]) }); deck.push({ id, t: tx(p[1]) }); });
    deck = shuffle(deck); let first = null, lock = false, matched = 0, moves = 0;
    st.innerHTML = '<div class="nbx lab" dir="' + dir() + '"><div class="ghead"><h2>' + meta.icon + ' ' + esc(tx(meta.name)) + '</h2><div class="hud" id="labHud"></div></div><div class="mem-grid lab-mem" id="labMem"></div></div>';
    const hud = () => ($('#labHud', st).innerHTML = '<span>' + matched + '/' + MEM_PAIRS.length + ' ' + esc(tx(T.pairs)) + '</span><span>' + esc(tx(T.moves)) + ': ' + moves + '</span>'); hud();
    const grid = $('#labMem', st);
    deck.forEach((item) => {
      const c = document.createElement('button'); c.className = 'mem-card'; c.textContent = '❓';
      c.addEventListener('click', () => {
        if (lock || c.classList.contains('flipped') || c.classList.contains('matched')) return;
        c.classList.add('flipped'); c.textContent = item.t;
        if (!first) { first = { c, item }; return; }
        lock = true; moves++; hud();
        if (first.item.id === item.id) {
          c.classList.add('matched'); first.c.classList.add('matched'); matched++; first = null; lock = false; hud();
          if (window.NBFb) NBFb.hit('ok');
          if (matched === MEM_PAIRS.length) { const s = moves <= 12 ? 3 : moves <= 18 ? 2 : 1; setTimeout(() => finishLab('memory', Math.max(2, s), tx(T.moves) + ': ' + moves), 600); }
        } else {
          if (window.NBFb) NBFb.hit('bad');
          setTimeout(() => { [c, first.c].forEach((x) => { x.classList.remove('flipped'); x.textContent = '❓'; }); first = null; lock = false; }, 800);
        }
      });
      grid.appendChild(c);
    });
  }

  const prevRender = renderActiveGame;
  renderActiveGame = function () {
    stopT(); close();
    const id = state.activeGame;
    const r = prevRender.apply(this, arguments); // بيقفل أي لعبة شغالة قبلها
    if (!LABS[id]) return r;
    stopT();
    const st = document.getElementById('gameStage');
    if (id === 'memory') memoryLab(st); else quizLab(st, id);
  };
  const prevApply = applyLanguage;
  applyLanguage = function () { const r = prevApply.apply(this, arguments); try { renderGamesHub(); } catch (e) { /* ignore */ } return r; };
  try { renderGamesHub(); } catch (e) { /* ignore */ }
})();

/* ===== أسهم الفصل اللي قبله / اللي بعده: في العربي (من اليمين للشمال) السهم اللي بيشاور شمال = الفصل الجاي ===== */
(function () {
  const p = document.getElementById('prevChBtn'), n = document.getElementById('nextChBtn'); if (!p || !n) return;
  function set() { const rtl = state.lang === 'ar'; p.textContent = rtl ? '▶' : '◀'; n.textContent = rtl ? '◀' : '▶'; }
  const prevApply = applyLanguage;
  applyLanguage = function () { const r = prevApply.apply(this, arguments); set(); return r; };
  set();
})();
