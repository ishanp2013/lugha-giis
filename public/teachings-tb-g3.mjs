/* Grade 3 textbook lessons: UAE Ministry of Education "العربية تجمعنا" (Arabic for non-native speakers), Level 3, Volumes 1 and 3.
   Passages, dictionary words and questions follow the textbook; English translations are ours. Each lesson is flagged review:true for a teacher to check. */

const q = (ar, en, options, answer, why) => ({ q: { ar, en }, options, answer, why });
const tf = (ar, en, truth, why) => ({ q: { ar, en }, options: ['✓ صحيح · True', '✗ خطأ · False'], answer: truth ? 0 : 1, why });

export const TB_G3 = [
 {
  id: 'tb-g3-first-day', grade: 3, review: true, unit: 'Unit 1 · A Beautiful Day', unitAr: 'الوحدة الأولى – يَوْمٌ جَمِيلٌ', emoji: '🏫', minutes: 30,
  title: 'First Day at School', titleAr: 'أَوَّلَ يَوْمٍ فِي الْمَدْرَسَةِ',
  objectives: [
   { ar: 'أَنْ أُعَرِّفَ نَفْسِي وَأَتَحَدَّثَ عَنْ أَوَّلِ يَوْمٍ فِي الْمَدْرَسَةِ', en: 'Introduce myself and talk about the first day at school' },
   { ar: 'أَنْ أَقْرَأَ النَّشِيدَ وَأُرَدِّدَهُ بِالْإِيقَاعِ الصَّحِيحِ', en: 'Read and repeat the song with the right rhythm' },
   { ar: 'أَنْ أَتَعَرَّفَ التَّنْوِينَ', en: 'Recognise tanween (the -un / -an / -in ending)' }
  ],
  starter: { ar: 'أَوَّلَ يَوْمٍ فِي الْمَدْرَسَةِ كُنْتُ خَائِفًا أَوْ سَعِيدًا. كَيْفَ كُنْتَ أَنْتَ؟', en: 'On the first day of school I was afraid or happy. How were you?' },
  words: [
   { ar: 'الْمَدْرَسَة', en: 'School', emoji: '🏫' }, { ar: 'قَلَم', en: 'Pen', emoji: '🖊️' }, { ar: 'كِتَاب', en: 'Book', emoji: '📖' },
   { ar: 'السَّاحَة', en: 'Playground', emoji: '🛝' }, { ar: 'الْأَلْعَاب', en: 'Games', emoji: '🎲' }, { ar: 'عَقْل', en: 'Mind', emoji: '🧠' },
   { ar: 'جِسْم', en: 'Body', emoji: '🏃' }, { ar: 'الزِّيُّ الْمَدْرَسِيّ', en: 'School uniform', emoji: '👕' }, { ar: 'سَعِيد', en: 'Happy', emoji: '😊' }
  ],
  reading: { title: { ar: 'فِي مَدْرَسَتِي (نَشِيد)', en: 'In my school (song)' }, kind: 'list', lines: [
   { ar: 'فِي مَدْرَسَتِي أَتَعَلَّمُ', en: 'In my school I learn' },
   { ar: 'أَقْرَأُ، أَكْتُبُ، أَتَكَلَّمُ', en: 'I read, I write, I speak' },
   { ar: 'فِي صَفِّي قَلَمٌ وَكِتَابٌ', en: 'In my class there is a pen and a book' },
   { ar: 'فِي السَّاحَةِ أَحْلَى الْأَلْعَابُ', en: 'In the playground are the best games' },
   { ar: 'يَنْمُو عَقْلِي بِالْعِلْمِ', en: 'My mind grows with knowledge' },
   { ar: 'بِنَشَاطٍ يَنْمُو جِسْمِي', en: 'With activity my body grows' }
  ] },
  questions: [
   q('مَاذَا أَتَعَلَّمُ فِي مَدْرَسَتِي؟', 'What do I learn in my school?', ['أَقْرَأُ وَأَكْتُبُ وَأَتَكَلَّمُ', 'أَسْبَحُ وَأَرْكُضُ', 'أَطْبُخُ وَأَنَامُ'], 0, 'The song says: أَقْرَأُ، أَكْتُبُ، أَتَكَلَّمُ.'),
   q('مَاذَا فِي صَفِّي؟', 'What is in my class?', ['قَلَمٌ وَكِتَابٌ', 'سَيَّارَةٌ وَطَائِرَةٌ', 'بَحْرٌ وَجَبَلٌ'], 0, 'In my class: a pen and a book.'),
   q('أَيْنَ أَحْلَى الْأَلْعَابِ؟', 'Where are the best games?', ['فِي السَّاحَةِ', 'فِي الْمَطْبَخِ'], 0, 'The best games are in the playground (فِي السَّاحَةِ).'),
   q('مَاذَا يَنْمُو بِالْعِلْمِ؟', 'What grows with knowledge?', ['عَقْلِي', 'شَعْرِي', 'قَلَمِي'], 0, 'يَنْمُو عَقْلِي بِالْعِلْمِ: my mind grows with knowledge.'),
   q('مَاذَا يَنْمُو بِالنَّشَاطِ؟', 'What grows with activity?', ['جِسْمِي', 'كِتَابِي'], 0, 'بِنَشَاطٍ يَنْمُو جِسْمِي: my body grows with activity.'),
   q('أَيُّ كَلِمَةٍ فِيهَا تَنْوِينُ ضَمٍّ؟', 'Which word has damma tanween?', ['مَدْرَسَةٌ', 'مَدْرَسَةً', 'مَدْرَسَةٍ'], 0, 'Two dammas (ٌ) at the end show damma tanween: مَدْرَسَةٌ.'),
   q('كَيْفَ نُعَرِّفُ كَلِمَةَ «نَشَاط»؟', 'How do we make «نَشَاط» definite?', ['النَّشَاط', 'نَشَاطًا'], 0, 'Adding الـ makes a noun definite: نَشَاط → النَّشَاط.'),
   tf('فِي النَّشِيدِ: فِي السَّاحَةِ أَحْلَى الْأَلْعَابُ.', 'In the song, the best games are in the playground.', true, 'Yes, line 4 of the song.')
  ],
  pairs: { title: 'Match the word', items: [['School', 'الْمَدْرَسَة'], ['Pen', 'قَلَم'], ['Book', 'كِتَاب'], ['Playground', 'السَّاحَة'], ['Mind', 'عَقْل'], ['Body', 'جِسْم']], direction: 'en-ar' },
  discuss: [
   { ar: 'عَرِّفْ نَفْسَكَ: هَذَا أَنَا. اسْمِي ... أَنَا مِنْ ... عُمْرِي ...', en: 'Introduce yourself: This is me. My name is ... I am from ... I am ... years old.' },
   { ar: 'كَيْفَ شَعَرْتَ أَوَّلَ يَوْمٍ فِي الْمَدْرَسَةِ؟ خَائِفًا؟ سَعِيدًا؟', en: 'How did you feel on the first day of school? Afraid? Happy?' },
   { ar: 'أَيُّ لُعْبَةٍ تُحِبُّ فِي السَّاحَةِ؟', en: 'Which game do you like in the playground?' }
  ],
  identity: { ar: 'الْمَدْرَسَةُ بَيْتُنَا الثَّانِي، نَتَعَلَّمُ فِيهَا وَنَلْعَبُ مَعَ زُمَلَائِنَا.', en: 'School is our second home: we learn there and play with our classmates.' },
  exit: { ar: 'اُكْتُبْ جُمْلَتَيْنِ عَنْ مَدْرَسَتِكَ.', en: 'Write two sentences about your school.' }
 },

 {
  id: 'tb-g3-daily-routine', grade: 3, review: true, unit: 'Unit 1 · A Beautiful Day', unitAr: 'الوحدة الأولى – يَوْمٌ جَمِيلٌ', emoji: '⏰', minutes: 30,
  title: 'Every Morning (Daily Routine)', titleAr: 'صَبَاحَ كُلِّ يَوْمٍ',
  objectives: [
   { ar: 'أَنْ أَتَحَدَّثَ عَنْ رُوتِينِي الْيَوْمِيِّ', en: 'Talk about my daily routine' },
   { ar: 'أَنْ أَسْأَلَ بِـ «مَتَى؟» وَأُجِيبَ', en: 'Ask and answer with «مَتَى؟» (when?)' },
   { ar: 'أَنْ أَقْرَأَ نَصًّا عَنْ رُوتِينِ آدَمَ وَمَهَا', en: 'Read a text about the routines of Adam and Maha' }
  ],
  starter: { ar: 'مَتَى تَصْحُو مِنَ النَّوْمِ؟ مَاذَا تَأْكُلُ عَلَى الْفُطُورِ؟', en: 'When do you wake up? What do you eat for breakfast?' },
  words: [
   { ar: 'أَسْتَيْقِظُ', en: 'I wake up', emoji: '⏰' }, { ar: 'أَغْسِلُ وَجْهِي', en: 'I wash my face', emoji: '🧼' }, { ar: 'تَنْظِيفُ الْأَسْنَان', en: 'Brushing teeth', emoji: '🪥' },
   { ar: 'تَنَاوُلُ الطَّعَام', en: 'Eating a meal', emoji: '🍽️' }, { ar: 'الْغَدَاء', en: 'Lunch', emoji: '🍛' }, { ar: 'الْعَشَاء', en: 'Dinner', emoji: '🥘' },
   { ar: 'الْحَافِلَة', en: 'Bus', emoji: '🚌' }, { ar: 'سَرِير', en: 'Bed', emoji: '🛏️' }, { ar: 'صَبَاحًا', en: 'In the morning', emoji: '🌅' }, { ar: 'مَسَاءً', en: 'In the evening', emoji: '🌙' }
  ],
  reading: { title: { ar: 'رُوتِينُ آدَمَ وَمَهَا', en: 'The routine of Adam and Maha' }, kind: 'text', lines: [
   { ar: 'آدَم: صَبَاحَ كُلِّ يَوْمٍ أَسْتَيْقِظُ عَادَةً السَّاعَةَ 6 صَبَاحًا. أَسْتَحِمُّ وَأُمَشِّطُ شَعْرِي، ثُمَّ أَتَنَاوَلُ فُطُورِي: الْحُبُوبَ مَعَ الْحَلِيبِ.', en: 'Adam: Every morning I usually wake up at 6. I shower and comb my hair, then I eat breakfast: cereal with milk.' },
   { ar: 'أَذْهَبُ إِلَى الْمَدْرَسَةِ بِالْحَافِلَةِ السَّاعَةَ 7. تَنْتَهِي الْمَدْرَسَةُ السَّاعَةَ 2 وَالنِّصْفَ، وَأَصِلُ إِلَى الْبَيْتِ السَّاعَةَ 3 وَأَتَنَاوَلُ الْغَدَاءَ.', en: 'I go to school by bus at 7. School ends at half past 2, and I get home at 3 and eat lunch.' },
   { ar: 'بَعْدَ ذَلِكَ أَدْرُسُ لِمُدَّةِ سَاعَةٍ وَاحِدَةٍ. أَذْهَبُ إِلَى سَرِيرِي السَّاعَةَ 8 مَسَاءً.', en: 'After that I study for one hour. I go to bed at 8 in the evening.' },
   { ar: 'مَهَا: صَبَاحَ كُلِّ يَوْمٍ أَسْتَيْقِظُ عَادَةً السَّاعَةَ 7 صَبَاحًا. أُرَتِّبُ سَرِيرِي وَأَغْسِلُ وَجْهِي، ثُمَّ أَتَنَاوَلُ فُطُورِي: شَطِيرَةَ الْجُبْنِ وَالْبَيْضِ.', en: 'Maha: Every morning I usually wake up at 7. I make my bed and wash my face, then I eat breakfast: a cheese and egg sandwich.' },
   { ar: 'أَذْهَبُ بِالسَّيَّارَةِ إِلَى الْمَدْرَسَةِ السَّاعَةَ 8. تَنْتَهِي الْمَدْرَسَةُ السَّاعَةَ 2 وَالنِّصْفَ، وَأَصِلُ إِلَى الْبَيْتِ السَّاعَةَ 3 وَأَتَنَاوَلُ الْغَدَاءَ. بَعْدَ ذَلِكَ أَدْرُسُ لِمُدَّةِ سَاعَتَيْنِ.', en: 'I go to school by car at 8. School ends at half past 2, and I get home at 3 and eat lunch. After that I study for two hours.' }
  ] },
  questions: [
   q('مَتَى يَصْحُو آدَمُ مِنَ النَّوْمِ؟', 'When does Adam wake up?', ['السَّاعَةَ 6 صَبَاحًا', 'السَّاعَةَ 7 صَبَاحًا', 'السَّاعَةَ 8 مَسَاءً'], 0, 'Adam wakes at 6 in the morning.'),
   q('مَاذَا يَأْكُلُ آدَمُ عَلَى الْفُطُورِ؟', 'What does Adam eat for breakfast?', ['الْحُبُوبَ مَعَ الْحَلِيبِ', 'شَطِيرَةَ الْجُبْنِ وَالْبَيْضِ'], 0, 'Adam eats cereal with milk; the cheese and egg sandwich is Maha’s.'),
   q('كَيْفَ يَذْهَبُ آدَمُ إِلَى الْمَدْرَسَةِ؟', 'How does Adam go to school?', ['بِالْحَافِلَةِ', 'بِالسَّيَّارَةِ'], 0, 'Adam goes by bus (بِالْحَافِلَةِ).'),
   q('كَمْ سَاعَةً يَدْرُسُ آدَمُ؟', 'How many hours does Adam study?', ['سَاعَةً وَاحِدَةً', 'سَاعَتَيْنِ', 'ثَلَاثَ سَاعَاتٍ'], 0, 'Adam studies for one hour; Maha studies for two.'),
   q('مَتَى يَنَامُ آدَمُ؟', 'When does Adam go to bed?', ['السَّاعَةَ 8 مَسَاءً', 'السَّاعَةَ 6 صَبَاحًا'], 0, 'He goes to bed at 8 in the evening.'),
   q('مَتَى تَصْحُو مَهَا؟', 'When does Maha wake up?', ['السَّاعَةَ 7 صَبَاحًا', 'السَّاعَةَ 6 صَبَاحًا'], 0, 'Maha wakes at 7.'),
   q('كَيْفَ تَذْهَبُ مَهَا إِلَى الْمَدْرَسَةِ؟', 'How does Maha go to school?', ['بِالسَّيَّارَةِ', 'بِالْحَافِلَةِ'], 0, 'Maha goes by car (بِالسَّيَّارَةِ).'),
   tf('تَنْتَهِي الْمَدْرَسَةُ السَّاعَةَ 2 وَالنِّصْفَ.', 'School ends at half past two.', true, 'Both Adam and Maha say school ends at half past 2.')
  ],
  pairs: { title: 'Match the routine', items: [['I wake up', 'أَسْتَيْقِظُ'], ['Lunch', 'الْغَدَاء'], ['Dinner', 'الْعَشَاء'], ['Bus', 'الْحَافِلَة'], ['Bed', 'سَرِير'], ['I wash my face', 'أَغْسِلُ وَجْهِي']], direction: 'en-ar' },
  discuss: [
   { ar: 'مَتَى تَصْحُو مِنَ النَّوْمِ؟ مَتَى تَتَنَاوَلُ الْغَدَاءَ؟ مَاذَا تَفْعَلُ قَبْلَ النَّوْمِ؟', en: 'When do you wake up? When do you eat lunch? What do you do before bed?' },
   { ar: 'قَارِنْ رُوتِينَكَ بِرُوتِينِ زَمِيلِكَ.', en: 'Compare your routine with a classmate’s.' },
   { ar: 'صَبَاحًا أَقُومُ بِـ ... ظُهْرًا أَقُومُ بِـ ... مَسَاءً أَقُومُ بِـ ...', en: 'In the morning I ... at noon I ... in the evening I ...' }
  ],
  identity: { ar: 'يَبْدَأُ يَوْمُنَا بِالْهُدُوءِ وَالنَّشَاطِ، وَنَشْكُرُ اللَّهَ عَلَى كُلِّ يَوْمٍ جَدِيدٍ.', en: 'Our day starts calm and full of energy, and we thank God for every new day.' },
  exit: { ar: 'اُكْتُبْ ثَلَاثَةَ أَعْمَالٍ تَقُومُ بِهَا كُلَّ صَبَاحٍ.', en: 'Write three things you do every morning.' }
 },

 {
  id: 'tb-g3-won-prize', grade: 3, review: true, unit: 'Unit 1 · A Beautiful Day', unitAr: 'الوحدة الأولى – يَوْمٌ جَمِيلٌ', emoji: '🏆', minutes: 30,
  title: 'I Won a Prize', titleAr: 'فُزْتُ بِجَائِزَةٍ',
  objectives: [
   { ar: 'أَنْ أَتَحَدَّثَ عَنْ مُسَابَقَةٍ شَارَكْتُ فِيهَا', en: 'Talk about a competition I took part in' },
   { ar: 'أَنْ أَسْتَخْدِمَ عِبَارَاتِ التَّهْنِئَةِ', en: 'Use words of congratulation' },
   { ar: 'أَنْ أَقْرَأَ بِطَاقَةَ تَهْنِئَةٍ وَأُحَدِّدَ عَنَاصِرَهَا', en: 'Read a congratulation card and find its parts' }
  ],
  starter: { ar: 'هَلْ شَارَكْتَ فِي مُسَابَقَةٍ؟ هَلْ فُزْتَ بِجَائِزَةٍ؟', en: 'Have you taken part in a competition? Did you win a prize?' },
  words: [
   { ar: 'جَائِزَة', en: 'Prize', emoji: '🏆' }, { ar: 'مُسَابَقَة', en: 'Competition', emoji: '🏁' }, { ar: 'فَائِز', en: 'Winner', emoji: '🥇' },
   { ar: 'الْفَرِيق', en: 'Team', emoji: '👥' }, { ar: 'تَهْنِئَة', en: 'Congratulation', emoji: '🎉' }, { ar: 'مُسَابَقَةُ الرَّسْمِ', en: 'Drawing competition', emoji: '🎨' },
   { ar: 'الْجَرْي', en: 'Running', emoji: '🏃' }, { ar: 'رُكُوبُ الْخَيْل', en: 'Horse riding', emoji: '🏇' }, { ar: 'نَتِيجَةُ الْمُسَابَقَة', en: 'Competition result', emoji: '📋' }
  ],
  reading: { title: { ar: 'بِطَاقَةُ تَهْنِئَةٍ', en: 'A congratulation card' }, kind: 'text', lines: [
   { ar: 'أَنَا جَاك، شَارَكْتُ الْعَامَ الْمَاضِيَ فِي مُسَابَقَةِ الْجَرْيِ وَفُزْتُ بِالْجَائِزَةِ.', en: 'I am Jack. Last year I took part in the running competition and won the prize.' },
   { ar: 'إِلَى صَدِيقِي الْعَزِيزِ رَاشِد', en: 'To my dear friend Rashid' },
   { ar: 'مُبَارَكٌ فَوْزُكَ فِي مُسَابَقَةِ رُكُوبِ الْخَيْلِ،', en: 'Congratulations on your win in the horse riding competition,' },
   { ar: 'وَأُهَنِّئُكَ بِفَوْزِكَ بِالْمَرْكَزِ الْأَوَّلِ.', en: 'and I congratulate you on winning first place.' },
   { ar: 'صَدِيقُكَ سَعِيد', en: 'Your friend, Saeed' }
  ] },
  questions: [
   q('فِي أَيِّ مُسَابَقَةٍ شَارَكَ جَاك؟', 'Which competition did Jack take part in?', ['الْجَرْي', 'السِّبَاحَة', 'الرَّسْم'], 0, 'Jack took part in the running competition (مُسَابَقَةِ الْجَرْيِ).'),
   q('بِمَاذَا فَازَ جَاك؟', 'What did Jack win?', ['بِالْجَائِزَةِ', 'بِالْمَدْرَسَةِ'], 0, 'وَفُزْتُ بِالْجَائِزَةِ: and I won the prize.'),
   q('فِي أَيِّ مُسَابَقَةٍ فَازَ رَاشِد؟', 'In which competition did Rashid win?', ['رُكُوبِ الْخَيْلِ', 'الْجَرْيِ', 'كُرَةِ الْقَدَمِ'], 0, 'The card says: مُسَابَقَةِ رُكُوبِ الْخَيْلِ.'),
   q('بِأَيِّ مَرْكَزٍ فَازَ رَاشِد؟', 'Which place did Rashid win?', ['الْمَرْكَزِ الْأَوَّلِ', 'الْمَرْكَزِ الثَّانِي', 'الْمَرْكَزِ الثَّالِثِ'], 0, 'He won first place (الْمَرْكَزِ الْأَوَّلِ).'),
   q('مَنْ كَاتِبُ الْبِطَاقَةِ؟', 'Who wrote the card?', ['سَعِيد', 'رَاشِد'], 0, 'The card ends with: صَدِيقُكَ سَعِيد.'),
   q('إِلَى مَنْ كُتِبَتِ الْبِطَاقَةُ؟', 'Who is the card to?', ['رَاشِد', 'سَعِيد', 'جَاك'], 0, 'It begins: إِلَى صَدِيقِي الْعَزِيزِ رَاشِد.'),
   q('أَيُّ عِبَارَةٍ تُسْتَخْدَمُ لِلتَّهْنِئَةِ؟', 'Which phrase is used to congratulate?', ['مُبَارَكٌ فَوْزُكَ', 'مَعَ السَّلَامَةِ'], 0, 'مُبَارَكٌ فَوْزُكَ means “congratulations on your win”.'),
   tf('اسْمُ كَاتِبِ الْبِطَاقَةِ رَاشِد.', 'The writer of the card is called Rashid.', false, 'Rashid is the friend who won; the writer is Saeed.')
  ],
  pairs: { title: 'Match the word', items: [['Prize', 'جَائِزَة'], ['Competition', 'مُسَابَقَة'], ['Team', 'الْفَرِيق'], ['Congratulation', 'تَهْنِئَة'], ['Running', 'الْجَرْي'], ['Horse riding', 'رُكُوبُ الْخَيْل']], direction: 'en-ar' },
  discuss: [
   { ar: 'تَحَدَّثْ عَنْ مُسَابَقَةٍ شَارَكْتَ فِيهَا. كَيْفَ شَعَرْتَ؟', en: 'Talk about a competition you took part in. How did you feel?' },
   { ar: 'اُكْتُبْ بِطَاقَةَ تَهْنِئَةٍ لِصَدِيقٍ فَازَ: إِلَى مَنْ؟ مَوْضُوعُ التَّهْنِئَةِ؟ كَاتِبُ الْبِطَاقَةِ؟', en: 'Write a card for a friend who won: To whom? Subject of the congratulation? Who is it from?' },
   { ar: 'اذْكُرْ عِبَارَاتِ تَهْنِئَةٍ تَعْرِفُهَا.', en: 'Say congratulation phrases you know.' }
  ],
  identity: { ar: 'نَفْرَحُ لِنَجَاحِ أَصْدِقَائِنَا وَنُهَنِّئُهُمْ، فَالْمُشَارَكَةُ أَهَمُّ مِنَ الْفَوْزِ.', en: 'We are happy for our friends’ success and congratulate them; taking part matters more than winning.' },
  exit: { ar: 'اُكْتُبْ جُمْلَةَ تَهْنِئَةٍ لِصَدِيقٍ.', en: 'Write one congratulation sentence for a friend.' }
 },

 {
  id: 'tb-g3-school-activities', grade: 3, review: true, unit: 'Unit 1 · A Beautiful Day', unitAr: 'الوحدة الأولى – يَوْمٌ جَمِيلٌ', emoji: '🎨', minutes: 30,
  title: 'School Activities', titleAr: 'النَّشَاطُ الْمَدْرَسِيُّ',
  objectives: [
   { ar: 'أَنْ أُسَمِّيَ الْأَنْشِطَةَ الْمَدْرَسِيَّةَ', en: 'Name school activities' },
   { ar: 'أَنْ أَصِفَ نَشَاطِيَ الْمُفَضَّلَ وَأَذْكُرَ السَّبَبَ', en: 'Describe my favourite activity and give a reason' },
   { ar: 'أَنْ أَسْتَخْدِمَ «الـ» التَّعْرِيفِ', en: 'Use the definite article «الـ»' }
  ],
  starter: { ar: 'مَا نَشَاطُكَ الْمُفَضَّلُ فِي الْمَدْرَسَةِ؟ لِمَاذَا؟', en: 'What is your favourite school activity? Why?' },
  words: [
   { ar: 'التَّصْوِير', en: 'Photography', emoji: '📷' }, { ar: 'الْمُلَاكَمَة', en: 'Boxing', emoji: '🥊' }, { ar: 'السُّودُوكُو', en: 'Sudoku', emoji: '🔢' },
   { ar: 'الشَّطْرَنْج', en: 'Chess', emoji: '♟️' }, { ar: 'الْبَالِيه', en: 'Ballet', emoji: '🩰' }, { ar: 'السِّبَاحَة', en: 'Swimming', emoji: '🏊' },
   { ar: 'كُرَةُ الْقَدَم', en: 'Football', emoji: '⚽' }, { ar: 'بَرْمَجَةُ الرُّوبُوت', en: 'Robot programming', emoji: '🤖' }, { ar: 'الْقُفَّاز', en: 'Glove', emoji: '🧤' }
  ],
  reading: { title: { ar: 'نَشَاطِيَ الْمُفَضَّلُ', en: 'My favourite activity' }, kind: 'text', lines: [
   { ar: 'اسْمِي صُوفِي، نَشَاطِيَ الْمُفَضَّلُ هُوَ التَّصْوِيرُ، وَهُوَ نَشَاطٌ جَمِيلٌ وَمُمْتِعٌ؛ لِأَنَّنِي أَتَعَلَّمُ اسْتِخْدَامَ الْكَامِيرَا بِمَهَارَةٍ.', en: 'My name is Sophie. My favourite activity is photography. It is a beautiful and fun activity because I learn to use the camera skilfully.' },
   { ar: 'اسْمِي رَامِي، نَشَاطِيَ الْمُفَضَّلُ هُوَ الْمُلَاكَمَةُ، وَهُوَ نَشَاطٌ رَائِعٌ وَمُمْتِعٌ؛ لِأَنَّهُ يَجْعَلُنِي قَوِيًّا.', en: 'My name is Rami. My favourite activity is boxing. It is a wonderful and fun activity because it makes me strong.' },
   { ar: 'وَأَحْتَاجُ إِلَى الْقُفَّازِ لِيَحْمِيَ يَدَيَّ.', en: 'I need gloves to protect my hands.' },
   { ar: 'اسْمِي مَاكْس، نَشَاطِيَ الْمُفَضَّلُ هُوَ السُّودُوكُو، وَهُوَ نَشَاطٌ مُسَلٍّ مِنْ أَلْعَابِ الذَّكَاءِ؛ أَحْتَاجُ إِلَى اللَّوْحَةِ وَالْقَلَمِ لِكِتَابَةِ الْأَرْقَامِ.', en: 'My name is Max. My favourite activity is Sudoku. It is an entertaining brain game; I need the board and the pen to write the numbers.' }
  ] },
  questions: [
   q('مَا نَشَاطُ صُوفِي الْمُفَضَّلُ؟', 'What is Sophie’s favourite activity?', ['التَّصْوِيرُ', 'الْمُلَاكَمَةُ', 'السُّودُوكُو'], 0, 'Sophie loves photography (التَّصْوِير).'),
   q('لِمَاذَا تُحِبُّ صُوفِي التَّصْوِيرَ؟', 'Why does Sophie like photography?', ['لِأَنَّهَا تَتَعَلَّمُ اسْتِخْدَامَ الْكَامِيرَا', 'لِأَنَّهَا تَلْعَبُ بِالْكُرَةِ'], 0, 'She learns to use the camera skilfully.'),
   q('مَا نَشَاطُ رَامِي الْمُفَضَّلُ؟', 'What is Rami’s favourite activity?', ['الْمُلَاكَمَةُ', 'التَّصْوِيرُ', 'السُّودُوكُو'], 0, 'Rami loves boxing (الْمُلَاكَمَة).'),
   q('مَاذَا يَحْتَاجُ رَامِي؟', 'What does Rami need?', ['الْقُفَّازَ', 'الْقَلَمَ', 'الْكَامِيرَا'], 0, 'He needs gloves to protect his hands.'),
   q('لِمَاذَا يُحِبُّ رَامِي الْمُلَاكَمَةَ؟', 'Why does Rami like boxing?', ['لِأَنَّهَا تَجْعَلُهُ قَوِيًّا', 'لِأَنَّهَا هَادِئَةٌ'], 0, 'يَجْعَلُنِي قَوِيًّا: it makes me strong.'),
   q('مَاذَا يَحْتَاجُ مَاكْس لِلسُّودُوكُو؟', 'What does Max need for Sudoku?', ['اللَّوْحَةَ وَالْقَلَمَ', 'الْقُفَّازَ وَالْكُرَةَ', 'الْكَامِيرَا'], 0, 'He needs the board and the pen to write numbers.'),
   q('كَيْفَ نُعَرِّفُ كَلِمَةَ «مَدْرَسَةٌ»؟', 'How do we make «مَدْرَسَةٌ» definite?', ['الْمَدْرَسَةُ', 'مَدْرَسَةً'], 0, 'مَدْرَسَةٌ → الْمَدْرَسَةُ: add الـ and drop the tanween.'),
   tf('السُّودُوكُو نَشَاطٌ مِنْ أَلْعَابِ الذَّكَاءِ.', 'Sudoku is one of the brain games.', true, 'The text calls it مِنْ أَلْعَابِ الذَّكَاءِ.')
  ],
  pairs: { title: 'Match the activity', items: [['Photography', 'التَّصْوِير'], ['Boxing', 'الْمُلَاكَمَة'], ['Chess', 'الشَّطْرَنْج'], ['Swimming', 'السِّبَاحَة'], ['Football', 'كُرَةُ الْقَدَم'], ['Ballet', 'الْبَالِيه']], direction: 'en-ar' },
  discuss: [
   { ar: 'نَشَاطِيَ الْمُفَضَّلُ هُوَ ... لِأَنَّهُ ... وَأَحْتَاجُ إِلَى ...', en: 'My favourite activity is ... because ... and I need ...' },
   { ar: 'صِفِ النَّشَاطَ بِكَلِمَةٍ: جَدِيد، رَائِع، مُمِلّ، مُسَلٍّ، جَمِيل.', en: 'Describe an activity with a word: new, wonderful, boring, entertaining, beautiful.' },
   { ar: 'اِرْسُمِ النَّشَاطَ الَّذِي تُفَضِّلُهُ.', en: 'Draw the activity you prefer.' }
  ],
  identity: { ar: 'الْأَنْشِطَةُ الْمَدْرَسِيَّةُ تُنَمِّي مَهَارَاتِنَا وَتَجْمَعُنَا مَعَ أَصْدِقَائِنَا.', en: 'School activities build our skills and bring us together with friends.' },
  exit: { ar: 'اُكْتُبْ نَشَاطَكَ الْمُفَضَّلَ وَسَبَبَ حُبِّكَ لَهُ.', en: 'Write your favourite activity and why you like it.' }
 },

 {
  id: 'tb-g3-eid', grade: 3, review: true, unit: 'Unit 1 · A Beautiful Day', unitAr: 'الوحدة الأولى – يَوْمٌ جَمِيلٌ', emoji: '🌙', minutes: 30,
  title: 'It Is Eid Day', titleAr: 'إِنَّهُ يَوْمُ الْعِيدِ',
  objectives: [
   { ar: 'أَنْ أَتَحَدَّثَ عَنْ أَعْمَالِ يَوْمِ الْعِيدِ', en: 'Talk about what we do on Eid day' },
   { ar: 'أَنْ أَقْرَأَ نَصًّا عَنِ الْعِيدِ قِرَاءَةً صَحِيحَةً', en: 'Read a text about Eid correctly' },
   { ar: 'أَنْ أَسْتَخْدِمَ التَّعَجُّبَ بِـ «مَا أَجْمَلَ ...!»', en: 'Use exclamations like «مَا أَجْمَلَ ...!»' }
  ],
  starter: { ar: 'مَاذَا تَلْبَسُ وَمَاذَا تَأْكُلُ فِي يَوْمِ الْعِيدِ؟', en: 'What do you wear and eat on Eid day?' },
  words: [
   { ar: 'الْعِيد', en: 'Eid (festival)', emoji: '🌙' }, { ar: 'هَدَايَا', en: 'Gifts', emoji: '🎁' }, { ar: 'حَلْوَى', en: 'Sweets', emoji: '🍬' },
   { ar: 'عِيدِيَّة', en: 'Eidiya (Eid money gift)', emoji: '💵' }, { ar: 'أَقَارِب', en: 'Relatives', emoji: '👨‍👩‍👧‍👦' }, { ar: 'كَعْكُ الْعِيد', en: 'Eid cake', emoji: '🍪' },
   { ar: 'زِينَةُ الْعِيد', en: 'Eid decorations', emoji: '🎈' }, { ar: 'الْمَسْجِد', en: 'Mosque', emoji: '🕌' }
  ],
  reading: { title: { ar: 'إِنَّهُ يَوْمُ الْعِيدِ', en: 'It is Eid day' }, kind: 'text', lines: [
   { ar: 'فِي صَبَاحِ يَوْمِ الْعِيدِ أَصْحُو مُبَكِّرًا وَأَلْبَسُ مَلَابِسَ الْعِيدِ الْجَدِيدَةَ،', en: 'On the morning of Eid I wake up early and put on my new Eid clothes,' },
   { ar: 'ثُمَّ أَذْهَبُ مَعَ أُسْرَتِي إِلَى الصَّلَاةِ فِي الْمَسْجِدِ الْكَبِيرِ فِي دُبَيّ.', en: 'then I go with my family to prayer at the big mosque in Dubai.' },
   { ar: 'آخُذُ الْحَلْوَى وَالْعِيدِيَّةَ وَالْهَدَايَا الْجَمِيلَةَ ثُمَّ أَبْدَأُ بِزِيَارَةِ أَقَارِبِي وَأَصْدِقَائِي، وَنَقْضِي وَقْتًا مُمْتِعًا مَعًا.', en: 'I take the sweets, the Eidiya and the lovely gifts, then I start visiting my relatives and friends, and we spend a pleasant time together.' },
   { ar: 'أَنْتَظِرُ يَوْمَ الْعِيدِ لِكَيْ آكُلَ كَعْكَ الْعِيدِ اللَّذِيذَ، وَأُزَيِّنُ الْبَيْتَ بِالزِّينَةِ الْمُفْرِحَةِ.', en: 'I wait for Eid day so I can eat the delicious Eid cake, and I decorate the house with joyful decorations.' }
  ] },
  questions: [
   q('أَيْنَ يَذْهَبُ الْوَلَدُ فِي صَبَاحِ الْعِيدِ؟', 'Where does the boy go on Eid morning?', ['إِلَى الْمَسْجِدِ لِلصَّلَاةِ', 'إِلَى الْمَسْبَحِ', 'إِلَى الْمَدْرَسَةِ'], 0, 'He goes with his family to prayer at the mosque.'),
   q('مَاذَا يَأْخُذُ الْوَلَدُ فِي الْعِيدِ؟', 'What does the boy take on Eid?', ['الْحَلْوَى وَالْعِيدِيَّةَ وَالْهَدَايَا', 'الْكُتُبَ وَالْأَقْلَامَ'], 0, 'He takes sweets, Eidiya and gifts.'),
   q('مَنْ يَزُورُ الْوَلَدُ فِي الْعِيدِ؟', 'Whom does the boy visit on Eid?', ['أَقَارِبَهُ وَأَصْدِقَاءَهُ', 'مُعَلِّمَهُ فَقَطْ', 'الطَّبِيبَ'], 0, 'He visits his relatives and friends.'),
   q('لِمَاذَا يَنْتَظِرُ الْوَلَدُ يَوْمَ الْعِيدِ؟', 'Why does the boy wait for Eid day?', ['لِيَأْكُلَ كَعْكَ الْعِيدِ', 'لِيَذْهَبَ إِلَى الْمَدْرَسَةِ'], 0, 'He waits to eat the delicious Eid cake.'),
   q('مَاذَا يَلْبَسُ فِي الْعِيدِ؟', 'What does he wear on Eid?', ['مَلَابِسَ الْعِيدِ الْجَدِيدَةَ', 'الزِّيَّ الْمَدْرَسِيَّ'], 0, 'He puts on new Eid clothes.'),
   q('كَيْفَ يَسْتَيْقِظُ فِي صَبَاحِ الْعِيدِ؟', 'How does he wake up on Eid morning?', ['مُبَكِّرًا', 'مُتَأَخِّرًا'], 0, 'أَصْحُو مُبَكِّرًا: I wake up early.'),
   q('مَاذَا نَقُولُ لِلتَّعَجُّبِ مِنْ جَمَالِ السَّمَاءِ؟', 'What do we say to show wonder at the sky’s beauty?', ['مَا أَجْمَلَ السَّمَاءَ!', 'أَيْنَ السَّمَاءُ؟'], 0, 'مَا + أَفْعَلَ expresses wonder: مَا أَجْمَلَ السَّمَاءَ!'),
   tf('يَزُورُ الْوَلَدُ أَقَارِبَهُ وَأَصْدِقَاءَهُ فِي الْعِيدِ.', 'The boy visits relatives and friends on Eid.', true, 'Stated in the third line of the text.')
  ],
  pairs: { title: 'Match the Eid word', items: [['Gifts', 'هَدَايَا'], ['Sweets', 'حَلْوَى'], ['Relatives', 'أَقَارِب'], ['Eid cake', 'كَعْكُ الْعِيد'], ['Mosque', 'الْمَسْجِد'], ['Decorations', 'زِينَةُ الْعِيد']], direction: 'en-ar' },
  discuss: [
   { ar: 'تَحَدَّثْ عَنِ الْعِيدِ فِي بَلَدِكَ: الطَّعَامُ، الزِّينَةُ، الْمَلَابِسُ، الْهَدَايَا.', en: 'Talk about Eid in your country: food, decorations, clothes, gifts.' },
   { ar: 'اِقْتَرِحْ أَعْمَالًا أُخْرَى يَقُومُ بِهَا الْوَلَدُ يَوْمَ الْعِيدِ.', en: 'Suggest other things the boy could do on Eid day.' },
   { ar: 'قُلْ جُمْلَةً بِـ «مَا أَجْمَلَ ...!»', en: 'Say a sentence with «مَا أَجْمَلَ ...!»' }
  ],
  identity: { ar: 'فِي الْإِمَارَاتِ يَجْتَمِعُ النَّاسُ فِي الْعِيدِ لِلصَّلَاةِ وَزِيَارَةِ الْأَهْلِ وَالْفَرَحِ مَعًا.', en: 'In the UAE people gather on Eid for prayer, visiting family and sharing joy.' },
  exit: { ar: 'اُكْتُبْ ثَلَاثَةَ أَعْمَالٍ تَقُومُ بِهَا فِي يَوْمِ الْعِيدِ.', en: 'Write three things you do on Eid day.' }
 },

 {
  id: 'tb-g3-teacher', grade: 3, review: true, unit: 'Unit 2 · I Want to Be', unitAr: 'الوحدة الثانية – أُرِيدُ أَنْ أَكُونَ', emoji: '👩‍🏫', minutes: 30,
  title: 'The Teacher', titleAr: 'الْمُعَلِّمُ',
  objectives: [
   { ar: 'أَنْ أَقْرَأَ حِوَارًا فِي الصَّفِّ وَأُمَثِّلَ الْأَدْوَارَ', en: 'Read a classroom dialogue and act out the roles' },
   { ar: 'أَنْ أَسْتَخْدِمَ الْكَلِمَاتِ الْمُهَذَّبَةَ', en: 'Use polite words' },
   { ar: 'أَنْ أَتَعَرَّفَ الْفَاصِلَةَ', en: 'Recognise the comma' }
  ],
  starter: { ar: 'مَنْ مُعَلِّمُكَ الْمُفَضَّلُ؟ لِمَاذَا تُحِبُّهُ؟', en: 'Who is your favourite teacher? Why do you like them?' },
  words: [
   { ar: 'مُعَلِّمَة', en: 'Female teacher', emoji: '👩‍🏫' }, { ar: 'تَلَامِيذ', en: 'Pupils', emoji: '🧒' }, { ar: 'وَاجِب', en: 'Homework', emoji: '📝' },
   { ar: 'شَجَاعَة', en: 'Courage', emoji: '🦁' }, { ar: 'آسِفَة', en: 'Sorry (female)', emoji: '🙏' }, { ar: 'شُكْرًا', en: 'Thank you', emoji: '💐' },
   { ar: 'هَمْس', en: 'Whisper', emoji: '🤫' }, { ar: 'زَمِيل', en: 'Classmate', emoji: '🧑‍🤝‍🧑' }, { ar: 'مُدِير', en: 'Principal', emoji: '👨‍💼' }
  ],
  reading: { title: { ar: 'الْوَاجِبُ', en: 'The homework' }, kind: 'dialogue', lines: [
   { who: 'الْمُعَلِّمَة رِيم', ar: 'صَبَاحَ الْخَيْرِ أَيُّهَا التَّلَامِيذُ. هَلِ انْتَهَيْتُمْ مِنَ الْوَاجِبِ؟', en: 'Good morning, pupils. Have you finished the homework?' },
   { who: 'سَعِيد', ar: 'لَقَدِ انْتَهَيْتُ مِنْ نِصْفِهِ، لِأَنَّنِي وَجَدْتُ صُعُوبَةً فِي إِكْمَالِهِ.', en: 'I finished half of it, because I found it difficult to complete.' },
   { who: 'رَنَا', ar: 'آسِفَةٌ يَا مُعَلِّمَتِي، لَمْ أُحْضِرِ الْوَاجِبَ.', en: 'Sorry, teacher, I did not bring the homework.' },
   { who: 'الْمُعَلِّمَة رِيم', ar: 'لِمَاذَا لَمْ تُحْضِرِي الْوَاجِبَ؟', en: 'Why did you not bring the homework?' },
   { who: 'رَنَا', ar: 'أَمْسِ عَادَ أَبِي مِنَ السَّفَرِ وَجَلَسْتُ مَعَهُ حَتَّى الْمَسَاءِ.', en: 'Yesterday my father came back from travelling and I sat with him until the evening.' },
   { who: 'الْمُعَلِّمَة رِيم', ar: 'أَشْكُرُكِ يَا رَنَا عَلَى شَجَاعَتِكِ، وَعَلَيْكُمْ أَيُّهَا التَّلَامِيذُ احْتِرَامُ زُمَلَائِكُمْ.', en: 'Thank you, Rana, for your courage, and you, pupils, must respect your classmates.' }
  ] },
  questions: [
   q('مَا اسْمُ الْمُعَلِّمَةِ؟', 'What is the teacher’s name?', ['رِيم', 'رَنَا', 'مَهَا'], 0, 'The teacher is Reem (الْمُعَلِّمَة رِيم).'),
   q('مَنِ انْتَهَى مِنْ نِصْفِ الْوَاجِبِ؟', 'Who finished half of the homework?', ['سَعِيد', 'رَنَا'], 0, 'Saeed says: انْتَهَيْتُ مِنْ نِصْفِهِ.'),
   q('لِمَاذَا لَمْ يُكْمِلْ سَعِيد الْوَاجِبَ؟', 'Why did Saeed not complete the homework?', ['لِأَنَّهُ وَجَدَ صُعُوبَةً', 'لِأَنَّهُ كَانَ مُسَافِرًا'], 0, 'He found it difficult (وَجَدْتُ صُعُوبَةً).'),
   q('مَا سَبَبُ عَدَمِ إِحْضَارِ رَنَا لِلْوَاجِبِ؟', 'Why did Rana not bring the homework?', ['عَادَ أَبُوهَا مِنَ السَّفَرِ', 'نَسِيَتْ كِتَابَهَا', 'كَانَتْ مَرِيضَةً'], 0, 'Her father returned from travelling and she stayed with him.'),
   q('بِمَاذَا تُجِيبُ إِذَا قَالَ لَكَ أَحَدٌ «شُكْرًا»؟', 'What do you answer when someone says «شُكْرًا»?', ['عَفْوًا', 'آسِفٌ'], 0, 'The polite reply to thanks is عَفْوًا (you’re welcome).'),
   q('بِمَاذَا تُجِيبُ إِذَا قَالَ لَكَ أَحَدٌ «آسِفٌ»؟', 'What do you answer when someone says «آسِفٌ» (sorry)?', ['لَا بَأْسَ', 'شُكْرًا'], 0, 'The polite reply to sorry is لَا بَأْسَ (no problem).'),
   q('مَاذَا طَلَبَتِ الْمُعَلِّمَةُ مِنَ التَّلَامِيذِ؟', 'What did the teacher ask of the pupils?', ['احْتِرَامَ زُمَلَائِهِمْ', 'الْخُرُوجَ مِنَ الصَّفِّ'], 0, 'She said: احْتِرَامُ زُمَلَائِكُمْ.'),
   tf('قَالَتْ رَنَا إِنَّهَا آسِفَةٌ.', 'Rana said she was sorry.', true, 'Rana: آسِفَةٌ يَا مُعَلِّمَتِي.')
  ],
  pairs: { title: 'Match the word', items: [['Pupils', 'تَلَامِيذ'], ['Homework', 'وَاجِب'], ['Thank you', 'شُكْرًا'], ['Courage', 'شَجَاعَة'], ['Whisper', 'هَمْس'], ['Principal', 'مُدِير']], direction: 'en-ar' },
  discuss: [
   { ar: 'مَثِّلْ مَوْقِفًا مَعَ زَمِيلِكَ بِالْكَلِمَاتِ: شُكْرًا، عَفْوًا، آسِفَةٌ، لَا بَأْسَ.', en: 'Act out a situation with a classmate using: thank you, you’re welcome, sorry, no problem.' },
   { ar: 'أُرِيدُ أَنْ أَكُونَ مُعَلِّمًا لِكَيْ ...', en: 'I want to be a teacher so that ...' },
   { ar: 'اُكْتُبْ بِطَاقَةَ شُكْرٍ لِمُعَلِّمِكَ.', en: 'Write a thank-you card to your teacher.' }
  ],
  identity: { ar: 'نَحْتَرِمُ مُعَلِّمِينَا وَنَشْكُرُهُمْ؛ فَهُمْ يُعَلِّمُونَنَا الْعِلْمَ وَالْأَخْلَاقَ.', en: 'We respect and thank our teachers; they teach us knowledge and good manners.' },
  exit: { ar: 'اُكْتُبْ جُمْلَةً تَشْكُرُ فِيهَا مُعَلِّمَكَ.', en: 'Write one sentence thanking your teacher.' }
 },

 {
  id: 'tb-g3-doctor', grade: 3, review: true, unit: 'Unit 2 · I Want to Be', unitAr: 'الوحدة الثانية – أُرِيدُ أَنْ أَكُونَ', emoji: '🩺', minutes: 30,
  title: 'The Doctor', titleAr: 'الطَّبِيبُ',
  objectives: [
   { ar: 'أَنْ أَتَعَرَّفَ أَنْوَاعَ الْأَطِبَّاءِ وَأَدَوَاتِهِمْ', en: 'Learn kinds of doctors and their tools' },
   { ar: 'أَنْ أَقْرَأَ فِقْرَاتٍ عَنْ عَمَلِ الطَّبِيبِ', en: 'Read paragraphs about a doctor’s work' },
   { ar: 'أَنْ أَسْتَخْدِمَ الْفَاصِلَةَ وَالنُّقْطَةَ', en: 'Use the comma and the full stop' }
  ],
  starter: { ar: 'مَتَى زُرْتَ الطَّبِيبَ؟ مَاذَا حَدَثَ؟', en: 'When did you visit the doctor? What happened?' },
  words: [
   { ar: 'طَبِيب', en: 'Doctor', emoji: '👨‍⚕️' }, { ar: 'عِيَادَة', en: 'Clinic', emoji: '🏥' }, { ar: 'سَمَّاعَة', en: 'Stethoscope', emoji: '🩺' },
   { ar: 'مِيزَانُ الْحَرَارَة', en: 'Thermometer', emoji: '🌡️' }, { ar: 'مِنْظَارُ الْأُذُن', en: 'Ear scope', emoji: '👂' }, { ar: 'جِهَازُ الْأَشِعَّة', en: 'X-ray machine', emoji: '🩻' },
   { ar: 'عِظَام', en: 'Bones', emoji: '🦴' }, { ar: 'طَبِيبُ الْأَسْنَان', en: 'Dentist', emoji: '🦷' }, { ar: 'دَوَاء', en: 'Medicine', emoji: '💊' }
  ],
  reading: { title: { ar: 'مَنْ أَنَا؟ أَطِبَّاءُ مُخْتَلِفُونَ', en: 'Who am I? Different doctors' }, kind: 'text', lines: [
   { ar: 'أُحِبُّ الْحَيَوَانَاتِ، وَأُسَاعِدُ الْمَرِيضَ مِنْهَا حَيْثُ أَعْمَلُ فِي عِيَادَةِ الْحَيَوَانَاتِ، وَأَسْتَخْدِمُ السَّمَّاعَةَ ثُمَّ أَصِفُ الدَّوَاءَ.', en: 'I love animals and I help the sick ones, as I work in the animal clinic. I use the stethoscope and then prescribe medicine. (the vet)' },
   { ar: 'أَلْبَسُ مِعْطَفِيَ الْأَبْيَضَ وَأَذْهَبُ إِلَى الْمُسْتَشْفَى كُلَّ يَوْمٍ، أُعَالِجُ الْعِظَامَ الْمَكْسُورَةَ، وَأَسْتَخْدِمُ جِهَازَ الْأَشِعَّةِ لِأَعْرِفَ أَيْنَ الْكَسْرُ.', en: 'I put on my white coat and go to the hospital every day. I treat broken bones and use the X-ray machine to know where the break is. (the bone doctor)' },
   { ar: 'أَلْبَسُ مِعْطَفِيَ الْأَبْيَضَ، وَأَذْهَبُ إِلَى الْعِيَادَةِ كُلَّ يَوْمٍ، أَسْتَخْدِمُ مِيزَانَ الْحَرَارَةِ وَمِنْظَارَ الْأُذُنِ، وَأَصِفُ الدَّوَاءَ الَّذِي يُعَالِجُ الْمَرِيضَ.', en: 'I put on my white coat and go to the clinic every day. I use the thermometer and the ear scope and prescribe the medicine that treats the patient. (the ear, nose and throat doctor)' },
   { ar: 'مَاذَا حَدَثَ؟ لَا تَقْلَقْ، لَا بَأْسَ.', en: 'What happened? Don’t worry, it’s alright. (words a doctor says)' }
  ] },
  questions: [
   q('أَيْنَ يَعْمَلُ الطَّبِيبُ الْبَيْطَرِيُّ؟', 'Where does the vet work?', ['فِي عِيَادَةِ الْحَيَوَانَاتِ', 'فِي الْمَدْرَسَةِ', 'فِي الْمَطَارِ'], 0, 'The first paragraph says he works in the animal clinic.'),
   q('مَنْ يُعَالِجُ الْعِظَامَ الْمَكْسُورَةَ؟', 'Who treats broken bones?', ['طَبِيبُ الْعِظَامِ', 'الطَّبِيبُ الْبَيْطَرِيُّ'], 0, 'The bone doctor treats broken bones.'),
   q('مَاذَا يَسْتَخْدِمُ طَبِيبُ الْعِظَامِ لِيَعْرِفَ أَيْنَ الْكَسْرُ؟', 'What does the bone doctor use to find the break?', ['جِهَازَ الْأَشِعَّةِ', 'السَّمَّاعَةَ', 'الْقَلَمَ'], 0, 'He uses the X-ray machine (جِهَازَ الْأَشِعَّةِ).'),
   q('مَاذَا يَسْتَخْدِمُ طَبِيبُ الْأَنْفِ وَالْأُذُنِ؟', 'What does the ear, nose and throat doctor use?', ['مِيزَانَ الْحَرَارَةِ وَمِنْظَارَ الْأُذُنِ', 'جِهَازَ الْأَشِعَّةِ فَقَطْ'], 0, 'Third paragraph: the thermometer and the ear scope.'),
   q('مَاذَا يَلْبَسُ الطَّبِيبُ؟', 'What does the doctor wear?', ['مِعْطَفًا أَبْيَضَ', 'زِيًّا أَحْمَرَ'], 0, 'The doctor puts on a white coat (مِعْطَفِيَ الْأَبْيَضَ).'),
   q('مَاذَا يَصِفُ الطَّبِيبُ لِلْمَرِيضِ؟', 'What does the doctor prescribe for the patient?', ['الدَّوَاءَ', 'الْهَدَايَا', 'الطَّعَامَ'], 0, 'أَصِفُ الدَّوَاءَ: I prescribe the medicine.'),
   q('لِمَاذَا تُؤْلِمُ أَسْنَانُ سَام؟ (مِنَ الْحِوَارِ الْمَسْمُوعِ)', 'Why do Sam’s teeth hurt? (from the listening dialogue)', ['لِأَنَّهُ أَكَلَ الْمُثَلَّجَاتِ', 'لِأَنَّهُ سَبَحَ'], 0, 'In the listening activity the answer is: because he ate ice cream.'),
   tf('نَسْتَخْدِمُ النُّقْطَةَ عِنْدَ الِانْتِهَاءِ مِنَ الْكَلَامِ.', 'We use the full stop when we finish speaking.', true, 'The book: the comma separates sentences, the full stop ends the speech.')
  ],
  pairs: { title: 'Match the doctor’s word', items: [['Clinic', 'عِيَادَة'], ['Stethoscope', 'سَمَّاعَة'], ['Thermometer', 'مِيزَانُ الْحَرَارَة'], ['X-ray machine', 'جِهَازُ الْأَشِعَّة'], ['Bones', 'عِظَام'], ['Dentist', 'طَبِيبُ الْأَسْنَان']], direction: 'en-ar' },
  discuss: [
   { ar: 'مَنْ طَبِيبُكَ الْمُفَضَّلُ؟ مَاذَا يَسْتَخْدِمُ؟ أَيْنَ يَعْمَلُ؟', en: 'Who is your favourite doctor? What does he or she use? Where do they work?' },
   { ar: 'أُرِيدُ أَنْ أَكُونَ طَبِيبًا لِأَنَّنِي ...', en: 'I want to be a doctor because I ...' },
   { ar: 'اِلْعَبْ مَعَ زَمِيلِكَ: مَنْ أَنَا؟ اقْرَأْ فِقْرَةً وَهُوَ يَخْتَارُ الطَّبِيبَ.', en: 'Play “Who am I?” with a classmate: read a paragraph and they choose the doctor.' }
  ],
  identity: { ar: 'الطَّبِيبُ يُسَاعِدُ النَّاسَ وَالْحَيَوَانَاتِ، وَنَحْنُ نَشْكُرُهُ عَلَى عَمَلِهِ.', en: 'Doctors help people and animals, and we thank them for their work.' },
  exit: { ar: 'اُكْتُبْ جُمْلَتَيْنِ عَنْ طَبِيبٍ تُحِبُّهُ.', en: 'Write two sentences about a doctor you like.' }
 },

 {
  id: 'tb-g3-earth-day', grade: 3, review: true, unit: 'Unit 5 · Let Us Celebrate', unitAr: 'الوحدة الخامسة – هَيَّا نَحْتَفِلْ', emoji: '🌍', minutes: 30,
  title: 'The World Celebrates: Earth Day', titleAr: 'الْعَالَمُ يَحْتَفِلُ: يَوْمُ الْأَرْضِ',
  objectives: [
   { ar: 'أَنْ أَقْرَأَ نَصًّا عَنْ يَوْمِ الْأَرْضِ وَأُجِيبَ عَنْ أَسْئِلَتِهِ', en: 'Read a text about Earth Day and answer its questions' },
   { ar: 'أَنْ أَذْكُرَ طُرُقًا لِلْحِفَاظِ عَلَى الْبِيئَةِ', en: 'Name ways to look after the environment' },
   { ar: 'أَنْ أَسْتَخْدِمَ حَرْفَ الْجَرِّ «عَلَى / عَنْ»', en: 'Use the prepositions «عَلَى / عَنْ»' }
  ],
  starter: { ar: 'مَاذَا تَفْعَلُ لِتُحَافِظَ عَلَى كَوْكَبِ الْأَرْضِ نَظِيفًا؟', en: 'What do you do to keep planet Earth clean?' },
  words: [
   { ar: 'الْأَرْض', en: 'Earth', emoji: '🌍' }, { ar: 'أَشْجَار', en: 'Trees', emoji: '🌳' }, { ar: 'زِرَاعَةُ الْأَشْجَار', en: 'Planting trees', emoji: '🌱' },
   { ar: 'تَنْظِيفُ الشَّوَاطِئ', en: 'Cleaning beaches', emoji: '🏖️' }, { ar: 'إِعَادَةُ التَّدْوِير', en: 'Recycling', emoji: '♻️' }, { ar: 'الْمَاء', en: 'Water', emoji: '💧' },
   { ar: 'الْبِيئَة', en: 'Environment', emoji: '🌿' }, { ar: 'إِطْفَاءُ الْأَضْوَاء', en: 'Switching off lights', emoji: '💡' }
  ],
  reading: { title: { ar: 'يَوْمُ الْأَرْضِ', en: 'Earth Day' }, kind: 'text', lines: [
   { ar: 'الْيَوْمُ الثَّانِي وَالْعِشْرُونَ مِنْ شَهْرِ أَبْرِيل يَوْمٌ مُمَيَّزٌ وَجَمِيلٌ، إِذْ تَحْتَفِلُ مَدْرَسَتُنَا فِي هَذَا الْيَوْمِ مِنْ كُلِّ عَامٍ بِيَوْمِ الْأَرْضِ.', en: 'The twenty-second of April is a special and beautiful day, as our school celebrates Earth Day on this day every year.' },
   { ar: 'وَقَدْ بَدَأَ الْعَالَمُ يَحْتَفِلُ بِهَذَا الْيَوْمِ مُنْذُ عَامِ 1970 لِزِيَادَةِ الِاهْتِمَامِ بِكَوْكَبِ الْأَرْضِ وَحِمَايَةِ الْبِيئَةِ وَالْمُحَافَظَةِ عَلَيْهَا نَظِيفَةً.', en: 'The world began celebrating this day in 1970 to increase interest in planet Earth and to protect the environment and keep it clean.' },
   { ar: 'فَكَوْكَبُنَا جَمِيلٌ وَرَائِعٌ وَلَا بُدَّ أَنْ نُحَافِظَ عَلَيْهِ. فِي مَدْرَسَتِنَا نَحْتَفِلُ بِعِدَّةِ طَرَائِقَ مِنْهَا: زِرَاعَةُ الْأَشْجَارِ، وَإِطْفَاءُ الْأَضْوَاءِ، وَإِعَادَةُ التَّدْوِيرِ.', en: 'Our planet is beautiful and wonderful and we must look after it. In our school we celebrate in several ways, including planting trees, switching off lights and recycling.' },
   { ar: 'التَّقْلِيلُ مِنِ اسْتِهْلَاكِ الْمَاءِ، وَالْمُشَارَكَةُ فِي تَنْظِيفِ الشَّوَاطِئِ وَالْحَدَائِقِ، وَتَلْوِينُ الصُّوَرِ وَكِتَابَةُ الرَّسَائِلِ الَّتِي تُشَجِّعُ عَلَى الْحِفَاظِ عَلَى كَوْكَبِ الْأَرْضِ.', en: 'Using less water, helping to clean beaches and gardens, colouring pictures and writing messages that encourage looking after planet Earth.' },
   { ar: 'وَكَيْفَ تَحْتَفِلُونَ أَنْتُمْ بِيَوْمِ الْأَرْضِ؟', en: 'And how do you celebrate Earth Day?' }
  ] },
  questions: [
   q('مَتَى يَحْتَفِلُ الْعَالَمُ بِيَوْمِ الْأَرْضِ؟', 'When does the world celebrate Earth Day?', ['الثَّانِي وَالْعِشْرِينَ مِنْ أَبْرِيل', 'الْأَوَّلَ مِنْ يَنَايِر', 'الْعِشْرِينَ مِنْ مَارِس'], 0, 'The text says the twenty-second of April.'),
   q('مُنْذُ أَيِّ عَامٍ بَدَأَ الْعَالَمُ يَحْتَفِلُ بِهَذَا الْيَوْمِ؟', 'Since which year has the world celebrated this day?', ['1970', '2000'], 0, 'مُنْذُ عَامِ 1970: since 1970.'),
   q('لِمَاذَا يَحْتَفِلُ الْعَالَمُ بِيَوْمِ الْأَرْضِ؟', 'Why does the world celebrate Earth Day?', ['لِحِمَايَةِ الْبِيئَةِ وَالِاهْتِمَامِ بِالْأَرْضِ', 'لِلَّعِبِ فِي الْمَسْبَحِ'], 0, 'To increase interest in the Earth and protect the environment.'),
   q('أَيُّ عَمَلٍ مِنْ طُرُقِ الِاحْتِفَالِ فِي الْمَدْرَسَةِ؟', 'Which is one of the ways the school celebrates?', ['زِرَاعَةُ الْأَشْجَارِ', 'قَطْعُ الْأَشْجَارِ', 'تَرْكُ الْأَضْوَاءِ مُضَاءَةً'], 0, 'Planting trees is listed; the other two harm the environment.'),
   q('مَاذَا نَفْعَلُ بِالْمَاءِ فِي يَوْمِ الْأَرْضِ؟', 'What do we do about water on Earth Day?', ['نُقَلِّلُ اسْتِهْلَاكَهُ', 'نَزِيدُ اسْتِهْلَاكَهُ'], 0, 'التَّقْلِيلُ مِنِ اسْتِهْلَاكِ الْمَاءِ: using less water.'),
   q('جَمْعُ «شَجَرَة» هُوَ ...', 'The plural of «شَجَرَة» is ...', ['أَشْجَار', 'شَجَرُون'], 0, 'The text uses the plural أَشْجَار in زِرَاعَةُ الْأَشْجَارِ.'),
   q('أَيُّ جُمْلَةٍ صَحِيحَةٌ؟', 'Which sentence is correct?', ['حَافِظْ عَلَى كَوْكَبِ الْأَرْضِ', 'حَافِظْ عَنْ كَوْكَبِ الْأَرْضِ'], 0, 'The book’s examples: حَافِظْ عَلَى ... and اكْتُبْ عَنْ ...'),
   tf('تَحْتَفِلُ الْمَدْرَسَةُ بِتَنْظِيفِ الشَّوَاطِئِ وَالْحَدَائِقِ.', 'The school celebrates by cleaning beaches and gardens.', true, 'Stated in the fourth line.')
  ],
  pairs: { title: 'Match the word', items: [['Earth', 'الْأَرْض'], ['Trees', 'أَشْجَار'], ['Water', 'الْمَاء'], ['Environment', 'الْبِيئَة'], ['Recycling', 'إِعَادَةُ التَّدْوِير'], ['Planting trees', 'زِرَاعَةُ الْأَشْجَار']], direction: 'en-ar' },
  discuss: [
   { ar: 'كَيْفَ تَحْتَفِلُ أَنْتَ بِيَوْمِ الْأَرْضِ؟', en: 'How do you celebrate Earth Day?' },
   { ar: 'صَمِّمْ مُلْصَقًا: عُنْوَانٌ جَاذِبٌ وَعِبَارَةٌ تُشَجِّعُ عَلَى الْمُحَافَظَةِ عَلَى الْأَرْضِ.', en: 'Design a poster: an attractive title and a phrase that encourages looking after the Earth.' },
   { ar: 'اذْكُرْ ثَلَاثَةَ أَشْيَاءَ تُسَاعِدُ الْبِيئَةَ.', en: 'Name three things that help the environment.' }
  ],
  identity: { ar: 'تَهْتَمُّ دَوْلَةُ الْإِمَارَاتِ بِالْبِيئَةِ وَزِرَاعَةِ الْأَشْجَارِ، وَنَحْنُ نُشَارِكُ فِي حِمَايَةِ كَوْكَبِنَا.', en: 'The UAE cares about the environment and planting trees, and we take part in protecting our planet.' },
  exit: { ar: 'اُكْتُبْ جُمْلَةً عَنْ يَوْمِ الْأَرْضِ.', en: 'Write one sentence about Earth Day.' }
 },

 {
  id: 'tb-g3-new-baby', grade: 3, review: true, unit: 'Unit 5 · Let Us Celebrate', unitAr: 'الوحدة الخامسة – هَيَّا نَحْتَفِلْ', emoji: '👶', minutes: 30,
  title: 'A New Baby', titleAr: 'مَوْلُودٌ جَدِيدٌ',
  objectives: [
   { ar: 'أَنْ أَقْرَأَ عَنِ احْتِفَالَاتِ الْمَوْلُودِ الْجَدِيدِ فِي بِلَادٍ مُخْتَلِفَةٍ', en: 'Read how different countries celebrate a new baby' },
   { ar: 'أَنْ أُهَنِّئَ بِالْمَوْلُودِ الْجَدِيدِ', en: 'Congratulate someone on a new baby' },
   { ar: 'أَنْ أَكْتُبَ دَعْوَةً لِحُضُورِ حَفْلٍ', en: 'Write an invitation to a party' }
  ],
  starter: { ar: 'كَيْفَ تَحْتَفِلُ أُسْرَتُكَ بِالْمَوْلُودِ الْجَدِيدِ؟', en: 'How does your family celebrate a new baby?' },
  words: [
   { ar: 'مَوْلُود', en: 'Newborn baby', emoji: '👶' }, { ar: 'حَفْل', en: 'Party', emoji: '🎉' }, { ar: 'زُوَّار', en: 'Visitors', emoji: '🚪' },
   { ar: 'الْقَمَر', en: 'The moon', emoji: '🌕' }, { ar: 'عَجِين', en: 'Dough', emoji: '🥖' }, { ar: 'الْهَرِيس', en: 'Harees (a dish)', emoji: '🍲' },
   { ar: 'نُقُود', en: 'Money (coins)', emoji: '🪙' }, { ar: 'هَدَايَا', en: 'Gifts', emoji: '🎁' }, { ar: 'مَبْرُوك', en: 'Congratulations', emoji: '🥳' }
  ],
  reading: { title: { ar: 'احْتِفَالَاتُ الْمَوْلُودِ الْجَدِيدِ', en: 'Celebrating a new baby' }, kind: 'text', lines: [
   { ar: 'فِي الْبَرَازِيلِ نَحْتَفِلُ بِالْمَوْلُودِ الْجَدِيدِ بِإِعْطَاءِ الْهَدَايَا لِلزُّوَّارِ الَّذِينَ يَأْتُونَ لِلتَّهْنِئَةِ بِالْمَوْلُودِ.', en: 'In Brazil we celebrate a new baby by giving gifts to the visitors who come to congratulate on the baby.' },
   { ar: 'فِي الصِّينِ، عِنْدَمَا يُصْبِحُ الطِّفْلُ فِي عُمْرِ الشَّهْرِ، يُسَمَّى هَذَا الْحَفْلُ «اكْتِمَالَ الْقَمَرِ»، يَأْتِي الزُّوَّارُ وَيُقَدِّمُونَ الْهَدَايَا لِلْمَوْلُودِ.', en: 'In China, when the child is one month old, the party is called “the full moon”; visitors come and give gifts to the baby.' },
   { ar: 'فِي الْيَابَانِ، عِنْدَمَا يُصْبِحُ عُمْرُ الطِّفْلِ أُسْبُوعًا، يَتَجَمَّعُ الزُّوَّارُ لِتَسْمِيَةِ الطِّفْلِ، وَيُسَمَّى هَذَا الْحَفْلُ «أُوشِيشَا».', en: 'In Japan, when the child is one week old, visitors gather to name the child, and this party is called “Oshichiya”.' },
   { ar: 'فِي الْهِنْدِ نَحْتَفِلُ بِحَلْقِ شَعْرِ الطِّفْلِ عِنْدَمَا يُولَدُ، ثُمَّ يُغَطَّى رَأْسُ الطِّفْلِ بِقِطْعَةٍ مِنَ الْعَجِينِ.', en: 'In India we celebrate by shaving the baby’s hair when he or she is born, then the baby’s head is covered with a piece of dough.' },
   { ar: 'فِي الْإِمَارَاتِ نَحْتَفِلُ بِالْمَوْلُودِ الْجَدِيدِ عِنْدَمَا يُكْمِلُ 40 يَوْمًا، فِي حَفْلٍ اسْمُهُ «الطُّلُوع»، وَيَتِمُّ تَحْضِيرُ الْهَرِيسِ وَأَطْعِمَةٍ أُخْرَى وَنَثْرُ الْحَلْوَى وَقِطَعِ النُّقُودِ.', en: 'In the UAE we celebrate the new baby when he or she completes 40 days, in a party called “Al Tulou”; harees and other foods are prepared and sweets and coins are scattered.' }
  ] },
  questions: [
   q('مَا اسْمُ الِاحْتِفَالِ بِالْمَوْلُودِ الْجَدِيدِ فِي الصِّينِ؟', 'What is the baby celebration called in China?', ['اكْتِمَالُ الْقَمَرِ', 'أُوشِيشَا', 'الطُّلُوعُ'], 0, 'In China it is “the full moon” (اكْتِمَالُ الْقَمَرِ).'),
   q('مَتَى يَحْتَفِلُ الْيَابَانِيُّونَ بِالْمَوْلُودِ الْجَدِيدِ؟', 'When do the Japanese celebrate the new baby?', ['عِنْدَمَا يُصْبِحُ عُمْرُهُ أُسْبُوعًا', 'عِنْدَمَا يُصْبِحُ عُمْرُهُ سَنَةً', 'بَعْدَ 40 يَوْمًا'], 0, 'At one week old, to name the baby.'),
   q('كَيْفَ يَحْتَفِلُونَ بِالْمَوْلُودِ فِي الْهِنْدِ؟', 'How do they celebrate the baby in India?', ['بِحَلْقِ الشَّعْرِ ثُمَّ تَغْطِيَةِ الرَّأْسِ بِالْعَجِينِ', 'بِإِعْطَاءِ الْهَدَايَا لِلزُّوَّارِ'], 0, 'They shave the hair and cover the head with a piece of dough.'),
   q('مَاذَا يَفْعَلُ أَهْلُ الْإِمَارَاتِ عِنْدَ الِاحْتِفَالِ بِالْمَوْلُودِ؟', 'What do people in the UAE do to celebrate a new baby?', ['يُحَضِّرُونَ الْهَرِيسَ وَيَنْثُرُونَ الْحَلْوَى وَالنُّقُودَ', 'يَلْبَسُونَ الْأَصْفَرَ فَقَطْ'], 0, 'They make harees and scatter sweets and coins.'),
   q('بَعْدَ كَمْ يَوْمًا يَكُونُ حَفْلُ «الطُّلُوع» فِي الْإِمَارَاتِ؟', 'After how many days is the “Al Tulou” party in the UAE?', ['40 يَوْمًا', '7 أَيَّامٍ', '30 يَوْمًا'], 0, 'عِنْدَمَا يُكْمِلُ 40 يَوْمًا: when he completes 40 days.'),
   q('مَاذَا نَقُولُ لِلتَّهْنِئَةِ بِالْمَوْلُودِ؟', 'What do we say to congratulate on a new baby?', ['مَبْرُوك! حَمْدًا لِلَّهِ عَلَى السَّلَامَةِ', 'مَعَ السَّلَامَةِ'], 0, 'The book gives مُبَارَك / مَبْرُوك and حَمْدًا لِلَّهِ عَلَى السَّلَامَةِ.'),
   q('مَاذَا يُقَدِّمُ الزُّوَّارُ فِي الْحَفْلِ فِي الصِّينِ؟', 'What do visitors give at the party in China?', ['الْهَدَايَا', 'الْهَرِيسَ'], 0, 'Visitors come and give gifts to the baby.'),
   tf('فِي الْبَرَازِيلِ يُعْطُونَ الْهَدَايَا لِلزُّوَّارِ.', 'In Brazil they give gifts to the visitors.', true, 'The first line of the text says so.')
  ],
  pairs: { title: 'Match the word', items: [['Newborn baby', 'مَوْلُود'], ['Party', 'حَفْل'], ['Visitors', 'زُوَّار'], ['Dough', 'عَجِين'], ['Money', 'نُقُود'], ['Gifts', 'هَدَايَا']], direction: 'en-ar' },
  discuss: [
   { ar: 'كَيْفَ تَحْتَفِلُ أُسْرَتُكَ بِالْمَوْلُودِ الْجَدِيدِ؟ الطَّعَامُ، عِبَارَاتُ التَّهْنِئَةِ، الْأَغَانِي.', en: 'How does your family celebrate a new baby? Food, congratulation phrases, songs.' },
   { ar: 'اُكْتُبْ دَعْوَةً لِصَدِيقِكَ: الْمُنَاسَبَةُ، اسْمُ الْمَدْعُوِّ، الزَّمَانُ وَالْمَكَانُ.', en: 'Write an invitation to a friend: the occasion, the guest’s name, the time and place.' },
   { ar: 'هَنِّئْ زَمِيلَكَ بِمَوْلُودٍ جَدِيدٍ فِي أُسْرَتِهِ.', en: 'Congratulate a classmate on a new baby in their family.' }
  ],
  identity: { ar: 'فِي الْإِمَارَاتِ نَفْرَحُ بِالْمَوْلُودِ الْجَدِيدِ وَنَجْتَمِعُ مَعَ الْأَهْلِ وَالْجِيرَانِ فِي حَفْلِ «الطُّلُوع».', en: 'In the UAE we are happy for a new baby and gather with family and neighbours at the “Al Tulou” party.' },
  exit: { ar: 'اُكْتُبْ عِبَارَةَ تَهْنِئَةٍ بِمَوْلُودٍ جَدِيدٍ.', en: 'Write one phrase congratulating someone on a new baby.' }
 }
];
