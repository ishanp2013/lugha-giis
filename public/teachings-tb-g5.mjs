/* Grade 5 textbook lessons: «العربية تجمعنا» Level 5, Volume 1 (UAE Ministry of Education).
   Written from the book's own passages, dictionary words and questions. The scan text was noisy OCR, so every lesson
   is marked review:true: a teacher should check the Arabic against the printed book. */

const q = (ar, en, options, answer, why) => ({ q: { ar, en }, options, answer, why });
const tf = (ar, en, truth, why) => ({ q: { ar, en }, options: ['✓ صحيح · True', '✗ خطأ · False'], answer: truth ? 0 : 1, why });
const base = { grade: 5, review: true, minutes: 35 };
const U1 = { unit: 'Unit 1 · Sports and Hobbies', unitAr: 'الْوَحْدَةُ الْأُولَى – الرِّيَاضَاتُ وَالْهِوَايَات' };
const U2 = { unit: 'Unit 2 · My Rights and Duties', unitAr: 'الْوَحْدَةُ الثَّانِيَة – حُقُوقِي وَوَاجِبَاتِي' };

export const TB_G5 = [
 {
  ...base, ...U1, id: 'tb-g5-ball-games', emoji: '⚽',
  title: 'Ball Games', titleAr: 'أَلْعَابُ الْكُرَة',
  objectives: [
   { ar: 'أَنْ أَسْتَمِعَ وَأَفْهَمَ الْمَعْنَى الْكُلِّيَّ فِي نَصٍّ وَصْفِيٍّ بَسِيط', en: 'Listen and understand the overall meaning of a simple descriptive text' },
   { ar: 'أَنْ أَقْرَأَ وَأُحَدِّدَ النِّقَاطَ الرَّئِيسَةَ فِي نَصٍّ مُوَسَّع', en: 'Read and find the main points of a longer text' },
   { ar: 'أَنْ أَكْتُبَ نَصًّا بَسِيطًا عَنْ لُعْبَتِي الْمُفَضَّلَة', en: 'Write a simple text about my favourite game' }
  ],
  starter: { ar: 'أَقْرَأُ الْعُنْوَان، ثُمَّ أَتَحَدَّثُ مَعَ زَمِيلِي عَنْ أَنْوَاعِ الْكُرَةِ الَّتِي أَعْرِفُهَا.', en: 'Read the title, then talk with a partner about the kinds of ball you know.' },
  words: [
   { ar: 'الْكُرَة', en: 'Ball', emoji: '⚽' }, { ar: 'الْحَجْم', en: 'Size', emoji: '📏' }, { ar: 'النَّوْع', en: 'Type / kind', emoji: '🏷️' }, { ar: 'مُسْتَدِير', en: 'Round', emoji: '🔵' },
   { ar: 'جَمَاعِيّ', en: 'Team (more than one person)', emoji: '👥' }, { ar: 'فَرْدِيّ', en: 'Individual', emoji: '🧍' }, { ar: 'الْبَيْضَوِيّ', en: 'Oval', emoji: '🏉' }, { ar: 'الْمُبَارَاة', en: 'Match', emoji: '🏆' }
  ],
  reading: { title: { ar: 'السَّاحِرَةُ الْمُسْتَدِيرَة', en: 'The round enchantress (football)' }, kind: 'text', lines: [
   { ar: 'كُرَةُ الْقَدَمِ هِيَ اللُّعْبَةُ الشَّعْبِيَّةُ الْأُولَى فِي الْعَالَمِ، وَلِأَنَّهَا سَحَرَتْ عُقُولَ أَكْثَرَ مِنْ مِلْيَارِ مُتَابِعٍ حَوْلَ الْعَالَمِ سُمِّيَتْ بِالسَّاحِرَةِ الْمُسْتَدِيرَة.', en: 'Football is the number one popular game in the world. It has charmed more than a billion followers, so it is called “the round enchantress”.' },
   { ar: 'وَهِيَ لُعْبَةٌ جَمَاعِيَّةٌ وَلَيْسَتْ فَرْدِيَّة، تَتَكَوَّنُ الْمُبَارَاةُ مِنْ فَرِيقَيْنِ فِي كُلٍّ مِنْهُمَا 11 لَاعِبًا.', en: 'It is a team game, not an individual one. A match has two teams with 11 players in each.' },
   { ar: 'يَفُوزُ الْفَرِيقُ الَّذِي يُسَجِّلُ أَهْدَافًا أَكْثَر، وَتَعْتَمِدُ هَذِهِ الرِّيَاضَةُ عَلَى مَهَارَةِ الْقَدَمَيْن.', en: 'The team that scores more goals wins, and the sport depends on skill with the feet.' },
   { ar: 'الْكُرَةُ مُسْتَدِيرَةُ الشَّكْلِ، مُحِيطُهَا 68 إِلَى 70 سَنْتِيمِتْرًا.', en: 'The ball is round, 68 to 70 cm around.' },
   { ar: 'الْمَلْعَبُ قِطْعَةٌ مِنَ الْأَرْضِ عَلَى شَكْلِ مُسْتَطِيلٍ مَفْرُوشٍ بِالْعُشْبِ الْأَخْضَر.', en: 'The pitch is a rectangle of land covered with green grass.' },
   { ar: 'تَتَكَوَّنُ الْمُبَارَاةُ مِنْ شَوْطَيْنِ، مُدَّةُ كُلِّ شَوْطٍ 45 دَقِيقَة، وَبَيْنَهُمَا اسْتِرَاحَةٌ مُدَّتُهَا 15 دَقِيقَة.', en: 'A match has two halves of 45 minutes each, with a 15-minute break between them.' },
   { ar: 'يَجِبُ أَنْ يَكُونَ فِي كُلِّ مُبَارَاةٍ 4 حُكَّام. وَيَكُونُ اللَّعِبُ بِالْأَرْجُلِ فَقَطْ مَا عَدَا حَارِسَ الْمَرْمَى، الَّذِي يَسْتَطِيعُ اللَّعِبَ بِيَدَيْهِ وَرِجْلَيْه.', en: 'Every match must have 4 referees. Play is with the feet only, except the goalkeeper, who may use his hands and feet.' }
  ] },
  questions: [
   q('عَدَدُ مُتَابِعِي كُرَةِ الْقَدَمِ حَوْلَ الْعَالَمِ أَكْثَرُ مِنْ ...', 'The number of football followers around the world is more than ...', ['أَلْف', 'مِلْيُون', 'مِلْيَار', 'عِشْرِينَ أَلْفًا'], 2, 'The text says more than a billion (مِلْيَار) followers.'),
   q('لُعْبَةُ كُرَةِ الْقَدَمِ لُعْبَةٌ ...', 'Football is a ___ game.', ['فَرْدِيَّة', 'ثُنَائِيَّة', 'جَمَاعِيَّة'], 2, 'It is a team game (جَمَاعِيَّة).'),
   q('الْمَلْعَبُ قِطْعَةٌ مِنَ الْأَرْضِ عَلَى شَكْلِ ...', 'The pitch is a piece of land shaped like a ...', ['دَائِرَة', 'مُرَبَّع', 'مُسْتَطِيل'], 2, 'The pitch is a rectangle (مُسْتَطِيل).'),
   q('عَدَدُ الْحُكَّامِ فِي كُلِّ مُبَارَاةٍ ...', 'The number of referees in each match is ...', ['ثَلَاثَة', 'أَرْبَعَة', 'خَمْسَة'], 1, 'The text says there must be 4 referees.'),
   q('كَمْ لَاعِبًا فِي كُلِّ فَرِيقٍ؟', 'How many players are in each team?', ['9', '11', '15'], 1, 'Each team has 11 players.'),
   q('مُدَّةُ كُلِّ شَوْطٍ ...', 'Each half lasts ...', ['15 دَقِيقَة', '30 دَقِيقَة', '45 دَقِيقَة'], 2, 'Each half is 45 minutes.'),
   tf('اللَّعِبُ بِالْيَدَيْنِ مَسْمُوحٌ لِحَارِسِ الْمَرْمَى.', 'The goalkeeper is allowed to play with his hands.', true, 'Only the goalkeeper may use his hands.'),
   q('«الْبَيْضَوِيّ» شَكْلٌ يُشْبِهُ ...', 'The word «الْبَيْضَوِيّ» (oval) describes a shape like ...', ['الْبَيْضَة', 'الدَّائِرَة', 'الْمُرَبَّع'], 0, 'Oval means egg-shaped (like a rugby ball).')
  ],
  pairs: { title: 'Match the word', items: [['Ball', 'الْكُرَة'], ['Match', 'الْمُبَارَاة'], ['Round', 'مُسْتَدِير'], ['Team (game)', 'جَمَاعِيّ'], ['Individual', 'فَرْدِيّ']], direction: 'en-ar' },
  discuss: [
   { ar: 'مَا لُعْبَتُكَ الْمُفَضَّلَة؟ وَلِمَاذَا؟', en: 'What is your favourite game? Why?' },
   { ar: 'مَا أَدَوَاتُ اللُّعْبَة؟ وَمَا شُرُوطُهَا؟', en: 'What equipment does the game need? What are its rules?' },
   { ar: 'مَا فَوَائِدُ اللُّعْبَةِ وَمَخَاطِرُهَا؟', en: 'What are the benefits and the risks of the game?' }
  ],
  identity: { ar: 'تَحْتَضِنُ الْإِمَارَاتُ فَعَالِيَّاتٍ رِيَاضِيَّةً عَالَمِيَّةً كَثِيرَة.', en: 'The UAE hosts many world-class sports events.' },
  exit: { ar: 'اُكْتُبْ جُمْلَتَيْنِ عَنْ لُعْبَتِكَ الْمُفَضَّلَة.', en: 'Write two sentences about your favourite game.' }
 },

 {
  ...base, ...U1, id: 'tb-g5-horse-riding', emoji: '🐎',
  title: 'Horse Riding', titleAr: 'رُكُوبُ الْخَيْل',
  objectives: [
   { ar: 'أَنْ أَسْتَمِعَ وَأُحَدِّدَ مَعْلُومَاتٍ مُحَدَّدَةً فِي نَصٍّ مُوَسَّع', en: 'Listen and find specific information in a longer text' },
   { ar: 'أَنْ أَقْرَأَ إِعْلَانَاتٍ وَأَسْتَنْتِجَ صِفَاتِهَا الْمُشْتَرَكَة', en: 'Read advertisements and work out what they have in common' },
   { ar: 'أَنْ أُصَمِّمَ إِعْلَانًا مُبْتَكَرًا', en: 'Design a creative advertisement' }
  ],
  starter: { ar: 'أَتَأَمَّلُ الصُّورَةَ وَأُنَاقِشُ زُمَلَائِي: مَاذَا تَعْرِفُ عَنْ رُكُوبِ الْخَيْل؟', en: 'Look at the picture and discuss: what do you know about horse riding?' },
  words: [
   { ar: 'فَارِس', en: 'Rider (knight)', emoji: '🏇' }, { ar: 'مُدَرِّب', en: 'Trainer / coach', emoji: '🧑‍🏫' }, { ar: 'حَوَاجِز', en: 'Obstacles / jumps', emoji: '🚧' }, { ar: 'سَرْج', en: 'Saddle', emoji: '🪑' },
   { ar: 'لِجَام', en: 'Bridle', emoji: '🐴' }, { ar: 'مِضْمَار', en: 'Race track', emoji: '🏟️' }, { ar: 'إِعْلَان', en: 'Advertisement', emoji: '📢' }, { ar: 'الْعَدُّ التَّنَازُلِيّ', en: 'Countdown', emoji: '⏳' }, { ar: 'جَوَائِز', en: 'Prizes', emoji: '🥇' }
  ],
  reading: { title: { ar: 'كَأْسُ دُبَيّ لِرُكُوبِ الْخَيْل', en: 'The Dubai World Cup' }, kind: 'text', lines: [
   { ar: 'يَفْتَتِحُ الشَّيْخُ مُحَمَّد بْنُ رَاشِد مِضْمَارَ كَأْسِ دُبَيّ لِرُكُوبِ الْخَيْل.', en: 'Sheikh Mohammed bin Rashid opens the Dubai World Cup racecourse.' },
   { ar: 'وَهُوَ يُعَدُّ أَغْنَى السِّبَاقَاتِ الْعَالَمِيَّة، حَيْثُ وَصَلَ مَجْمُوعُ جَوَائِزِهِ إِلَى 30 مِلْيُونَ دُولَار.', en: 'It is considered the richest race in the world, with total prizes reaching 30 million dollars.' },
   { ar: 'بَدَأَ الْعَدُّ التَّنَازُلِيُّ لِأَكْبَرِ حَدَثٍ عَالَمِيٍّ فِي دُبَيّ: كَأْسِ دُبَيّ لِرُكُوبِ الْخَيْل.', en: 'The countdown has begun for the biggest world event in Dubai: the Dubai World Cup.' },
   { ar: 'يُقَامُ هَذَا الْحَدَثُ الضَّخْمُ فِي آخِرِ شَهْرِ مَارِس مِنْ كُلِّ عَامٍ مُنْذُ سَنَةِ 1996، عَلَى مِضْمَارِ مَيْدَانِ دُبَيّ.', en: 'This huge event is held at the end of March every year since 1996, at the Meydan racecourse in Dubai.' },
   { ar: 'تَتَوَفَّرُ التَّذَاكِرُ مِنْ خِلَالِ الْمَوْقِعِ الرَّسْمِيِّ لِلْمُسَابَقَة.', en: 'Tickets are available through the official website of the competition.' }
  ] },
  questions: [
   q('مَتَى يُقَامُ كَأْسُ دُبَيّ لِرُكُوبِ الْخَيْل؟', 'When is the Dubai World Cup held?', ['فِي آخِرِ شَهْرِ مَارِس', 'فِي بِدَايَةِ يَنَايِر', 'فِي شَهْرِ يُونِيُو'], 0, 'It is held at the end of March every year.'),
   q('مُنْذُ أَيِّ سَنَةٍ يُقَامُ هَذَا الْحَدَث؟', 'Since which year has this event been held?', ['1996', '2006', '1986'], 0, 'The text says since 1996.'),
   q('أَيْنَ يُقَامُ السِّبَاق؟', 'Where is the race held?', ['عَلَى مِضْمَارِ مَيْدَانِ دُبَيّ', 'فِي أَبُوظَبِي', 'عَلَى الشَّاطِئ'], 0, 'On the Meydan racecourse in Dubai.'),
   tf('مَجْمُوعُ جَوَائِزِ كَأْسِ دُبَيّ يَصِلُ إِلَى 30 مِلْيُونَ دُولَار.', 'The total prizes of the Dubai World Cup reach 30 million dollars.', true, 'It is called the richest race in the world.'),
   q('مِنْ أَيْنَ تَتَوَفَّرُ التَّذَاكِر؟', 'Where are the tickets available?', ['مِنَ الْمَوْقِعِ الرَّسْمِيِّ', 'مِنَ الْمَدْرَسَة', 'مِنَ السُّوق'], 0, 'Through the official website.'),
   q('«الْعَدُّ التَّنَازُلِيّ» يَعْنِي ...', '«الْعَدُّ التَّنَازُلِيّ» means ...', ['الْعَدُّ مِنْ رَقْمٍ كَبِيرٍ إِلَى صِفْر', 'الْعَدُّ مِنْ وَاحِد', 'عَدُّ الْجَوَائِز'], 0, 'A countdown counts down towards the start.'),
   q('«الْمِضْمَار» هُوَ ...', '«الْمِضْمَار» is the ...', ['مَكَانُ السِّبَاق', 'نَوْعٌ مِنَ الطَّعَام', 'اسْمُ فَارِس'], 0, 'The racetrack where horses race.')
  ],
  pairs: { title: 'Match the word', items: [['Rider', 'فَارِس'], ['Saddle', 'سَرْج'], ['Bridle', 'لِجَام'], ['Prizes', 'جَوَائِز'], ['Advertisement', 'إِعْلَان']], direction: 'en-ar' },
  discuss: [
   { ar: 'أَتَخَيَّلُ أَنَّنِي أَعْمَلُ فِي الْإِذَاعَةِ: مَا أَسْئِلَتِي لِفَارِسٍ مَشْهُور؟', en: 'Imagine you work on the radio: what would you ask a famous rider?' },
   { ar: 'مَا وَسَائِلُ الْإِعْلَانِ عَنْ مُسَابَقَةٍ فِي الْمَدْرَسَة؟', en: 'How could you advertise a school competition?' },
   { ar: 'صَمِّمْ إِعْلَانًا: عُنْوَان، اسْمُ الْمُعْلِن، مَوْضُوعُ الْإِعْلَان.', en: 'Design an advert: a title, the advertiser’s name and the topic.' }
  ],
  identity: { ar: 'كَأْسُ دُبَيّ لِرُكُوبِ الْخَيْلِ يَجْمَعُ مُحِبِّي الْخَيْلِ مِنْ حَوْلِ الْعَالَم.', en: 'The Dubai World Cup brings horse lovers together from around the world.' },
  exit: { ar: 'اُذْكُرْ ثَلَاثَ كَلِمَاتٍ جَدِيدَةً تَعَلَّمْتَهَا.', en: 'Name three new words you learned.' }
 },

 {
  ...base, ...U1, id: 'tb-g5-running', emoji: '🏃',
  title: 'Running', titleAr: 'الْجَرْي',
  objectives: [
   { ar: 'أَنْ أَقْرَأَ رِسَالَةً شَخْصِيَّةً وَأُحَدِّدَ عَنَاصِرَهَا', en: 'Read a personal letter and find its parts' },
   { ar: 'أَنْ أَتَحَدَّثَ عَنْ تَجْرِبَةٍ شَخْصِيَّةٍ فِي مُسَابَقَة', en: 'Talk about a personal experience in a race' },
   { ar: 'أَنْ أَكْتُبَ رِسَالَةً بِاسْتِخْدَامِ تَعَابِيرَ جَدِيدَة', en: 'Write a letter using new expressions' }
  ],
  starter: { ar: 'هَلْ شَارَكْتَ فِي مُسَابَقَةِ جَرْيٍ؟ مَاذَا كَانَ شُعُورُكَ؟', en: 'Have you ever taken part in a running race? How did you feel?' },
  words: [
   { ar: 'الذَّهَبِيّ', en: 'Golden', emoji: '🥇' }, { ar: 'الْفِضِّيّ', en: 'Silver', emoji: '🥈' }, { ar: 'الْمِيدَالِيَّة', en: 'Medal', emoji: '🏅' }, { ar: 'مَارَاثُون', en: 'Marathon', emoji: '🏃' },
   { ar: 'ذَوُو الْهِمَم', en: 'People of determination', emoji: '💪' }, { ar: 'اشْتَقْتُ إِلَيْكَ', en: 'I miss you', emoji: '💌' }, { ar: 'الْحَفِيد', en: 'Grandson', emoji: '👦' }
  ],
  reading: { title: { ar: 'رِسَالَةٌ إِلَى جَدِّي', en: 'A letter to my grandfather' }, kind: 'text', lines: [
   { ar: 'جَدِّي الْعَزِيز، تَحِيَّةً طَيِّبَةً، وَبَعْدُ:', en: 'Dear grandfather, warm greetings, and then:' },
   { ar: 'أَتَمَنَّى أَنْ تَصِلَكَ رِسَالَتِي وَأَنْتَ فِي أَتَمِّ الصِّحَّةِ وَالسَّعَادَة. اشْتَقْتُ إِلَيْكَ كَثِيرًا.', en: 'I hope my letter reaches you in the best of health and happiness. I miss you very much.' },
   { ar: 'أَفْتَقِدُ الِاسْتِمَاعَ إِلَى قِصَصِكَ الْمُشَوِّقَة، وَالْجُلُوسَ مَعَ جَدَّتِي الْحَبِيبَة، وَتَنَاوُلَ طَعَامِهَا اللَّذِيذِ فِي مَزْرَعَتِكَ الْكَبِيرَة.', en: 'I miss listening to your exciting stories, sitting with my dear grandmother and eating her delicious food on your big farm.' },
   { ar: 'أُحِبُّ أَنْ أُخْبِرَكَ أَنَّنِي حَصَلْتُ عَلَى الْمِيدَالِيَّةِ الْفِضِّيَّةِ فِي الْجَرْيِ هَذَا الْعَامَ فِي الْمَدْرَسَة.', en: 'I would like to tell you that I won the silver medal in running at school this year.' },
   { ar: 'كُنْتُ حَزِينًا فِي الْبِدَايَةِ لِأَنَّنِي تَمَنَّيْتُ الذَّهَبِيَّة، لَكِنَّنِي قَرَّرْتُ أَنْ أَتَدَرَّبَ أَكْثَرَ لِتَكُونَ الذَّهَبِيَّةُ لِي فِي الْعَامِ الْقَادِم.', en: 'I was sad at first because I had hoped for gold, but I decided to train more so that gold will be mine next year.' },
   { ar: 'أُرْسِلُ لَكُمُ السَّلَامَ مِنْ أَبِي وَأُمِّي، وَسَوْفَ نَرَاكُمْ قَرِيبًا. حَفِيدُكُمُ الْمُحِبُّ، سُهَيْل.', en: 'I send you greetings from my father and mother, and we will see you soon. Your loving grandson, Suhail.' }
  ] },
  questions: [
   q('نَوْعُ هَذَا النَّصِّ ...', 'This text is a ...', ['رِسَالَة', 'قِصَّة', 'إِعْلَان'], 0, 'It is a personal letter (رِسَالَة).'),
   q('مَنْ كَاتِبُ الرِّسَالَة؟', 'Who wrote the letter?', ['سُهَيْل', 'سَامِر', 'الْجَدّ'], 0, 'It is signed by the grandson, Suhail.'),
   q('أَيَّ مِيدَالِيَّةٍ حَصَلَ عَلَيْهَا؟', 'Which medal did he win?', ['الْفِضِّيَّة', 'الذَّهَبِيَّة', 'الْبُرُونْزِيَّة'], 0, 'He won the silver medal.'),
   q('لِمَاذَا كَانَ حَزِينًا فِي الْبِدَايَة؟', 'Why was he sad at first?', ['تَمَنَّى الْمِيدَالِيَّةَ الذَّهَبِيَّة', 'خَسِرَ كُرَتَهُ', 'نَسِيَ كِتَابَهُ'], 0, 'He had hoped to win gold.'),
   q('مَاذَا قَرَّرَ أَنْ يَفْعَل؟', 'What did he decide to do?', ['أَنْ يَتَدَرَّبَ أَكْثَر', 'أَنْ يَتْرُكَ الْجَرْي', 'أَنْ يُسَافِر'], 0, 'He decided to train more.'),
   q('«اشْتَقْتُ إِلَيْكَ» تَعْبِيرٌ لِـ ...', '«اشْتَقْتُ إِلَيْكَ» is an expression for ...', ['الرَّغْبَةِ فِي اللِّقَاء', 'الشُّكْر', 'الِاعْتِذَار'], 0, 'It means “I miss you / I long to meet you”.'),
   q('مَاذَا تَعْنِي «ذَوُو الْهِمَم»؟', 'What does «ذَوُو الْهِمَم» mean?', ['أَصْحَابُ الِاحْتِيَاجَاتِ الْخَاصَّة', 'الرِّيَاضِيُّون', 'الْمُدَرِّبُون'], 0, 'It is the UAE term for people with special needs: people of determination.')
  ],
  pairs: { title: 'Match the word', items: [['Medal', 'الْمِيدَالِيَّة'], ['Marathon', 'مَارَاثُون'], ['Silver', 'الْفِضِّيّ'], ['Gold', 'الذَّهَبِيّ'], ['Grandson', 'الْحَفِيد']], direction: 'en-ar' },
  discuss: [
   { ar: 'أَتَحَدَّثُ عَنْ تَجْرِبَتِي فِي مُسَابَقَةِ الْجَرْيِ الَّتِي شَارَكْتُ فِيهَا.', en: 'Talk about your experience in a running race you joined.' },
   { ar: 'اُكْتُبْ رِسَالَةً إِلَى مُدَرِّبِكَ تَشْكُرُهُ فِيهَا.', en: 'Write a letter thanking your coach.' },
   { ar: 'تَعَابِيرُ مُفِيدَة: اشْتَقْتُ إِلَيْكَ – أَفْتَقِدُكَ كَثِيرًا – أَنْتَظِرُ عَوْدَتَكَ بِالسَّلَامَة – أَرَاكَ قَرِيبًا.', en: 'Useful phrases: I miss you – I miss you a lot – I await your safe return – see you soon.' }
  ],
  identity: { ar: 'تَدْعَمُ الْإِمَارَاتُ ذَوِي الْهِمَمِ فِي الرِّيَاضَةِ وَتَحْتَفِلُ بِإِنْجَازَاتِهِمْ.', en: 'The UAE supports people of determination in sport and celebrates their achievements.' },
  exit: { ar: 'اُكْتُبْ أَرْبَعَةَ عَنَاصِرَ فِي الرِّسَالَة: مِنْ، التَّارِيخ، الْمَوْضُوع، التَّوْقِيع.', en: 'Name four parts of a letter: from, date, subject, signature.' }
 },

 {
  ...base, ...U1, id: 'tb-g5-arts', emoji: '🎨',
  title: 'The Arts', titleAr: 'الْفُنُون',
  objectives: [
   { ar: 'أَنْ أَقْرَأَ نَصًّا عَنِ الْفُنُونِ الْعَالَمِيَّة', en: 'Read a text about world arts' },
   { ar: 'أَنْ أَتَحَدَّثَ عَنْ فَنٍّ أُحِبُّهُ', en: 'Talk about an art I like' },
   { ar: 'أَنْ أَكْتُبَ نَصًّا وَصْفِيًّا عَنْ هِوَايَتِي', en: 'Write a descriptive text about my hobby' }
  ],
  starter: { ar: 'أَيُّ الْفُنُونِ تُحِبُّ: الرَّسْم، النَّحْت، الرَّقْص؟', en: 'Which art do you like: drawing, sculpture or dance?' },
  words: [
   { ar: 'الْفُنُون', en: 'The arts', emoji: '🎭' }, { ar: 'الرَّسْم', en: 'Drawing / painting', emoji: '🖌️' }, { ar: 'النَّحْت', en: 'Sculpture', emoji: '🗿' }, { ar: 'التِّمْثَال', en: 'Statue', emoji: '🗽' },
   { ar: 'الْخَطُّ الْعَرَبِيّ', en: 'Arabic calligraphy', emoji: '✒️' }, { ar: 'الْهِوَايَة', en: 'Hobby', emoji: '🧶' }, { ar: 'الِابْتِسَامَة', en: 'Smile', emoji: '😊' }, { ar: 'الزُّجَاج', en: 'Glass', emoji: '🪟' }
  ],
  reading: { title: { ar: 'فُنُونٌ عَالَمِيَّة', en: 'World arts' }, kind: 'text', lines: [
   { ar: 'يُعْرَفُ الْفَنُّ بِأَنَّهُ تَصْمِيمُ شَيْءٍ جَدِيدٍ مُبْدِعٍ وَمُتْقَن، وَهُوَ يَحْتَاجُ إِلَى مَهَارَةٍ شَخْصِيَّة.', en: 'Art is designing something new, creative and well made, and it needs personal skill.' },
   { ar: 'الرَّسْم: لَوْحَةُ «الْمُونَالِيزَا» مِنْ أَشْهَرِ اللَّوْحَاتِ فِي الْعَالَم؛ لِأَنَّهَا تُوصَفُ بِالْغُمُوضِ وَالدِّقَّة. بَدَأَ «لِيُونَارْدُو دَافِنْشِي» رَسْمَهَا سَنَةَ 1503 وَانْتَهَى مِنْهَا سَنَةَ 1510.', en: 'Drawing: the Mona Lisa is one of the most famous paintings in the world because it is described as mysterious and precise. Leonardo da Vinci began it in 1503 and finished in 1510.' },
   { ar: 'النَّحْت: نَحَتَ الْمِصْرِيُّونَ الْقُدَمَاءُ تِمْثَالًا ضَخْمًا اسْمُهُ «أَبُو الْهَوْل»، وَهُوَ أَكْبَرُ التَّمَاثِيلِ فِي الْعَالَم، يَبْلُغُ طُولُهُ 73 مِتْرًا وَارْتِفَاعُهُ 20 مِتْرًا.', en: 'Sculpture: the ancient Egyptians carved a giant statue called Abu al-Hol (the Sphinx), the biggest statue in the world, 73 metres long and 20 metres high.' },
   { ar: 'الْمُدْهِشُ أَنَّهُ نُحِتَ مِنْ قِطْعَةٍ وَاحِدَةٍ مِنَ الْحَجَرِ عَلَى شَكْلِ جِسْمِ أَسَدٍ وَرَأْسِ مَلِك.', en: 'Amazingly, it was carved from one piece of stone in the shape of a lion’s body and a king’s head.' },
   { ar: 'الرَّقْص: ظَهَرَتْ رَقْصَةُ «الْفِلَامِنْكُو» فِي إِسْبَانِيَا قَدِيمًا، وَتَتَكَوَّنُ مِنْ ثَلَاثَةِ عَنَاصِر: الْغِنَاءِ وَالرَّقْصِ وَعَزْفِ الْجِيتَار.', en: 'Dance: Flamenco appeared long ago in Spain and has three elements: singing, dancing and playing the guitar.' },
   { ar: 'وَسِرُّ هَذِهِ الرَّقْصَةِ فِي الضَّرْبِ بِالْأَرْجُلِ عَلَى الْأَرْضِ لِلتَّعْبِيرِ عَنِ الرَّفْضِ وَطَلَبِ الْحُرِّيَّة.', en: 'Its secret is stamping the feet on the ground to express refusal and a call for freedom.' }
  ] },
  questions: [
   q('بِمَاذَا يُعْرَفُ الْفَنّ؟', 'What is art known as?', ['تَصْمِيمُ شَيْءٍ جَدِيدٍ مُبْدِعٍ وَمُتْقَن', 'كِتَابَةُ الْوَاجِب', 'لَعِبُ الْكُرَة'], 0, 'The text defines art as designing something new, creative and well made.'),
   q('لِمَاذَا لَوْحَةُ «الْمُونَالِيزَا» أَشْهَرُ لَوْحَةٍ فِي الْعَالَم؟', 'Why is the Mona Lisa the most famous painting?', ['لِأَنَّهَا تُوصَفُ بِالْغُمُوضِ وَالدِّقَّة', 'لِأَنَّهَا كَبِيرَة جِدًّا', 'لِأَنَّهَا مُلَوَّنَة'], 0, 'It is described as mysterious and precise.'),
   q('مَتَى انْتَهَى «دَافِنْشِي» مِنْ لَوْحَتِهِ؟', 'When did da Vinci finish his painting?', ['سَنَةَ 1510', 'سَنَةَ 1503', 'سَنَةَ 1610'], 0, 'He began in 1503 and finished in 1510.'),
   q('مَنْ نَحَتَ تِمْثَالَ «أَبُو الْهَوْل»؟', 'Who carved the Sphinx?', ['الْمِصْرِيُّونَ الْقُدَمَاء', 'الْإِسْبَان', 'الْيُونَان'], 0, 'The ancient Egyptians.'),
   q('كَمْ يَبْلُغُ طُولُ التِّمْثَال؟', 'How long is the statue?', ['73 مِتْرًا', '20 مِتْرًا', '100 مِتْر'], 0, '73 metres long and 20 metres high.'),
   q('مَا سِرُّ رَقْصَةِ «الْفِلَامِنْكُو»؟', 'What is the secret of Flamenco?', ['الضَّرْبُ بِالْأَرْجُلِ عَلَى الْأَرْض', 'الْجَرْيُ سَرِيعًا', 'اللَّعِبُ بِالْكُرَة'], 0, 'Stamping the feet on the ground to express refusal and freedom.'),
   q('«الِابْتِسَامَة» هِيَ ...', '«الِابْتِسَامَة» is ...', ['انْفِرَاجُ الشَّفَتَيْنِ لِلضَّحِكِ دُونَ صَوْت', 'الْبُكَاء', 'الْغَضَب'], 0, 'A smile: parting the lips to laugh without sound.')
  ],
  pairs: { title: 'Match the word', items: [['Drawing', 'الرَّسْم'], ['Sculpture', 'النَّحْت'], ['Statue', 'التِّمْثَال'], ['Hobby', 'الْهِوَايَة'], ['Arabic calligraphy', 'الْخَطُّ الْعَرَبِيّ']], direction: 'en-ar' },
  discuss: [
   { ar: 'أَخْتَارُ فَنًّا وَأَتَحَدَّثُ عَنْهُ دَقِيقَةً وَاحِدَة.', en: 'Choose one art and talk about it for one minute.' },
   { ar: 'مَا هِوَايَتُكَ الْفَنِّيَّةُ الْمُفَضَّلَة؟ صِفْهَا بِفِقْرَتَيْن.', en: 'What is your favourite art hobby? Describe it in two paragraphs.' }
  ],
  identity: { ar: 'تَزْدَهِرُ الْفُنُونُ فِي الْإِمَارَاتِ، وَنَرَى الْخَطَّ الْعَرَبِيَّ عَلَى مَبَانِي أَبُوظَبِي.', en: 'The arts flourish in the UAE, and we see Arabic calligraphy on buildings in Abu Dhabi.' },
  exit: { ar: 'اِذْكُرْ فَنَّيْنِ تَعَلَّمْتَهُمَا الْيَوْم.', en: 'Name two arts you learned about today.' }
 },

 {
  ...base, ...U1, id: 'tb-g5-reading', emoji: '📚',
  title: 'Reading', titleAr: 'الْقِرَاءَة',
  objectives: [
   { ar: 'أَنْ أَقْرَأَ حِوَارًا وَأُمَثِّلَ الْأَدْوَار', en: 'Read a dialogue and act out the roles' },
   { ar: 'أَنْ أُقَارِنَ بَيْنَ شَخْصِيَّتَيْنِ فِي الْحِوَار', en: 'Compare two characters in the dialogue' },
   { ar: 'أَنْ أَكْتُبَ رَأْيِي فِي كِتَابِي الْمُفَضَّل', en: 'Write my opinion about my favourite book' }
  ],
  starter: { ar: 'مَا أَنْوَاعُ الْقِصَصِ الَّتِي تُفَضِّلُ قِرَاءَتَهَا؟', en: 'What kinds of stories do you prefer to read?' },
  words: [
   { ar: 'الْكَاتِب', en: 'Writer', emoji: '✍️' }, { ar: 'الْمَوْسُوعَةُ الْعِلْمِيَّة', en: 'Science encyclopedia', emoji: '📘' }, { ar: 'الْمَعْرِض', en: 'Exhibition / fair', emoji: '🏛️' }, { ar: 'الطَّالِب', en: 'Student', emoji: '🧑‍🎓' },
   { ar: 'الْعِلْمِيَّة', en: 'Scientific', emoji: '🔬' }, { ar: 'الْخَيَالِيَّة', en: 'Imaginary / fantasy', emoji: '🧚' }, { ar: 'الذَّاكِرَة', en: 'Memory', emoji: '🧠' }, { ar: 'تَحَدِّي الْقِرَاءَةِ الْعَرَبِيّ', en: 'Arab Reading Challenge', emoji: '🏆' }
  ],
  reading: { title: { ar: 'فِي مَعْرِضِ الْكِتَاب', en: 'At the book fair' }, kind: 'dialogue', lines: [
   { who: 'سَمِير', ar: 'مَرْحَبًا يَا جَاك، كَيْفَ حَالُك؟ سَأَذْهَبُ الْيَوْمَ إِلَى مَعْرِضِ الْكِتَابِ الدَّوْلِيِّ فِي أَبُوظَبِي، هَلْ تُرِيدُ الذَّهَابَ مَعِي؟', en: 'Hello Jack, how are you? Today I will go to the International Book Fair in Abu Dhabi. Do you want to come with me?' },
   { who: 'جَاك', ar: 'أَهْلًا يَا سَمِير، فِكْرَةٌ رَائِعَة! أُحِبُّ الْكُتُبَ كَثِيرًا. يُسْعِدُنِي أَنْ أَذْهَبَ مَعَك.', en: 'Hello Samir, a great idea! I love books. I would be happy to go with you.' },
   { who: 'جَاك', ar: 'أَنَا مُتَشَوِّقٌ لِشِرَاءِ الْكُتُبِ الْخَيَالِيَّةِ الَّتِي أُسَافِرُ فِيهَا بِخَيَالِي إِلَى عَالَمٍ آخَرَ مُثِير. وَأَنْتَ، أَيَّ نَوْعٍ مِنَ الْكُتُبِ سَتَشْتَرِي؟', en: 'I am excited to buy fantasy books in which I travel with my imagination to another exciting world. And you, what kind of books will you buy?' },
   { who: 'سَمِير', ar: 'أَنَا سَأَشْتَرِي الْمَوْسُوعَةَ الْعِلْمِيَّة؛ لِأَنَّنِي أُحِبُّ أَنْ أَعْرِفَ شَيْئًا وَاحِدًا عَلَى الْأَقَلِّ عَنْ كُلِّ شَيْء.', en: 'I will buy the science encyclopedia because I like to know at least one thing about everything.' },
   { who: 'جَاك', ar: 'حَقًّا يَا سَمِير! وَهَلْ تَعْرِفُ أَنَّ الْقِرَاءَةَ أَيْضًا تُقَوِّي الذَّاكِرَةَ وَتَزِيدُ الْمَعْرِفَة؟', en: 'Really, Samir! And do you know that reading also strengthens memory and increases knowledge?' },
   { who: 'سَمِير', ar: 'كَانَتْ رِحْلَةً مُثِيرَةً حَقًّا، فَكَثْرَةُ الْقِرَاءَةِ تَجْعَلُنِي مُبْدِعًا.', en: 'It was a really exciting trip, because a lot of reading makes me creative.' }
  ] },
  questions: [
   q('إِلَى أَيْنَ سَيَذْهَبُ سَمِير؟', 'Where will Samir go?', ['مَعْرِضِ الْكِتَابِ الدَّوْلِيِّ فِي أَبُوظَبِي', 'الْمَلْعَب', 'الْمَدْرَسَة'], 0, 'He will go to the International Book Fair in Abu Dhabi.'),
   q('أَيُّ الْكُتُبِ سَيَشْتَرِي جَاك؟', 'Which books will Jack buy?', ['الْكُتُبُ الْخَيَالِيَّة', 'الْمَوْسُوعَةُ الْعِلْمِيَّة', 'كُتُبُ الطَّبْخ'], 0, 'He wants fantasy books to travel in his imagination.'),
   q('مَاذَا سَيَشْتَرِي سَمِير؟', 'What will Samir buy?', ['الْمَوْسُوعَةَ الْعِلْمِيَّة', 'الْقِصَصَ الْخَيَالِيَّة', 'الْمَجَلَّات'], 0, 'The science encyclopedia.'),
   q('لِمَاذَا يَشْتَرِي سَمِيرٌ الْمَوْسُوعَة؟', 'Why does Samir buy the encyclopedia?', ['لِيَعْرِفَ شَيْئًا عَنْ كُلِّ شَيْء', 'لِأَنَّهَا رَخِيصَة', 'لِيَرْسُم'], 0, 'He likes knowing at least one thing about everything.'),
   q('مَاذَا تَفْعَلُ الْقِرَاءَة؟', 'What does reading do?', ['تُقَوِّي الذَّاكِرَةَ وَتَزِيدُ الْمَعْرِفَة', 'تُنْسِينَا', 'تُتْعِبُ الْعَيْنَيْن فَقَط'], 0, 'Reading strengthens memory and increases knowledge.'),
   q('مَوْضُوعُ الْحِوَارِ الْمُنَاسِبُ هُوَ ...', 'The right topic of the dialogue is ...', ['زِيَارَةُ مَعْرِضِ الْكِتَاب', 'يَوْمُ الرِّيَاضَة', 'أَنْوَاعُ الطَّعَام'], 0, 'They talk about visiting a book fair.'),
   q('«الْخَيَالِيَّة» تَعْنِي ...', '«الْخَيَالِيَّة» means ...', ['لَيْسَ لَهَا وُجُودٌ حَقِيقِيّ', 'مَبْنِيَّةٌ عَلَى الْحَقَائِق', 'جَدِيدَة'], 0, 'Imaginary: it has no real existence.')
  ],
  pairs: { title: 'Match the word', items: [['Writer', 'الْكَاتِب'], ['Exhibition', 'الْمَعْرِض'], ['Memory', 'الذَّاكِرَة'], ['Student', 'الطَّالِب'], ['Scientific', 'الْعِلْمِيَّة']], direction: 'en-ar' },
  discuss: [
   { ar: 'مَا الشَّخْصِيَّةُ الَّتِي مَثَّلْتَهَا فِي الْكِتَاب؟', en: 'Which character did you act in the book?' },
   { ar: 'اُكْتُبْ: اسْمُ الْكِتَاب، نَوْعُهُ، أَهَمُّ الشَّخْصِيَّات، رَأْيِي فِيه.', en: 'Write: the book’s name, its type, the main characters and my opinion.' }
  ],
  identity: { ar: 'مَشْرُوعُ «تَحَدِّي الْقِرَاءَةِ الْعَرَبِيّ» يَغْرِسُ حُبَّ الْقِرَاءَةِ فِي نُفُوسِ الصِّغَار.', en: 'The Arab Reading Challenge project plants a love of reading in young people.' },
  exit: { ar: 'مَا الْكِتَابُ الَّذِي تَتَمَنَّى قِرَاءَتَهُ؟', en: 'Which book do you wish to read?' }
 },

 {
  ...base, ...U2, id: 'tb-g5-my-school', emoji: '🏫',
  title: 'In My School', titleAr: 'فِي مَدْرَسَتِي',
  objectives: [
   { ar: 'أَنْ أُصَنِّفَ الْحُقُوقَ وَالْوَاجِبَات', en: 'Sort rights and duties' },
   { ar: 'أَنْ أَقْرَأَ حِوَارًا قِرَاءَةً مُعَبِّرَة', en: 'Read a dialogue expressively' },
   { ar: 'أَنْ أَتَعَرَّفَ أَلِفَ تَنْوِينِ الْفَتْح', en: 'Recognise the alif of fatha tanween' }
  ],
  starter: { ar: 'مَا حُقُوقُكَ وَوَاجِبَاتُكَ فِي الْمَدْرَسَة؟', en: 'What are your rights and duties at school?' },
  words: [
   { ar: 'حُقُوق', en: 'Rights', emoji: '⚖️' }, { ar: 'وَاجِبَات', en: 'Duties / homework', emoji: '📝' }, { ar: 'الْقَوَانِينُ الْمَدْرَسِيَّة', en: 'School rules', emoji: '📜' }, { ar: 'مُدِيرُ الْمَدْرَسَة', en: 'School principal', emoji: '🧑‍💼' },
   { ar: 'آمِنَة', en: 'Safe', emoji: '🛡️' }, { ar: 'نَظِيفَة', en: 'Clean', emoji: '🧼' }, { ar: 'الْمَرْكَز', en: 'Centre', emoji: '🏢' }
  ],
  reading: { title: { ar: 'مَاذَا حَدَثَ الْيَوْمَ؟', en: 'What happened today?' }, kind: 'dialogue', lines: [
   { who: 'الْأُمّ', ar: 'مَرْحَبًا بِكُمْ يَا صِغَارِي، كَيْفَ كَانَ يَوْمُكُمْ؟', en: 'Welcome, my little ones. How was your day?' },
   { who: 'آدَم', ar: 'تَجْرِبَتِي الْيَوْمَ فِي الْمَدْرَسَةِ كَانَتْ سَعِيدَةً جِدًّا. لَقَدْ فَازَ صَفِّي بِالْمَرْكَزِ الْأَوَّلِ فِي اتِّبَاعِ الْقَوَانِينِ الْمَدْرَسِيَّة.', en: 'My experience at school today was very happy. My class won first place in following the school rules.' },
   { who: 'الْأُمّ', ar: 'يَا سَلَام! أَنَا فَخُورَةٌ جِدًّا بِكَ يَا آدَم. وَمَاذَا عَنْكَ يَا رَيَّان؟', en: 'Wow! I am very proud of you, Adam. And what about you, Rayyan?' },
   { who: 'رَيَّان', ar: 'بِالنِّسْبَةِ لِي كَانَتْ تَجْرِبَتِي صَعْبَةً الْيَوْم؛ لَقَدْ نَسِيتُ مَلَابِسَ الرِّيَاضَة، وَلِذَلِكَ خَسِرَ فَرِيقِي بِسَبَبِ عَدَمِ مُشَارَكَتِي فِي الْمُبَارَاة.', en: 'For me it was a hard experience today. I forgot my sports clothes, so my team lost because I could not join the match.' },
   { who: 'الْأُمّ', ar: 'لَا بَأْسَ يَا رَيَّان، الْمُهِمُّ أَنْ تَتَعَلَّمَ مِنْ هَذِهِ التَّجْرِبَةِ الصَّعْبَة.', en: 'Never mind, Rayyan. What matters is that you learn from this hard experience.' },
   { who: 'إِيمَا', ar: 'أَمَّا أَنَا فَقَدْ كَانَتْ تَجْرِبَتِي مُثِيرَة؛ حَيْثُ ذَهَبْتُ فِي رِحْلَةٍ إِلَى مَرْكَزِ مُحَمَّد بْنِ رَاشِدٍ لِلْفَضَاءِ مَعَ أَصْدِقَائِي، تَعَلَّمْنَا وَلَعِبْنَا وَضَحِكْنَا كَثِيرًا.', en: 'As for me, my experience was exciting: I went on a trip to the Mohammed bin Rashid Space Centre with my friends. We learned, played and laughed a lot.' }
  ] },
  questions: [
   q('كَيْفَ كَانَتْ تَجْرِبَةُ آدَمَ الْيَوْم؟', 'How was Adam’s experience today?', ['سَعِيدَة', 'صَعْبَة', 'مُمِلَّة'], 0, 'He said it was very happy.'),
   q('لِمَاذَا فَازَ صَفُّ آدَم؟', 'Why did Adam’s class win?', ['فِي اتِّبَاعِ الْقَوَانِينِ الْمَدْرَسِيَّة', 'فِي الْجَرْي', 'فِي الرَّسْم'], 0, 'It won first place in following the school rules.'),
   q('لِمَاذَا خَسِرَ فَرِيقُ رَيَّان؟', 'Why did Rayyan’s team lose?', ['لِأَنَّهُ نَسِيَ مَلَابِسَ الرِّيَاضَةِ فَلَمْ يُشَارِك', 'لِأَنَّهُ تَأَخَّر', 'لِأَنَّ الْمَلْعَبَ مُغْلَق'], 0, 'He forgot his sports clothes, so he could not take part.'),
   q('إِلَى أَيْنَ ذَهَبَتْ إِيمَا؟', 'Where did Emma go?', ['مَرْكَزِ مُحَمَّد بْنِ رَاشِدٍ لِلْفَضَاء', 'مَعْرِضِ الْكِتَاب', 'الْمَزْرَعَة'], 0, 'To the Mohammed bin Rashid Space Centre.'),
   q('مَاذَا قَالَتِ الْأُمُّ لِرَيَّان؟', 'What did the mother tell Rayyan?', ['الْمُهِمُّ أَنْ تَتَعَلَّمَ مِنَ التَّجْرِبَة', 'أَنْتَ مُخْطِئ', 'لَا تَذْهَبْ لِلْمَدْرَسَة'], 0, 'She said what matters is learning from the experience.'),
   q('أَيُّ الْكَلِمَاتِ فِيهَا أَلِفُ تَنْوِينِ الْفَتْح؟', 'Which word has the alif of fatha tanween?', ['قَلِيلًا', 'فَخُورَةً', 'مُسْتَشْفَى'], 0, 'قَلِيلًا ends with ـًا. فَخُورَةً ends with tā’ marbūṭa (no alif) and مُسْتَشْفَى is not tanween.'),
   q('أَيُّ الْكَلِمَاتِ فِيهَا أَلِفُ تَنْوِينِ الْفَتْح؟', 'Which word has the alif of fatha tanween?', ['مَرْكَزًا', 'سَمَاءٌ', 'أُمٌّ'], 0, 'مَرْكَزًا ends with ـًا. The others have tanween of damma.')
  ],
  pairs: { title: 'Match the word', items: [['Rights', 'حُقُوق'], ['Duties', 'وَاجِبَات'], ['Safe', 'آمِنَة'], ['Clean', 'نَظِيفَة'], ['School principal', 'مُدِيرُ الْمَدْرَسَة']], direction: 'en-ar' },
  discuss: [
   { ar: 'أَتَحَدَّثُ عَنْ تَجْرِبَةٍ شَخْصِيَّةٍ تُؤَكِّدُ أَهَمِّيَّةَ الْحُقُوقِ وَالْوَاجِبَات.', en: 'Talk about a personal experience that shows why rights and duties matter.' },
   { ar: 'اُقْتَرِحْ قَائِمَةً بِحُقُوقِ الطِّفْلِ وَوَاجِبَاتِهِ.', en: 'Suggest a list of children’s rights and duties.' }
  ],
  identity: { ar: 'يَحْتَفِلُ الْعَالَمُ بِحُقُوقِ الطِّفْلِ فِي الْعِشْرِينَ مِنْ نُوفَمْبِر.', en: 'The world celebrates children’s rights on 20 November.' },
  exit: { ar: 'اُكْتُبْ حَقًّا وَوَاجِبًا مِنْ حَيَاتِكَ الْمَدْرَسِيَّة.', en: 'Write one right and one duty from your school life.' }
 },

 {
  ...base, ...U2, id: 'tb-g5-my-home', emoji: '🏠',
  title: 'In My Home', titleAr: 'فِي بَيْتِي',
  objectives: [
   { ar: 'أَنْ أَسْتَمِعَ وَأَقْرَأَ قَوَائِمَ الْمَهَامِّ الْمَنْزِلِيَّة', en: 'Listen to and read household task lists' },
   { ar: 'أَنْ أُقَارِنَ بَيْنَ مَهَامِّ ثَلَاثَةِ أَصْدِقَاء', en: 'Compare the tasks of three friends' },
   { ar: 'أَنْ أَكْتُبَ فِقْرَةً عَنْ حُقُوقِي وَوَاجِبَاتِي فِي الْبَيْت', en: 'Write a paragraph about my rights and duties at home' }
  ],
  starter: { ar: 'مَاذَا تَفْعَلُ بَعْدَ عَوْدَتِكَ مِنَ الْمَدْرَسَة؟', en: 'What do you do after you come back from school?' },
  words: [
   { ar: 'قَائِمَة', en: 'List', emoji: '📋' }, { ar: 'نِصْفُ سَاعَة', en: 'Half an hour', emoji: '⏱️' }, { ar: 'أَعُود', en: 'I return', emoji: '↩️' }, { ar: 'أُشَاهِد', en: 'I watch', emoji: '📺' },
   { ar: 'الْمَهَامّ', en: 'Tasks', emoji: '✅' }, { ar: 'الْقَلَق', en: 'Worry', emoji: '😟' }, { ar: 'أَدْرُس', en: 'I study', emoji: '📖' }, { ar: 'الطَّوَارِئ', en: 'Emergencies', emoji: '🚑' }
  ],
  reading: { title: { ar: 'الْأَصْدِقَاءُ الثَّلَاثَة', en: 'The three friends' }, kind: 'text', lines: [
   { ar: 'اسْمِي سُوزَان، أَعُودُ كُلَّ يَوْمٍ مِنَ الْمَدْرَسَةِ مُتَحَمِّسَة، فَأَتَنَاوَلُ طَعَامِي ثُمَّ أَلْعَبُ مَعَ أَصْدِقَائِي.', en: 'My name is Susan. Every day I come back from school excited, so I eat and then play with my friends.' },
   { ar: 'بَعْدَ ذَلِكَ أُشَاهِدُ التِّلْفَازَ مَعَ أُسْرَتِي، وَأَخِيرًا أَسْتَعِدُّ لِلنَّوْم.', en: 'After that I watch TV with my family, and finally I get ready for bed.' },
   { ar: 'اسْمِي جُون، أُحِبُّ اللَّعِبَ مَعَ أَصْدِقَائِي كَثِيرًا، لَكِنِّي أُحِبُّ الْقِرَاءَةَ أَيْضًا.', en: 'My name is John. I love playing with my friends, but I also love reading.' },
   { ar: 'بَعْدَ الْمَدْرَسَةِ أَلْعَبُ لِمُدَّةِ سَاعَةٍ مَعَ أَصْدِقَائِي، ثُمَّ أَجْلِسُ مَعَ أُسْرَتِي لِيَتَحَدَّثَ كُلٌّ مِنَّا عَنْ يَوْمِه.', en: 'After school I play for an hour with my friends, then I sit with my family so each of us can talk about his day.' },
   { ar: 'اسْمِي سَارَة. كَمْ أُحِبُّ أَنْ أَلْعَبَ مَعَ أَصْدِقَائِي! لِذَلِكَ أَنْتَهِي أَوَّلًا مِنْ قَائِمَةِ الْمَهَامِّ الَّتِي تَبْدَأُ بِمُشَارَكَةِ أُسْرَتِي فِي تَنَاوُلِ الطَّعَامِ وَالْأَعْمَالِ الْمَنْزِلِيَّة.', en: 'My name is Sara. How I love playing with my friends! So I finish my task list first, which starts with sharing meals with my family and doing housework.' },
   { ar: 'ثُمَّ أَدْرُسُ لِمُدَّةِ سَاعَة، بَعْدَ ذَلِكَ أَلْعَبُ مَعَ أَصْدِقَائِي.', en: 'Then I study for an hour, and after that I play with my friends.' }
  ] },
  questions: [
   q('مَنْ يُحِبُّ الْقِرَاءَةَ أَيْضًا؟', 'Who also loves reading?', ['جُون', 'سُوزَان', 'سَارَة'], 0, 'John says he loves reading too.'),
   q('مَاذَا تَفْعَلُ سُوزَانُ أَخِيرًا؟', 'What does Susan do last?', ['تَسْتَعِدُّ لِلنَّوْم', 'تَلْعَبُ', 'تَدْرُس'], 0, 'She gets ready for bed.'),
   q('كَمْ مُدَّةَ يَلْعَبُ جُونُ مَعَ أَصْدِقَائِهِ؟', 'How long does John play with his friends?', ['سَاعَة', 'نِصْفَ سَاعَة', 'ثَلَاثَ سَاعَات'], 0, 'He plays for an hour.'),
   q('بِمَاذَا تَبْدَأُ قَائِمَةُ مَهَامِّ سَارَة؟', 'What does Sara’s task list start with?', ['مُشَارَكَةِ الْأُسْرَةِ فِي الطَّعَامِ وَالْأَعْمَالِ الْمَنْزِلِيَّة', 'اللَّعِب', 'مُشَاهَدَةِ التِّلْفَاز'], 0, 'It starts with sharing meals and housework with her family.'),
   q('كَمْ مُدَّةَ تَدْرُسُ سَارَة؟', 'How long does Sara study?', ['سَاعَة', 'سَاعَتَيْن', 'عَشْرَ دَقَائِق'], 0, 'She studies for an hour, then plays.'),
   q('«نِصْفُ سَاعَة» تَعْنِي ...', '«نِصْفُ سَاعَة» means ...', ['ثَلَاثِينَ دَقِيقَة', 'سِتِّينَ دَقِيقَة', 'عَشْرَ دَقَائِق'], 0, 'Half an hour is thirty minutes.'),
   q('«الْقَلَق» هُوَ ...', '«الْقَلَق» is ...', ['الِانْزِعَاجُ مِنْ شَيْء', 'الْفَرَح', 'النَّوْم'], 0, 'Worry: feeling uneasy about something.')
  ],
  pairs: { title: 'Match the word', items: [['List', 'قَائِمَة'], ['Tasks', 'الْمَهَامّ'], ['I study', 'أَدْرُس'], ['I watch', 'أُشَاهِد'], ['Half an hour', 'نِصْفُ سَاعَة']], direction: 'en-ar' },
  discuss: [
   { ar: 'أُقَارِنُ قَائِمَةَ مَهَامِّ بَيْتِي بِقَائِمَةِ زَمِيلِي: الْمُذَاكَرَة، اللَّعِب، النَّظَافَة، الْمُسَاعَدَة، وَقْتُ الْعَائِلَة.', en: 'Compare your home task list with a partner’s: studying, playing, cleaning, helping, family time.' },
   { ar: 'مَاذَا لَوْ كَانَ هُنَاكَ بَيْتٌ بِلَا قَوَاعِد؟ أَقْتَرِحُ نِظَامًا لِلْعَائِلَة.', en: 'What if a family lived in a house with no rules? Suggest a system for the family.' }
  ],
  identity: { ar: 'الْأُسْرَةُ هِيَ أَسَاسُ الْمُجْتَمَعِ فِي الْإِمَارَات.', en: 'The family is the foundation of society in the UAE.' },
  exit: { ar: 'اُكْتُبْ مَهَمَّتَيْنِ تَقُومُ بِهِمَا فِي بَيْتِكَ.', en: 'Write two tasks you do at home.' }
 },

 {
  ...base, ...U2, id: 'tb-g5-my-food', cover: 'Wheat', emoji: '🌾', minutes: 25,
  title: 'My Food', titleAr: 'طَعَامِي',
  objectives: [
   { ar: 'أَنْ أَتَعَلَّمَ مُفْرَدَاتٍ عَنِ الطَّعَامِ وَالزِّرَاعَة', en: 'Learn vocabulary about food and farming' },
   { ar: 'أَنْ أَسْتَخْدِمَ الْمُفْرَدَاتِ فِي جُمَل', en: 'Use the words in sentences' }
  ],
  starter: { ar: 'مَا طَعَامُكَ الْمُفَضَّل؟ وَلِمَاذَا؟', en: 'What is your favourite food? Why?' },
  words: [
   { ar: 'الْجُوع', en: 'Hunger', emoji: '🍽️' }, { ar: 'الْحَلّ', en: 'Solution', emoji: '💡' }, { ar: 'آلَات', en: 'Machines', emoji: '⚙️' }, { ar: 'مَصَانِع', en: 'Factories', emoji: '🏭' },
   { ar: 'الْقَمْح', en: 'Wheat', emoji: '🌾' }, { ar: 'الْمُشْكِلَة', en: 'Problem', emoji: '❗' }, { ar: 'التُّرْبَة', en: 'Soil', emoji: '🌱' }, { ar: 'الْحَصَاد', en: 'Harvest', emoji: '🧺' }
  ],
  reading: { title: { ar: 'جُمَلٌ مِنْ قَامُوسِي', en: 'Example sentences from my dictionary' }, kind: 'list', lines: [
   { ar: 'أَشْعُرُ بِالْجُوعِ عِنْدَ رُؤْيَةِ إِعْلَانَاتِ الطَّعَام.', en: 'I feel hungry when I see food adverts.' },
   { ar: 'وَجَدْتُ الْحَلَّ الصَّحِيحَ لِلْمَسْأَلَة.', en: 'I found the correct solution to the problem.' },
   { ar: 'لَدَيَّ عَدَدٌ مِنَ الْآلَاتِ الْمُوسِيقِيَّة.', en: 'I have a number of musical instruments.' },
   { ar: 'سَنَزُورُ مَصْنَعَ الْعَصِيرِ غَدًا.', en: 'We will visit the juice factory tomorrow.' },
   { ar: 'صَدِيقِي عِنْدَهُ حَسَاسِيَّةٌ مِنَ الْقَمْح.', en: 'My friend has an allergy to wheat.' },
   { ar: 'أَسْتَعِينُ بِوَالِدَيَّ عِنْدَمَا أَقَعُ فِي مُشْكِلَة.', en: 'I ask my parents for help when I have a problem.' },
   { ar: 'أَرْضٌ جَيِّدَةُ التُّرْبَة.', en: 'Land with good soil.' },
   { ar: 'وَقْتُ الْحَصَادِ مُتْعِبٌ لَكِنَّهُ مُمْتِع.', en: 'Harvest time is tiring but enjoyable.' }
  ] },
  questions: [
   q('«الْجُوع» هُوَ ...', '«الْجُوع» means ...', ['خُلُوُّ الْمَعِدَةِ مِنَ الطَّعَام', 'الشِّبَع', 'الْعَطَش'], 0, 'Hunger: an empty stomach.'),
   q('«الْقَمْح» ...', '«الْقَمْح» is ...', ['نَبَاتٌ عُشْبِيٌّ يَنْمُو فِي سَنَابِل', 'حَيَوَان', 'نَوْعٌ مِنَ الْأَلْعَاب'], 0, 'Wheat is a grass-like plant that grows in ears.'),
   q('«الْمَصْنَع» هُوَ ...', '«الْمَصْنَع» is ...', ['الْمَكَانُ الَّذِي تُمَارَسُ فِيهِ صِنَاعَةٌ مَا', 'مَكَانُ النَّوْم', 'مَكْتَبَة'], 0, 'A factory is a place where an industry is carried out.'),
   q('«الْحَصَاد» هُوَ ...', '«الْحَصَاد» is ...', ['مَا يُقْطَعُ مِنَ الزَّرْع', 'وَقْتُ النَّوْم', 'الْمَطَر'], 0, 'The harvest is what is cut from the crops.'),
   q('«التُّرْبَة» هِيَ ...', '«التُّرْبَة» is ...', ['طَبِيعَةُ الْأَرْض', 'نَوْعٌ مِنَ الطَّعَام', 'آلَةٌ مُوسِيقِيَّة'], 0, 'Soil: the nature of the ground.'),
   q('«الْمُشْكِلَة» هِيَ ...', '«الْمُشْكِلَة» is ...', ['الْقَضِيَّةُ الَّتِي تَحْتَاجُ إِلَى مُعَالَجَة', 'الْجَائِزَة', 'الْمَلْعَب'], 0, 'A problem is an issue that needs solving.')
  ],
  pairs: { title: 'Match the word', items: [['Wheat', 'الْقَمْح'], ['Harvest', 'الْحَصَاد'], ['Factories', 'مَصَانِع'], ['Soil', 'التُّرْبَة'], ['Solution', 'الْحَلّ']], direction: 'en-ar' },
  discuss: [
   { ar: 'طَعَامِيَ الْمُفَضَّلُ هُوَ ... لِأَنَّهُ ...', en: 'My favourite food is ... because ...' },
   { ar: 'أُقَارِنُ بَيْنَ رَأْيِ نَاصِرٍ وَمَارِك فِي الطَّعَام.', en: 'Compare Nasser’s and Mark’s opinions about food.' }
  ],
  identity: { ar: 'نَشْكُرُ الْمُزَارِعِينَ وَالْعَامِلِينَ فِي الْمَصَانِعِ عَلَى طَعَامِنَا.', en: 'We thank the farmers and factory workers for our food.' },
  exit: { ar: 'اِذْكُرْ ثَلَاثَ كَلِمَاتٍ جَدِيدَةً عَنِ الطَّعَام.', en: 'Name three new words about food.' }
 }
];
