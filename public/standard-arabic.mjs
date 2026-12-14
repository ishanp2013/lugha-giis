/* Standard Arabic: 12 short everyday-communication courses (not school curriculum).
   Same shape as the school teachings, plus track / level / order. Modern Standard Arabic phrasing that is also understood in daily use.
   Each lesson is flagged review:true so a fluent speaker can check the Arabic. */

const q = (ar, en, options, answer, why) => ({ q: { ar, en }, options, answer, why });
const S = 'سَلْمَى', A = 'أَحْمَد';
const d = (who, ar, en) => ({ who, ar, en });
const base = { track: 'standard', grade: 0, source: 'Standard Arabic', review: true };

export const STANDARD_TEACHINGS = [
 {
  ...base, id: 'std-01-sounds-letters', order: 1, level: 'Complete Beginner',
  unit: 'Standard Arabic · 1', unitAr: 'الْعَرَبِيَّةُ الْفُصْحَى – ١', minutes: 15,
  title: 'Sounds and Letters', titleAr: 'الْأَصْوَاتُ وَالْحُرُوفُ',
  objectives: [
   { ar: 'أَنْ أَعْرِفَ أَنَّ الْعَرَبِيَّةَ تُكْتَبُ مِنَ الْيَمِينِ إِلَى الْيَسَارِ', en: 'Know that Arabic is written from right to left' },
   { ar: 'أَنْ أَسْمَعَ أَوَّلَ حَرْفٍ فِي الْكَلِمَةِ', en: 'Hear the first letter of a word' },
   { ar: 'أَنْ أَسْأَلَ: مَا هَذَا الْحَرْفُ؟', en: 'Ask: what is this letter?' }
  ],
  starter: { ar: 'الْعَرَبِيَّةُ فِيهَا ثَمَانِيَةٌ وَعِشْرُونَ حَرْفًا. هَيَّا نَبْدَأُ!', en: 'Arabic has 28 letters. Let us begin!' },
  words: [
   { ar: 'أَسَد', en: 'Lion (starts with أ)' }, { ar: 'بَاب', en: 'Door (starts with ب)' }, { ar: 'تُفَّاح', en: 'Apple (starts with ت)' },
   { ar: 'جَمَل', en: 'Camel (starts with ج)' }, { ar: 'دَجَاجَة', en: 'Hen (starts with د)' }, { ar: 'سَمَك', en: 'Fish (starts with س)' },
   { ar: 'قَمَر', en: 'Moon (starts with ق)' }, { ar: 'مَاء', en: 'Water (starts with م)' }, { ar: 'نَجْمَة', en: 'Star (starts with ن)' }
  ],
  reading: { title: { ar: 'مَا هَذَا الْحَرْفُ؟', en: 'What is this letter?' }, kind: 'dialogue', lines: [
   d(S, 'مَا هَذَا الْحَرْفُ؟', 'What is this letter?'),
   d(A, 'هَذَا حَرْفُ الْبَاءِ.', 'This is the letter baa.'),
   d(S, 'أَحْسَنْتَ! مَاذَا تَسْمَعُ فِي كَلِمَةِ «بَابٌ»؟', 'Well done! What do you hear in the word "door"?'),
   d(A, 'أَسْمَعُ الْبَاءَ فِي أَوَّلِ الْكَلِمَةِ.', 'I hear baa at the start of the word.'),
   d(S, 'وَمَا هَذَا الْحَرْفُ؟', 'And what is this letter?'),
   d(A, 'هَذَا حَرْفُ الْمِيمِ، مِثْلُ «مَاءٌ».', 'This is the letter meem, like "water".'),
   d(S, 'رَائِعٌ! هَلْ تَقْرَأُ مَعِي؟', 'Great! Will you read with me?'),
   d(A, 'نَعَمْ: أَلِفٌ، بَاءٌ، تَاءٌ.', 'Yes: alif, baa, taa.')
  ] },
  questions: [
   q('فِي أَيِّ اتِّجَاهٍ تُكْتَبُ الْعَرَبِيَّةُ؟', 'In which direction is Arabic written?', ['مِنَ الْيَمِينِ إِلَى الْيَسَارِ', 'مِنَ الْيَسَارِ إِلَى الْيَمِينِ', 'مِنْ أَسْفَلَ إِلَى أَعْلَى'], 0, 'Arabic runs right to left.'),
   q('بِأَيِّ حَرْفٍ تَبْدَأُ كَلِمَةُ «بَابٌ»؟', 'Which letter does the word "door" start with?', ['ج', 'ب', 'م'], 1, 'بَاب starts with ب (baa).'),
   q('مَاذَا تَقُولُ إِذَا أَرَدْتَ أَنْ تَعْرِفَ اسْمَ حَرْفٍ؟', 'What do you say when you want to know the name of a letter?', ['مَا هَذَا الْحَرْفُ؟', 'كَيْفَ حَالُكَ؟', 'مَعَ السَّلَامَةِ'], 0, 'مَا هَذَا الْحَرْفُ؟ means "What is this letter?"'),
   q('سَلْمَى تَسْأَلُ: «مَا هَذَا الْحَرْفُ؟» وَتُرِيكَ حَرْفَ الْمِيمِ. مَاذَا تُجِيبُ؟', 'Salma asks "What is this letter?" and shows meem. What do you answer?', ['هَذَا حَرْفُ الْبَاءِ.', 'هَذَا حَرْفُ الْمِيمِ.', 'شُكْرًا.'], 1, 'Name the letter you see: الْمِيم.'),
   q('مَاذَا تَعْنِي كَلِمَةُ «مَاءٌ»؟', 'What does the word مَاء mean?', ['Fire', 'Water', 'Bread'], 1, 'مَاء is water.'),
   q('أَيُّ كَلِمَةٍ تَبْدَأُ بِحَرْفِ السِّينِ؟', 'Which word starts with the letter seen (س)?', ['سَمَك', 'قَمَر', 'أَسَد'], 0, 'سَمَك (fish) starts with س.'),
   q('سَلْمَى تَقُولُ لَكَ: «أَحْسَنْتَ!». مَاذَا تَعْنِي؟', 'Salma says "أَحْسَنْتَ!" to you. What does it mean?', ['Well done!', 'Goodbye!', 'Please sit down.'], 0, 'أَحْسَنْتَ praises you: well done.')
  ],
  pairs: { title: 'Match the word', items: [['Lion', 'أَسَد'], ['Door', 'بَاب'], ['Apple', 'تُفَّاح'], ['Camel', 'جَمَل'], ['Fish', 'سَمَك'], ['Moon', 'قَمَر'], ['Water', 'مَاء']], direction: 'en-ar' },
  discuss: [
   { ar: 'اُسْأَلْ صَدِيقَكَ: مَا هَذَا الْحَرْفُ؟', en: 'Point at a letter and ask your friend what it is.' },
   { ar: 'قُلْ كَلِمَةً تَبْدَأُ بِحَرْفِ الْمِيمِ.', en: 'Say a word that starts with meem and hear the first sound.' }
  ],
  identity: { ar: 'الْخَطُّ الْعَرَبِيُّ فَنٌّ جَمِيلٌ، وَيَكْتُبُ بِهِ النَّاسُ فِي بُلْدَانٍ كَثِيرَةٍ.', en: 'Arabic calligraphy is a beautiful art, practised in many countries.' },
  exit: { ar: 'اُكْتُبْ حَرْفًا وَكَلِمَةً تَبْدَأُ بِهِ.', en: 'Write one letter and one word that starts with it.' }
 },
 {
  ...base, id: 'std-02-greetings', order: 2, level: 'Complete Beginner',
  unit: 'Standard Arabic · 2', unitAr: 'الْعَرَبِيَّةُ الْفُصْحَى – ٢', minutes: 12,
  title: 'Greetings and Politeness', titleAr: 'التَّحِيَّاتُ وَالْأَدَبُ',
  objectives: [
   { ar: 'أَنْ أُلْقِيَ التَّحِيَّةَ وَأَرُدَّ عَلَيْهَا', en: 'Greet someone and reply to a greeting' },
   { ar: 'أَنْ أَسْأَلَ: كَيْفَ حَالُكَ؟', en: 'Ask: how are you?' },
   { ar: 'أَنْ أَقُولَ شُكْرًا وَمِنْ فَضْلِكَ وَمَعَ السَّلَامَةِ', en: 'Say thank you, please and goodbye' }
  ],
  starter: { ar: 'كَيْفَ تُحَيِّي صَدِيقًا جَدِيدًا؟', en: 'How do you greet a new friend?' },
  words: [
   { ar: 'مَرْحَبًا', en: 'Hello' }, { ar: 'أَهْلًا وَسَهْلًا', en: 'Welcome' }, { ar: 'صَبَاحُ الْخَيْرِ', en: 'Good morning' },
   { ar: 'مَسَاءُ الْخَيْرِ', en: 'Good evening' }, { ar: 'كَيْفَ حَالُكَ؟', en: 'How are you? (to a man)' }, { ar: 'الْحَمْدُ لِلَّهِ', en: 'Thank God (I am fine)' },
   { ar: 'شُكْرًا', en: 'Thank you' }, { ar: 'عَفْوًا', en: 'You are welcome' }, { ar: 'مِنْ فَضْلِكَ', en: 'Please' }, { ar: 'مَعَ السَّلَامَةِ', en: 'Goodbye' }
  ],
  reading: { title: { ar: 'لِقَاءُ صَدِيقَيْنِ', en: 'Two friends meet' }, kind: 'dialogue', lines: [
   d(A, 'السَّلَامُ عَلَيْكُمْ.', 'Peace be upon you (hello).'),
   d(S, 'وَعَلَيْكُمُ السَّلَامُ.', 'And upon you be peace (hello back).'),
   d(A, 'كَيْفَ حَالُكِ يَا سَلْمَى؟', 'How are you, Salma?'),
   d(S, 'بِخَيْرٍ، الْحَمْدُ لِلَّهِ. وَأَنْتَ؟', 'Fine, thank God. And you?'),
   d(A, 'أَنَا بِخَيْرٍ، شُكْرًا.', 'I am fine, thank you.'),
   d(S, 'أَهْلًا وَسَهْلًا بِكَ.', 'You are most welcome.'),
   d(A, 'شُكْرًا لَكِ.', 'Thank you.'),
   d(S, 'عَفْوًا.', 'You are welcome.'),
   d(A, 'مَعَ السَّلَامَةِ.', 'Goodbye.'),
   d(S, 'مَعَ السَّلَامَةِ.', 'Goodbye.')
  ] },
  questions: [
   q('مَاذَا تَعْنِي كَلِمَةُ «شُكْرًا»؟', 'What does شُكْرًا mean?', ['Thank you', 'Sorry', 'Please'], 0, 'شُكْرًا is thank you.'),
   q('تُقَابِلُ صَدِيقًا فِي الصَّبَاحِ. مَاذَا تَقُولُ؟', 'You meet a friend in the morning. What do you say?', ['مَسَاءُ الْخَيْرِ', 'صَبَاحُ الْخَيْرِ', 'مَعَ السَّلَامَةِ'], 1, 'صَبَاحُ الْخَيْرِ is good morning.'),
   q('قَالَ لَكَ أَحَدٌ: «شُكْرًا». مَاذَا تُجِيبُ؟', 'Someone says "thank you". What do you answer?', ['عَفْوًا', 'مَرْحَبًا', 'مِنْ فَضْلِكَ'], 0, 'عَفْوًا means you are welcome.'),
   q('قَالَ لَكَ أَحَدٌ: «السَّلَامُ عَلَيْكُمْ». مَاذَا تُجِيبُ؟', 'Someone says "السَّلَامُ عَلَيْكُمْ". What do you answer?', ['وَعَلَيْكُمُ السَّلَامُ', 'شُكْرًا', 'عَفْوًا'], 0, 'The standard reply is وَعَلَيْكُمُ السَّلَامُ.'),
   q('سَأَلَكَ صَدِيقُكَ: «كَيْفَ حَالُكَ؟». مَا الْجَوَابُ الْمُنَاسِبُ؟', 'A friend asks "How are you?" What is a good reply?', ['مَعَ السَّلَامَةِ', 'بِخَيْرٍ، الْحَمْدُ لِلَّهِ', 'مِنْ فَضْلِكَ'], 1, 'بِخَيْرٍ، الْحَمْدُ لِلَّهِ means "fine, thank God".'),
   q('أَنْتَ ذَاهِبٌ إِلَى الْبَيْتِ. مَاذَا تَقُولُ لِأَصْدِقَائِكَ؟', 'You are leaving for home. What do you say to your friends?', ['صَبَاحُ الْخَيْرِ', 'أَهْلًا وَسَهْلًا', 'مَعَ السَّلَامَةِ'], 2, 'مَعَ السَّلَامَةِ is goodbye.'),
   q('تُرِيدُ مَاءً وَتَطْلُبُ بِأَدَبٍ. مَاذَا تَقُولُ؟', 'You want water and ask politely. What do you add?', ['مِنْ فَضْلِكَ', 'عَفْوًا', 'مَسَاءُ الْخَيْرِ'], 0, 'مِنْ فَضْلِكَ is please.'),
   q('مَتَى نَقُولُ «مَسَاءُ الْخَيْرِ»؟', 'When do we say "مَسَاءُ الْخَيْرِ"?', ['In the evening', 'At breakfast', 'When saying thank you'], 0, 'مَسَاء means evening.')
  ],
  pairs: { title: 'Match the phrase', items: [['Hello', 'مَرْحَبًا'], ['Good morning', 'صَبَاحُ الْخَيْرِ'], ['Good evening', 'مَسَاءُ الْخَيْرِ'], ['Thank you', 'شُكْرًا'], ['You are welcome', 'عَفْوًا'], ['Please', 'مِنْ فَضْلِكَ'], ['Goodbye', 'مَعَ السَّلَامَةِ']], direction: 'en-ar' },
  discuss: [
   { ar: 'قُلْ مَرْحَبًا لِصَدِيقٍ جَدِيدٍ وَاسْأَلْهُ عَنْ حَالِهِ.', en: 'Say hello to a new friend and ask how they are.' },
   { ar: 'اُطْلُبْ كُوبَ مَاءٍ بِأَدَبٍ.', en: 'Ask politely for a glass of water.' }
  ],
  identity: { ar: 'يَبْدَأُ الْعَرَبُ الْكَلَامَ غَالِبًا بِالسَّلَامِ وَسُؤَالٍ لَطِيفٍ عَنِ الْحَالِ قَبْلَ أَيِّ حَدِيثٍ.', en: 'In Arab culture a conversation usually opens with a greeting and a kind question about how the other person is.' },
  exit: { ar: 'اُكْتُبْ تَحِيَّةً وَرَدًّا عَلَيْهَا.', en: 'Write one greeting and its reply.' }
 },
 {
  ...base, id: 'std-03-introducing-yourself', order: 3, level: 'Complete Beginner',
  unit: 'Standard Arabic · 3', unitAr: 'الْعَرَبِيَّةُ الْفُصْحَى – ٣', minutes: 12,
  title: 'Introducing Yourself', titleAr: 'أُعَرِّفُ بِنَفْسِي',
  objectives: [
   { ar: 'أَنْ أَقُولَ اسْمِي وَبَلَدِي', en: 'Say my name and where I am from' },
   { ar: 'أَنْ أَسْأَلَ: مَا اسْمُكَ؟ وَمِنْ أَيْنَ أَنْتَ؟', en: 'Ask: what is your name? where are you from?' },
   { ar: 'أَنْ أَذْكُرَ عُمْرِي', en: 'Tell my age' }
  ],
  starter: { ar: 'تُقَابِلُ شَخْصًا جَدِيدًا. مَاذَا تَقُولُ؟', en: 'You meet someone new. What do you say?' },
  words: [
   { ar: 'أَنَا', en: 'I' }, { ar: 'اِسْمِي', en: 'My name is' }, { ar: 'مَا اسْمُكَ؟', en: 'What is your name? (to a man)' },
   { ar: 'مِنْ أَيْنَ أَنْتَ؟', en: 'Where are you from? (to a man)' }, { ar: 'بَلَد', en: 'Country' }, { ar: 'مَدِينَة', en: 'City' },
   { ar: 'عُمْر', en: 'Age' }, { ar: 'طَالِب', en: 'Student (male)' }, { ar: 'طَالِبَة', en: 'Student (female)' }, { ar: 'تَشَرَّفْنَا', en: 'Nice to meet you' }
  ],
  reading: { title: { ar: 'لِقَاءٌ جَدِيدٌ', en: 'A new meeting' }, kind: 'dialogue', lines: [
   d(A, 'مَرْحَبًا! مَا اسْمُكِ؟', 'Hello! What is your name?'),
   d(S, 'اِسْمِي سَلْمَى. وَمَا اسْمُكَ أَنْتَ؟', 'My name is Salma. And what is your name?'),
   d(A, 'اِسْمِي أَحْمَد. تَشَرَّفْنَا.', 'My name is Ahmad. Nice to meet you.'),
   d(S, 'تَشَرَّفْنَا يَا أَحْمَد.', 'Nice to meet you, Ahmad.'),
   d(A, 'مِنْ أَيْنَ أَنْتِ؟', 'Where are you from?'),
   d(S, 'أَنَا مِنَ الْإِمَارَاتِ. وَأَنْتَ؟', 'I am from the Emirates. And you?'),
   d(A, 'أَنَا مِنَ الْأُرْدُنِّ.', 'I am from Jordan.'),
   d(S, 'كَمْ عُمْرُكَ؟', 'How old are you?'),
   d(A, 'عُمْرِي عَشْرُ سَنَوَاتٍ.', 'I am ten years old.'),
   d(S, 'جَمِيلٌ! نَحْنُ صَدِيقَانِ الْآنَ.', 'Lovely! We are friends now.')
  ] },
  questions: [
   q('مَاذَا تَعْنِي «مَا اسْمُكَ؟»', 'What does "مَا اسْمُكَ؟" mean?', ['What is your name?', 'How old are you?', 'Where are you going?'], 0, 'اِسْم is name.'),
   q('كَيْفَ تَقُولُ «My name is Sara»؟', 'How do you say "My name is Sara"?', ['اِسْمِي سَارَة', 'عُمْرِي سَارَة', 'أَنَا مِنْ سَارَة'], 0, 'اِسْمِي = my name is.'),
   q('سَأَلَكَ أَحَدٌ: «مِنْ أَيْنَ أَنْتَ؟». مَاذَا يُرِيدُ أَنْ يَعْرِفَ؟', 'Someone asks "مِنْ أَيْنَ أَنْتَ؟". What do they want to know?', ['Your age', 'Where you are from', 'Your favourite food'], 1, 'مِنْ أَيْنَ = from where.'),
   q('تُقَابِلُ فَتَاةً وَتُرِيدُ أَنْ تَعْرِفَ اسْمَهَا. مَاذَا تَقُولُ؟', 'You meet a girl and want her name. What do you say?', ['مَا اسْمُكِ؟', 'كَمْ عُمْرُكَ؟', 'مَعَ السَّلَامَةِ'], 0, 'To a woman or girl the ending is كِ: مَا اسْمُكِ؟'),
   q('قَالَ لَكَ أَحْمَد: «اِسْمِي أَحْمَد. تَشَرَّفْنَا». مَاذَا تَرُدُّ؟', 'Ahmad says "My name is Ahmad. Nice to meet you." What do you reply?', ['عَفْوًا', 'تَشَرَّفْنَا', 'مَسَاءُ الْخَيْرِ'], 1, 'Reply تَشَرَّفْنَا, nice to meet you too.'),
   q('سَأَلَكَ أَحَدٌ: «كَمْ عُمْرُكَ؟». مَا الْجَوَابُ؟', 'Someone asks "كَمْ عُمْرُكَ؟". What is the reply?', ['عُمْرِي عَشْرُ سَنَوَاتٍ', 'اِسْمِي أَحْمَد', 'أَنَا مِنَ الْأُرْدُنِّ'], 0, 'كَمْ عُمْرُكَ asks your age.'),
   q('مِنْ أَيْنَ أَحْمَد فِي الْحِوَارِ؟', 'Where is Ahmad from in the conversation?', ['مِنَ الْإِمَارَاتِ', 'مِنَ الْأُرْدُنِّ', 'مِنْ مِصْرَ'], 1, 'Ahmad says: أَنَا مِنَ الْأُرْدُنِّ.')
  ],
  pairs: { title: 'Match the phrase', items: [['I', 'أَنَا'], ['My name is', 'اِسْمِي'], ['Country', 'بَلَد'], ['City', 'مَدِينَة'], ['Age', 'عُمْر'], ['Nice to meet you', 'تَشَرَّفْنَا'], ['Student (female)', 'طَالِبَة']], direction: 'en-ar' },
  discuss: [
   { ar: 'عَرِّفْ بِنَفْسِكَ لِشَخْصٍ جَدِيدٍ: الِاسْمُ وَالْبَلَدُ وَالْعُمْرُ.', en: 'Introduce yourself to someone new: name, country and age.' },
   { ar: 'اِسْأَلْ صَدِيقًا: مِنْ أَيْنَ أَنْتَ؟', en: 'Ask a friend where they are from.' }
  ],
  identity: { ar: 'فِي الْعَرَبِيَّةِ نُغَيِّرُ آخِرَ الْكَلِمَةِ بَيْنَ الْمُذَكَّرِ وَالْمُؤَنَّثِ: اسْمُكَ لِلْوَلَدِ وَاسْمُكِ لِلْبِنْتِ.', en: 'Arabic changes the ending for a boy or a girl: اسْمُكَ to a male, اسْمُكِ to a female.' },
  exit: { ar: 'اُكْتُبْ ثَلَاثَ جُمَلٍ تُعَرِّفُ فِيهَا بِنَفْسِكَ.', en: 'Write three sentences introducing yourself.' }
 },
 {
  ...base, id: 'std-04-family-people', order: 4, level: 'Complete Beginner',
  unit: 'Standard Arabic · 4', unitAr: 'الْعَرَبِيَّةُ الْفُصْحَى – ٤', minutes: 12,
  title: 'Family and People', titleAr: 'الْعَائِلَةُ وَالنَّاسُ',
  objectives: [
   { ar: 'أَنْ أُسَمِّيَ أَفْرَادَ الْعَائِلَةِ', en: 'Name family members' },
   { ar: 'أَنْ أُعَرِّفَ بِأَهْلِي: هَذَا أَبِي وَهَذِهِ أُمِّي', en: 'Introduce my family: this is my father, this is my mother' },
   { ar: 'أَنْ أَسْأَلَ: هَلْ عِنْدَكَ إِخْوَةٌ؟', en: 'Ask: do you have siblings?' }
  ],
  starter: { ar: 'مَنْ أَفْرَادُ عَائِلَتِكَ؟', en: 'Who is in your family?' },
  words: [
   { ar: 'أَب', en: 'Father' }, { ar: 'أُمّ', en: 'Mother' }, { ar: 'أَخ', en: 'Brother' }, { ar: 'أُخْت', en: 'Sister' },
   { ar: 'جَدّ', en: 'Grandfather' }, { ar: 'جَدَّة', en: 'Grandmother' }, { ar: 'وَلَد', en: 'Boy' }, { ar: 'بِنْت', en: 'Girl' },
   { ar: 'عَائِلَة', en: 'Family' }, { ar: 'صَدِيق', en: 'Friend' }
  ],
  reading: { title: { ar: 'صُورَةُ الْعَائِلَةِ', en: 'The family photo' }, kind: 'dialogue', lines: [
   d(A, 'هَلْ هَذِهِ صُورَةُ عَائِلَتِكِ؟', 'Is this a photo of your family?'),
   d(S, 'نَعَمْ، هَذَا أَبِي وَهَذِهِ أُمِّي.', 'Yes, this is my father and this is my mother.'),
   d(A, 'وَمَنْ هَذِهِ السَّيِّدَةُ؟', 'And who is this lady?'),
   d(S, 'هَذِهِ جَدَّتِي.', 'This is my grandmother.'),
   d(A, 'هَلْ عِنْدَكِ إِخْوَةٌ؟', 'Do you have brothers and sisters?'),
   d(S, 'نَعَمْ، عِنْدِي أَخٌ وَأُخْتَانِ.', 'Yes, I have one brother and two sisters.'),
   d(A, 'مَا شَاءَ اللَّهُ! عَائِلَةٌ جَمِيلَةٌ.', 'Wonderful! A lovely family.'),
   d(S, 'شُكْرًا. وَأَنْتَ، هَلْ عِنْدَكَ أَخٌ؟', 'Thank you. And you, do you have a brother?'),
   d(A, 'لَا، عِنْدِي أُخْتٌ وَاحِدَةٌ.', 'No, I have one sister.'),
   d(S, 'جَمِيلٌ!', 'Nice!')
  ] },
  questions: [
   q('مَاذَا تَعْنِي كَلِمَةُ «جَدَّة»؟', 'What does جَدَّة mean?', ['Aunt', 'Grandmother', 'Sister'], 1, 'جَدَّة is grandmother.'),
   q('تُشِيرُ إِلَى أَبِيكَ فِي صُورَةٍ. مَاذَا تَقُولُ؟', 'You point to your father in a photo. What do you say?', ['هَذَا أَبِي', 'هَذِهِ أُمِّي', 'هَذِهِ جَدَّتِي'], 0, 'هَذَا is "this" for a male; أَبِي is my father.'),
   q('تُشِيرُ إِلَى أُمِّكَ. مَاذَا تَقُولُ؟', 'You point to your mother. What do you say?', ['هَذَا أَخِي', 'هَذِهِ أُمِّي', 'هَذَا جَدِّي'], 1, 'هَذِهِ is "this" for a female; أُمِّي is my mother.'),
   q('تُرِيدُ أَنْ تَعْرِفَ إِنْ كَانَ لِصَدِيقِكَ إِخْوَةٌ. مَاذَا تَسْأَلُ؟', 'You want to know if your friend has siblings. What do you ask?', ['هَلْ عِنْدَكَ إِخْوَةٌ؟', 'مَا اسْمُكَ؟', 'كَيْفَ الطَّقْسُ؟'], 0, 'هَلْ عِنْدَكَ إِخْوَةٌ؟ asks about siblings.'),
   q('كَمْ أُخْتًا عِنْدَ سَلْمَى؟', 'How many sisters does Salma have?', ['Two', 'One', 'Three'], 0, 'أُخْتَانِ means two sisters.'),
   q('قَالَ لَكَ صَدِيقُكَ: «عَائِلَتُكَ جَمِيلَةٌ». مَاذَا تَرُدُّ؟', 'A friend says "Your family is lovely." What do you reply?', ['شُكْرًا', 'مَعَ السَّلَامَةِ', 'مِنْ فَضْلِكَ'], 0, 'Reply to a compliment with شُكْرًا.'),
   q('مَا مَعْنَى «أَخ»؟', 'What does أَخ mean?', ['Brother', 'Friend', 'Boy'], 0, 'أَخ is brother; صَدِيق is friend.')
  ],
  pairs: { title: 'Match the person', items: [['Father', 'أَب'], ['Mother', 'أُمّ'], ['Brother', 'أَخ'], ['Sister', 'أُخْت'], ['Grandfather', 'جَدّ'], ['Grandmother', 'جَدَّة'], ['Family', 'عَائِلَة']], direction: 'en-ar' },
  discuss: [
   { ar: 'عَرِّفْ صَدِيقَكَ بِأَفْرَادِ عَائِلَتِكَ.', en: 'Introduce your family members to a friend.' },
   { ar: 'اِسْأَلْ زَمِيلَكَ: هَلْ عِنْدَكَ إِخْوَةٌ؟', en: 'Ask a classmate or colleague if they have siblings.' }
  ],
  identity: { ar: 'الْعَائِلَةُ مُهِمَّةٌ جِدًّا فِي الثَّقَافَةِ الْعَرَبِيَّةِ، وَيَجْتَمِعُ أَفْرَادُهَا كَثِيرًا.', en: 'Family is very important in Arab culture, and relatives often get together.' },
  exit: { ar: 'اُكْتُبْ جُمْلَتَيْنِ عَنْ عَائِلَتِكَ.', en: 'Write two sentences about your family.' }
 },
 {
  ...base, id: 'std-05-numbers', order: 5, level: 'Beginner',
  unit: 'Standard Arabic · 5', unitAr: 'الْعَرَبِيَّةُ الْفُصْحَى – ٥', minutes: 12,
  title: 'Numbers 1 to 20', titleAr: 'الْأَعْدَادُ مِنْ ١ إِلَى ٢٠',
  objectives: [
   { ar: 'أَنْ أَعُدَّ مِنْ وَاحِدٍ إِلَى عَشَرَةٍ', en: 'Count from one to ten' },
   { ar: 'أَنْ أَعْرِفَ أَحَدَ عَشَرَ وَحَتَّى عِشْرِينَ', en: 'Know eleven up to twenty' },
   { ar: 'أَنْ أَسْأَلَ: كَمْ كِتَابًا عِنْدَكَ؟', en: 'Ask: how many books do you have?' }
  ],
  starter: { ar: 'كَمْ أُصْبُعًا فِي يَدِكَ؟', en: 'How many fingers are on your hand?' },
  words: [
   { ar: 'وَاحِد', en: 'One (1)' }, { ar: 'اثْنَان', en: 'Two (2)' }, { ar: 'ثَلَاثَة', en: 'Three (3)' }, { ar: 'أَرْبَعَة', en: 'Four (4)' },
   { ar: 'خَمْسَة', en: 'Five (5)' }, { ar: 'سِتَّة', en: 'Six (6)' }, { ar: 'سَبْعَة', en: 'Seven (7)' }, { ar: 'ثَمَانِيَة', en: 'Eight (8)' },
   { ar: 'تِسْعَة', en: 'Nine (9)' }, { ar: 'عَشَرَة', en: 'Ten (10)' }
  ],
  reading: { title: { ar: 'هَيَّا نَعُدُّ', en: 'Let us count' }, kind: 'dialogue', lines: [
   d(A, 'كَمْ كِتَابًا عِنْدَكِ؟', 'How many books do you have?'),
   d(S, 'عِنْدِي خَمْسَةُ كُتُبٍ.', 'I have five books.'),
   d(A, 'وَكَمْ قَلَمًا عِنْدَكِ؟', 'And how many pens do you have?'),
   d(S, 'عِنْدِي ثَلَاثَةُ أَقْلَامٍ.', 'I have three pens.'),
   d(A, 'هَيَّا نَعُدَّ مَعًا: وَاحِدٌ، اثْنَانِ، ثَلَاثَةٌ.', 'Let us count together: one, two, three.'),
   d(S, 'أَرْبَعَةٌ، خَمْسَةٌ، سِتَّةٌ.', 'Four, five, six.'),
   d(A, 'سَبْعَةٌ، ثَمَانِيَةٌ، تِسْعَةٌ.', 'Seven, eight, nine.'),
   d(S, 'عَشَرَةٌ! أَحْسَنْتَ.', 'Ten! Well done.'),
   d(A, 'بَعْدَ الْعَشَرَةِ: أَحَدَ عَشَرَ، اثْنَا عَشَرَ.', 'After ten: eleven, twelve.'),
   d(S, 'وَفِي النِّهَايَةِ: عِشْرُونَ!', 'And at the end: twenty!')
  ] },
  questions: [
   q('مَا الْعَدَدُ «خَمْسَة»؟', 'What number is خَمْسَة?', ['3', '5', '7'], 1, 'خَمْسَة is five.'),
   q('مَا الْعَدَدُ الَّذِي بَعْدَ «ثَلَاثَة»؟', 'Which number comes after three?', ['أَرْبَعَة', 'اثْنَان', 'عَشَرَة'], 0, 'After 3 comes 4, أَرْبَعَة.'),
   q('كَمْ قَلَمًا عِنْدَ سَلْمَى؟', 'How many pens does Salma have?', ['خَمْسَةُ أَقْلَامٍ', 'ثَلَاثَةُ أَقْلَامٍ', 'عَشَرَةُ أَقْلَامٍ'], 1, 'She says: عِنْدِي ثَلَاثَةُ أَقْلَامٍ.'),
   q('تُرِيدُ أَنْ تَسْأَلَ عَنْ عَدَدِ الْكُتُبِ عِنْدَ صَدِيقِكَ. مَاذَا تَقُولُ؟', 'You want to ask how many books your friend has. What do you say?', ['كَمْ كِتَابًا عِنْدَكَ؟', 'مَا اسْمُكَ؟', 'مَا لَوْنُ الْكِتَابِ؟'], 0, 'كَمْ means "how many".'),
   q('سَأَلَتْكَ سَلْمَى: «كَمْ كِتَابًا عِنْدَكَ؟» وَعِنْدَكَ سَبْعَةٌ. مَاذَا تُجِيبُ؟', 'Salma asks how many books you have, and you have seven. What do you answer?', ['عِنْدِي سَبْعَةُ كُتُبٍ', 'عِنْدِي سَبْعَةُ أَقْلَامٍ وَكِتَابٌ', 'عُمْرِي سَبْعُ سَنَوَاتٍ'], 0, 'Say عِنْدِي سَبْعَةُ كُتُبٍ: I have seven books.'),
   q('مَاذَا تَعْنِي «عِشْرُونَ»؟', 'What does عِشْرُونَ mean?', ['12', '20', '2'], 1, 'عِشْرُون is twenty.'),
   q('أَيُّ عَدَدٍ يَأْتِي بَيْنَ «تِسْعَةٍ» وَ«أَحَدَ عَشَرَ»؟', 'Which number comes between nine and eleven?', ['ثَمَانِيَة', 'عَشَرَة', 'اثْنَا عَشَرَ'], 1, 'Nine, ten (عَشَرَة), eleven.')
  ],
  pairs: { title: 'Match the number', items: [['1', 'وَاحِد'], ['2', 'اثْنَان'], ['3', 'ثَلَاثَة'], ['5', 'خَمْسَة'], ['10', 'عَشَرَة'], ['11', 'أَحَدَ عَشَرَ'], ['20', 'عِشْرُون']], direction: 'en-ar' },
  discuss: [
   { ar: 'اُعْدُدْ أَشْيَاءَ حَوْلَكَ بِالْعَرَبِيَّةِ: كَمْ كُرْسِيًّا فِي الْغُرْفَةِ؟', en: 'Count things around you in Arabic: how many chairs are in the room?' },
   { ar: 'اِسْأَلْ صَدِيقَكَ: كَمْ قَلَمًا عِنْدَكَ؟', en: 'Ask a friend how many pens they have.' }
  ],
  identity: { ar: 'الْأَرْقَامُ الَّتِي نَسْتَعْمِلُهَا الْيَوْمَ تَطَوَّرَتْ مِنَ الْأَرْقَامِ الْهِنْدِيَّةِ الَّتِي نَقَلَهَا الْعَرَبُ.', en: 'The numerals we use today developed from Hindu numerals that Arab scholars helped pass on.' },
  exit: { ar: 'اُكْتُبْ أَرْقَامَ التَّلْفُونِ أَوِ الْعُمْرِ بِالْكَلِمَاتِ الْعَرَبِيَّةِ.', en: 'Write your age or a small number in Arabic words.' }
 },
 {
  ...base, id: 'std-06-colours-describing', order: 6, level: 'Beginner',
  unit: 'Standard Arabic · 6', unitAr: 'الْعَرَبِيَّةُ الْفُصْحَى – ٦', minutes: 12,
  title: 'Colours and Describing Things', titleAr: 'الْأَلْوَانُ وَوَصْفُ الْأَشْيَاءِ',
  objectives: [
   { ar: 'أَنْ أَعْرِفَ الْأَلْوَانَ الْأَسَاسِيَّةَ', en: 'Know the basic colours' },
   { ar: 'أَنْ أَصِفَ شَيْئًا: كَبِيرٌ، صَغِيرٌ، جَدِيدٌ', en: 'Describe a thing: big, small, new' },
   { ar: 'أَنْ أَسْأَلَ: مَا لَوْنُ قَلَمِكَ؟', en: 'Ask: what colour is your pen?' }
  ],
  starter: { ar: 'مَا لَوْنُكَ الْمُفَضَّلُ؟', en: 'What is your favourite colour?' },
  words: [
   { ar: 'أَحْمَر', en: 'Red' }, { ar: 'أَزْرَق', en: 'Blue' }, { ar: 'أَخْضَر', en: 'Green' }, { ar: 'أَصْفَر', en: 'Yellow' },
   { ar: 'أَبْيَض', en: 'White' }, { ar: 'أَسْوَد', en: 'Black' }, { ar: 'كَبِير', en: 'Big' }, { ar: 'صَغِير', en: 'Small' },
   { ar: 'جَمِيل', en: 'Beautiful' }, { ar: 'جَدِيد', en: 'New' }
  ],
  reading: { title: { ar: 'مَا لَوْنُ قَلَمِكَ؟', en: 'What colour is your pen?' }, kind: 'dialogue', lines: [
   d(S, 'مَا لَوْنُ قَلَمِكَ؟', 'What colour is your pen?'),
   d(A, 'قَلَمِي أَزْرَقُ.', 'My pen is blue.'),
   d(S, 'وَمَا لَوْنُ كِتَابِكَ؟', 'And what colour is your book?'),
   d(A, 'كِتَابِي أَخْضَرُ وَكَبِيرٌ.', 'My book is green and big.'),
   d(S, 'كِتَابِي أَحْمَرُ وَصَغِيرٌ.', 'My book is red and small.'),
   d(A, 'مَا أَجْمَلَ كِتَابَكِ!', 'How beautiful your book is!'),
   d(S, 'شُكْرًا! هَلْ كِتَابُكَ جَدِيدٌ؟', 'Thank you! Is your book new?'),
   d(A, 'نَعَمْ، هُوَ جَدِيدٌ.', 'Yes, it is new.'),
   d(S, 'وَمَا لَوْنُ بَيْتِكُمْ؟', 'And what colour is your house?'),
   d(A, 'بَيْتُنَا أَبْيَضُ وَكَبِيرٌ.', 'Our house is white and big.')
  ] },
  questions: [
   q('مَاذَا تَعْنِي كَلِمَةُ «أَزْرَق»؟', 'What does أَزْرَق mean?', ['Red', 'Green', 'Blue'], 2, 'أَزْرَق is blue.'),
   q('تُرِيدُ أَنْ تَعْرِفَ لَوْنَ قَلَمِ صَدِيقِكَ. مَاذَا تَسْأَلُ؟', 'You want to know your friend\'s pen colour. What do you ask?', ['مَا لَوْنُ قَلَمِكَ؟', 'كَمْ قَلَمًا عِنْدَكَ؟', 'أَيْنَ قَلَمُكَ؟'], 0, 'مَا لَوْنُ = what colour.'),
   q('مَا لَوْنُ قَلَمِ أَحْمَد؟', 'What colour is Ahmad\'s pen?', ['أَحْمَر', 'أَزْرَق', 'أَخْضَر'], 1, 'Ahmad: قَلَمِي أَزْرَقُ.'),
   q('كَيْفَ كِتَابُ سَلْمَى؟', 'What is Salma\'s book like?', ['أَحْمَرُ وَصَغِيرٌ', 'أَخْضَرُ وَكَبِيرٌ', 'أَبْيَضُ وَجَدِيدٌ'], 0, 'She says: كِتَابِي أَحْمَرُ وَصَغِيرٌ.'),
   q('قَالَ لَكَ صَدِيقُكَ: «مَا أَجْمَلَ كِتَابَكَ!». مَاذَا تَرُدُّ؟', 'A friend says "How beautiful your book is!" What do you reply?', ['شُكْرًا', 'مَعَ السَّلَامَةِ', 'مَا اسْمُكَ؟'], 0, 'Thank a compliment with شُكْرًا.'),
   q('كَيْفَ تَقُولُ «My book is new»؟', 'How do you say "My book is new"?', ['كِتَابِي جَدِيدٌ', 'كِتَابِي صَغِيرٌ', 'كِتَابِي أَسْوَدُ'], 0, 'جَدِيد means new.'),
   q('مَا عَكْسُ «كَبِير»؟', 'What is the opposite of كَبِير?', ['صَغِير', 'جَدِيد', 'جَمِيل'], 0, 'كَبِير is big; صَغِير is small.')
  ],
  pairs: { title: 'Match the colour or word', items: [['Red', 'أَحْمَر'], ['Blue', 'أَزْرَق'], ['Green', 'أَخْضَر'], ['Yellow', 'أَصْفَر'], ['White', 'أَبْيَض'], ['Black', 'أَسْوَد'], ['Big', 'كَبِير']], direction: 'en-ar' },
  discuss: [
   { ar: 'صِفْ لِصَدِيقِكَ شَيْئًا تَلْبَسُهُ: لَوْنَهُ وَحَجْمَهُ.', en: 'Describe something you are wearing to a friend: its colour and size.' },
   { ar: 'اِسْأَلْ: مَا لَوْنُ هَذَا؟ وَأَشِرْ إِلَى شَيْءٍ.', en: 'Point at something and ask "what colour is this?"' }
  ],
  identity: { ar: 'فِي الْعَرَبِيَّةِ يَأْتِي الْوَصْفُ بَعْدَ الشَّيْءِ: كِتَابٌ أَزْرَقُ.', en: 'In Arabic the describing word comes after the thing: a book blue (a blue book).' },
  exit: { ar: 'اُكْتُبْ جُمْلَتَيْنِ تَصِفُ فِيهِمَا شَيْئًا عِنْدَكَ.', en: 'Write two sentences describing something you own.' }
 },
 {
  ...base, id: 'std-07-food-cafe', order: 7, level: 'Beginner',
  unit: 'Standard Arabic · 7', unitAr: 'الْعَرَبِيَّةُ الْفُصْحَى – ٧', minutes: 14,
  title: 'Food and Drink: Ordering at a Cafe', titleAr: 'الطَّعَامُ وَالشَّرَابُ فِي الْمَقْهَى',
  objectives: [
   { ar: 'أَنْ أَطْلُبَ طَعَامًا وَشَرَابًا بِأَدَبٍ', en: 'Order food and drink politely' },
   { ar: 'أَنْ أَقُولَ: أُرِيدُ…', en: 'Say: I would like...' },
   { ar: 'أَنْ أَسْأَلَ عَنِ الْحِسَابِ', en: 'Ask for the bill' }
  ],
  starter: { ar: 'مَاذَا تُحِبُّ أَنْ تَشْرَبَ؟', en: 'What do you like to drink?' },
  words: [
   { ar: 'مَاء', en: 'Water' }, { ar: 'عَصِير', en: 'Juice' }, { ar: 'شَاي', en: 'Tea' }, { ar: 'قَهْوَة', en: 'Coffee' },
   { ar: 'خُبْز', en: 'Bread' }, { ar: 'أَرُزّ', en: 'Rice' }, { ar: 'سَلَطَة', en: 'Salad' }, { ar: 'كَعْكَة', en: 'Cake' },
   { ar: 'جَائِع', en: 'Hungry' }, { ar: 'الْحِسَاب', en: 'The bill' }
  ],
  reading: { title: { ar: 'فِي الْمَقْهَى', en: 'At the cafe' }, kind: 'dialogue', lines: [
   d(S, 'مَرْحَبًا! مَاذَا تُرِيدُ؟', 'Hello! What would you like?'),
   d(A, 'أُرِيدُ عَصِيرَ تُفَّاحٍ، مِنْ فَضْلِكِ.', 'I would like apple juice, please.'),
   d(S, 'حَاضِرٌ. وَهَلْ تُرِيدُ شَيْئًا لِلْأَكْلِ؟', 'Certainly. Would you like something to eat?'),
   d(A, 'نَعَمْ، أَنَا جَائِعٌ. أُرِيدُ سَلَطَةً وَخُبْزًا.', 'Yes, I am hungry. I would like a salad and bread.'),
   d(S, 'هَلْ تُرِيدُ مَاءً أَيْضًا؟', 'Would you like water as well?'),
   d(A, 'لَا، شُكْرًا. الْعَصِيرُ يَكْفِي.', 'No, thank you. The juice is enough.'),
   d(S, 'تَفَضَّلْ، هَذَا طَلَبُكَ.', 'Here you are, this is your order.'),
   d(A, 'شُكْرًا. كَمِ الْحِسَابُ، مِنْ فَضْلِكِ؟', 'Thank you. How much is the bill, please?'),
   d(S, 'الْحِسَابُ عِشْرُونَ دِرْهَمًا.', 'The bill is twenty dirhams.'),
   d(A, 'تَفَضَّلِي. شُكْرًا لَكِ.', 'Here you are. Thank you.')
  ] },
  questions: [
   q('مَاذَا تَعْنِي «عَصِير»؟', 'What does عَصِير mean?', ['Juice', 'Bread', 'Rice'], 0, 'عَصِير is juice.'),
   q('تُرِيدُ أَنْ تَطْلُبَ قَهْوَةً. مَاذَا تَقُولُ؟', 'You want to order coffee. What do you say?', ['أُرِيدُ قَهْوَةً، مِنْ فَضْلِكَ', 'أَنَا مِنْ قَهْوَةٍ', 'مَعَ السَّلَامَةِ قَهْوَةٌ'], 0, 'أُرِيدُ = I want / I would like.'),
   q('سَأَلَكَ النَّادِلُ: «مَاذَا تُرِيدُ؟». مَا الْجَوَابُ الْمُنَاسِبُ؟', 'The waiter asks "What would you like?" What is a fitting answer?', ['اِسْمِي أَحْمَد', 'أُرِيدُ شَايًا، مِنْ فَضْلِكَ', 'عُمْرِي عَشْرُ سَنَوَاتٍ'], 1, 'Answer with what you want to order.'),
   q('سَأَلَتْكَ سَلْمَى: «هَلْ تُرِيدُ مَاءً أَيْضًا؟» وَلَا تُرِيدُ. مَاذَا تَقُولُ؟', 'Salma asks if you want water too and you do not. What do you say?', ['لَا، شُكْرًا', 'نَعَمْ، أَنَا جَائِعٌ', 'تَشَرَّفْنَا'], 0, 'لَا، شُكْرًا is "no, thank you".'),
   q('تُرِيدُ أَنْ تَدْفَعَ. مَاذَا تَسْأَلُ؟', 'You want to pay. What do you ask?', ['كَمِ الْحِسَابُ؟', 'مَا هَذَا الْحَرْفُ؟', 'مِنْ أَيْنَ أَنْتَ؟'], 0, 'الْحِسَاب is the bill.'),
   q('مَاذَا طَلَبَ أَحْمَد لِلْأَكْلِ؟', 'What did Ahmad order to eat?', ['كَعْكَةً', 'سَلَطَةً وَخُبْزًا', 'أَرُزًّا'], 1, 'He asked for سَلَطَةً وَخُبْزًا.'),
   q('كَمْ كَانَ الْحِسَابُ؟', 'How much was the bill?', ['عِشْرُونَ دِرْهَمًا', 'عَشَرَةُ دَرَاهِمَ', 'خَمْسَةُ دَرَاهِمَ'], 0, 'The waitress says twenty dirhams.')
  ],
  pairs: { title: 'Match the food or drink', items: [['Water', 'مَاء'], ['Juice', 'عَصِير'], ['Tea', 'شَاي'], ['Coffee', 'قَهْوَة'], ['Bread', 'خُبْز'], ['Rice', 'أَرُزّ'], ['Salad', 'سَلَطَة']], direction: 'en-ar' },
  discuss: [
   { ar: 'مَثِّلُوا مَشْهَدًا: وَاحِدٌ نَادِلٌ وَالْآخَرُ زَبُونٌ.', en: 'Role-play a cafe: one person is the waiter, the other the customer.' },
   { ar: 'اُطْلُبْ شَرَابًا وَطَعَامًا ثُمَّ اسْأَلْ عَنِ الْحِسَابِ.', en: 'Order a drink and a snack, then ask for the bill.' }
  ],
  identity: { ar: 'الْقَهْوَةُ الْعَرَبِيَّةُ رَمْزٌ لِلضِّيَافَةِ، وَيُقَدِّمُهَا النَّاسُ لِلضُّيُوفِ بِكَرَمٍ.', en: 'Arabic coffee is a symbol of hospitality, and hosts offer it to guests generously.' },
  exit: { ar: 'اُكْتُبْ طَلَبَكَ فِي مَقْهًى بِثَلَاثِ كَلِمَاتٍ.', en: 'Write your cafe order in three words.' }
 },
 {
  ...base, id: 'std-08-days-time-routine', order: 8, level: 'Beginner',
  unit: 'Standard Arabic · 8', unitAr: 'الْعَرَبِيَّةُ الْفُصْحَى – ٨', minutes: 14,
  title: 'Days, Time and Daily Routine', titleAr: 'الْأَيَّامُ وَالْوَقْتُ وَالرُّوتِينُ الْيَوْمِيُّ',
  objectives: [
   { ar: 'أَنْ أَسْأَلَ: مَا هُوَ الْيَوْمُ؟', en: 'Ask: what day is it?' },
   { ar: 'أَنْ أَذْكُرَ السَّاعَةَ الَّتِي أَفْعَلُ فِيهَا شَيْئًا', en: 'Say the hour I do something' },
   { ar: 'أَنْ أَتَحَدَّثَ عَنْ يَوْمِي', en: 'Talk about my day' }
  ],
  starter: { ar: 'مَتَى تَسْتَيْقِظُ كُلَّ يَوْمٍ؟', en: 'When do you wake up each day?' },
  words: [
   { ar: 'الْيَوْم', en: 'Today' }, { ar: 'غَدًا', en: 'Tomorrow' }, { ar: 'أَمْس', en: 'Yesterday' }, { ar: 'صَبَاحًا', en: 'In the morning' },
   { ar: 'مَسَاءً', en: 'In the evening' }, { ar: 'السَّاعَة', en: 'The hour / the time' }, { ar: 'مَتَى', en: 'When' },
   { ar: 'أَسْتَيْقِظُ', en: 'I wake up' }, { ar: 'أَذْهَبُ', en: 'I go' }, { ar: 'أَنَامُ', en: 'I sleep' }
  ],
  reading: { title: { ar: 'يَوْمِي', en: 'My day' }, kind: 'dialogue', lines: [
   d(A, 'مَا هُوَ الْيَوْمُ؟', 'What day is it today?'),
   d(S, 'الْيَوْمُ يَوْمُ الْخَمِيسِ.', 'Today is Thursday.'),
   d(A, 'وَغَدًا؟', 'And tomorrow?'),
   d(S, 'غَدًا يَوْمُ الْجُمُعَةِ.', 'Tomorrow is Friday.'),
   d(A, 'فِي أَيِّ سَاعَةٍ تَسْتَيْقِظِينَ؟', 'At what time do you wake up?'),
   d(S, 'أَسْتَيْقِظُ فِي السَّاعَةِ السَّادِسَةِ صَبَاحًا.', 'I wake up at six in the morning.'),
   d(A, 'وَمَتَى تَذْهَبِينَ إِلَى الْمَدْرَسَةِ؟', 'And when do you go to school?'),
   d(S, 'أَذْهَبُ فِي السَّاعَةِ السَّابِعَةِ.', 'I go at seven.'),
   d(A, 'وَمَتَى تَنَامِينَ؟', 'And when do you sleep?'),
   d(S, 'أَنَامُ فِي السَّاعَةِ التَّاسِعَةِ مَسَاءً.', 'I sleep at nine in the evening.')
  ] },
  questions: [
   q('مَاذَا تَعْنِي كَلِمَةُ «غَدًا»؟', 'What does غَدًا mean?', ['Yesterday', 'Tomorrow', 'Today'], 1, 'غَدًا is tomorrow; أَمْس is yesterday.'),
   q('تُرِيدُ أَنْ تَعْرِفَ يَوْمَ الْيَوْمِ. مَاذَا تَسْأَلُ؟', 'You want to know today\'s day. What do you ask?', ['مَا هُوَ الْيَوْمُ؟', 'كَمْ عُمْرُكَ؟', 'أَيْنَ الْمَحَطَّةُ؟'], 0, 'مَا هُوَ الْيَوْمُ؟ asks what day it is.'),
   q('بَعْدَ يَوْمِ الْخَمِيسِ يَأْتِي يَوْمُ…', 'After Thursday comes...', ['الْجُمُعَةِ', 'الِاثْنَيْنِ', 'الْأَرْبِعَاءِ'], 0, 'Thursday (الْخَمِيس) is followed by Friday (الْجُمُعَة).'),
   q('مَتَى تَسْتَيْقِظُ سَلْمَى؟', 'When does Salma wake up?', ['فِي السَّادِسَةِ صَبَاحًا', 'فِي التَّاسِعَةِ مَسَاءً', 'فِي السَّابِعَةِ مَسَاءً'], 0, 'She wakes up at six in the morning.'),
   q('سَأَلَكَ صَدِيقُكَ: «مَتَى تَنَامُ؟». مَا الْجَوَابُ الْمُنَاسِبُ؟', 'A friend asks "When do you sleep?" What is a fitting answer?', ['أَنَامُ فِي السَّاعَةِ التَّاسِعَةِ مَسَاءً', 'اِسْمِي أَحْمَد', 'مِنَ الْأُرْدُنِّ'], 0, 'Answer with a time.'),
   q('مَاذَا تَعْنِي «مَتَى»؟', 'What does مَتَى mean?', ['Where', 'When', 'Who'], 1, 'مَتَى is when; أَيْنَ is where.'),
   q('كَيْفَ تَسْأَلُ عَنِ الْوَقْتِ؟', 'How do you ask for the time?', ['مَا السَّاعَةُ؟', 'مَنْ هَذَا؟', 'مَا لَوْنُهُ؟'], 0, 'مَا السَّاعَةُ؟ means "What time is it?"')
  ],
  pairs: { title: 'Match the word', items: [['Today', 'الْيَوْم'], ['Tomorrow', 'غَدًا'], ['Yesterday', 'أَمْس'], ['Morning', 'صَبَاحًا'], ['Evening', 'مَسَاءً'], ['When', 'مَتَى'], ['I wake up', 'أَسْتَيْقِظُ']], direction: 'en-ar' },
  discuss: [
   { ar: 'أَخْبِرْ صَدِيقًا عَنْ سَاعَةِ اسْتِيقَاظِكَ وَنَوْمِكَ.', en: 'Tell a friend when you wake up and when you go to bed.' },
   { ar: 'اِسْأَلْ: مَا هُوَ الْيَوْمُ؟ وَمَاذَا سَنَفْعَلُ غَدًا؟', en: 'Ask what day it is and what you will do tomorrow.' }
  ],
  identity: { ar: 'الْجُمُعَةُ يَوْمٌ مُمَيَّزٌ فِي كَثِيرٍ مِنَ الْبُلْدَانِ الْعَرَبِيَّةِ، وَهُوَ يَوْمُ اجْتِمَاعِ الْعَائِلَةِ وَالصَّلَاةِ.', en: 'Friday is a special day in many Arab countries, a day for family and prayer.' },
  exit: { ar: 'اُكْتُبْ ثَلَاثَةَ أَعْمَالٍ تَفْعَلُهَا كُلَّ يَوْمٍ وَوَقْتَهَا.', en: 'Write three things you do daily and the time.' }
 },
 {
  ...base, id: 'std-09-shopping-prices', order: 9, level: 'Beginner',
  unit: 'Standard Arabic · 9', unitAr: 'الْعَرَبِيَّةُ الْفُصْحَى – ٩', minutes: 14,
  title: 'Shopping and Prices', titleAr: 'التَّسَوُّقُ وَالْأَسْعَارُ',
  objectives: [
   { ar: 'أَنْ أَسْأَلَ: بِكَمْ هَذَا؟', en: 'Ask: how much is this?' },
   { ar: 'أَنْ أَقُولَ إِنَّ شَيْئًا غَالٍ أَوْ رَخِيصٌ', en: 'Say something is expensive or cheap' },
   { ar: 'أَنْ أَطْلُبَ مَا أُرِيدُ فِي الْمَحَلِّ', en: 'Ask for what I want in a shop' }
  ],
  starter: { ar: 'مَاذَا تُحِبُّ أَنْ تَشْتَرِيَ؟', en: 'What do you like to buy?' },
  words: [
   { ar: 'سُوق', en: 'Market' }, { ar: 'مَحَلّ', en: 'Shop' }, { ar: 'ثَمَن', en: 'Price' }, { ar: 'رَخِيص', en: 'Cheap' },
   { ar: 'غَالٍ', en: 'Expensive' }, { ar: 'دِرْهَم', en: 'Dirham' }, { ar: 'بِكَمْ', en: 'How much (for)' },
   { ar: 'أُرِيدُ', en: 'I want' }, { ar: 'قَمِيص', en: 'Shirt' }, { ar: 'حِذَاء', en: 'Shoes' }
  ],
  reading: { title: { ar: 'فِي الْمَحَلِّ', en: 'In the shop' }, kind: 'dialogue', lines: [
   d(S, 'أَهْلًا وَسَهْلًا. كَيْفَ أُسَاعِدُكَ؟', 'Welcome. How can I help you?'),
   d(A, 'أُرِيدُ قَمِيصًا أَزْرَقَ.', 'I want a blue shirt.'),
   d(S, 'تَفَضَّلْ، هَذَا قَمِيصٌ جَمِيلٌ.', 'Here you are, this is a nice shirt.'),
   d(A, 'بِكَمْ هَذَا الْقَمِيصُ؟', 'How much is this shirt?'),
   d(S, 'بِعِشْرِينَ دِرْهَمًا.', 'Twenty dirhams.'),
   d(A, 'هَذَا غَالٍ. هَلْ عِنْدَكُمْ قَمِيصٌ أَرْخَصُ؟', 'That is expensive. Do you have a cheaper shirt?'),
   d(S, 'نَعَمْ، هَذَا بِخَمْسَةَ عَشَرَ دِرْهَمًا.', 'Yes, this one is fifteen dirhams.'),
   d(A, 'هَذَا رَخِيصٌ. سَآخُذُهُ.', 'That is cheap. I will take it.'),
   d(S, 'تَفَضَّلْ.', 'Here you are.'),
   d(A, 'شُكْرًا. مَعَ السَّلَامَةِ.', 'Thank you. Goodbye.')
  ] },
  questions: [
   q('مَاذَا تَعْنِي كَلِمَةُ «رَخِيص»؟', 'What does رَخِيص mean?', ['Expensive', 'Cheap', 'New'], 1, 'رَخِيص is cheap; غَالٍ is expensive.'),
   q('تُرِيدُ أَنْ تَعْرِفَ ثَمَنَ حِذَاءٍ. مَاذَا تَسْأَلُ؟', 'You want to know the price of shoes. What do you ask?', ['بِكَمْ هَذَا الْحِذَاءُ؟', 'مَا لَوْنُكَ؟', 'مِنْ أَيْنَ أَنْتَ؟'], 0, 'بِكَمْ asks "how much?"'),
   q('الْقَمِيصُ بِعِشْرِينَ دِرْهَمًا وَتَرَاهُ كَثِيرًا. مَاذَا تَقُولُ؟', 'The shirt is twenty dirhams and you think it is too much. What do you say?', ['هَذَا غَالٍ', 'هَذَا جَدِيدٌ', 'هَذَا أَزْرَقُ'], 0, 'هَذَا غَالٍ means "this is expensive".'),
   q('قَالَ الْبَائِعُ: «كَيْفَ أُسَاعِدُكَ؟». مَا الْجَوَابُ الْمُنَاسِبُ؟', 'The seller says "How can I help you?" What is a fitting answer?', ['أُرِيدُ قَمِيصًا', 'تَشَرَّفْنَا', 'أَنَا مِنَ الْإِمَارَاتِ'], 0, 'Say what you want: أُرِيدُ…'),
   q('كَمْ ثَمَنُ الْقَمِيصِ الْأَرْخَصِ؟', 'How much is the cheaper shirt?', ['خَمْسَةَ عَشَرَ دِرْهَمًا', 'عِشْرُونَ دِرْهَمًا', 'عَشَرَةُ دَرَاهِمَ'], 0, 'The seller says خَمْسَةَ عَشَرَ دِرْهَمًا, fifteen.'),
   q('بَعْدَ أَنْ تَشْتَرِيَ، مَاذَا تَقُولُ لِلْبَائِعِ؟', 'After buying, what do you say to the seller?', ['شُكْرًا. مَعَ السَّلَامَةِ', 'مَا اسْمُكَ؟', 'مَنْ هَذَا؟'], 0, 'Thank them and say goodbye.'),
   q('مَا مَعْنَى «دِرْهَم»؟', 'What is a "دِرْهَم"?', ['A shop', 'A unit of money', 'A shirt'], 1, 'The dirham is a currency.')
  ],
  pairs: { title: 'Match the word', items: [['Market', 'سُوق'], ['Shop', 'مَحَلّ'], ['Price', 'ثَمَن'], ['Cheap', 'رَخِيص'], ['Expensive', 'غَالٍ'], ['Shirt', 'قَمِيص'], ['Shoes', 'حِذَاء']], direction: 'en-ar' },
  discuss: [
   { ar: 'مَثِّلُوا مَشْهَدًا: زَبُونٌ يَشْتَرِي قَمِيصًا مِنْ بَائِعٍ.', en: 'Role-play: a customer buys a shirt from a seller.' },
   { ar: 'اِسْأَلْ عَنْ ثَمَنِ شَيْءٍ وَقُلْ إِنَّهُ غَالٍ أَوْ رَخِيصٌ.', en: 'Ask the price of something and say whether it is expensive or cheap.' }
  ],
  identity: { ar: 'الْأَسْوَاقُ الْعَرَبِيَّةُ الْقَدِيمَةُ مَعْرُوفَةٌ بِالْأَلْوَانِ وَالْأَصْوَاتِ، وَيَتَحَدَّثُ النَّاسُ فِيهَا بِوُدٍّ.', en: 'Traditional Arab markets are known for colour and sound, and people chat warmly while they shop.' },
  exit: { ar: 'اُكْتُبْ سُؤَالًا تَسْأَلُهُ فِي الْمَحَلِّ وَجَوَابَهُ.', en: 'Write one question you would ask in a shop, and its answer.' }
 },
 {
  ...base, id: 'std-10-directions', order: 10, level: 'Intermediate',
  unit: 'Standard Arabic · 10', unitAr: 'الْعَرَبِيَّةُ الْفُصْحَى – ١٠', minutes: 14,
  title: 'Directions and Getting Around', titleAr: 'الِاتِّجَاهَاتُ وَالتَّنَقُّلُ',
  objectives: [
   { ar: 'أَنْ أَسْأَلَ عَنْ مَكَانٍ: أَيْنَ…؟', en: 'Ask where a place is' },
   { ar: 'أَنْ أَفْهَمَ يَمِينًا وَيَسَارًا وَمُسْتَقِيمًا', en: 'Understand right, left and straight' },
   { ar: 'أَنْ أَسْأَلَ بِأَدَبٍ: لَوْ سَمَحْتَ', en: 'Ask politely: excuse me' }
  ],
  starter: { ar: 'تَاهَ مِنْكَ الطَّرِيقُ. مَاذَا تَقُولُ لِشَخْصٍ فِي الشَّارِعِ؟', en: 'You are lost. What do you say to a person on the street?' },
  words: [
   { ar: 'أَيْنَ', en: 'Where' }, { ar: 'يَمِين', en: 'Right' }, { ar: 'يَسَار', en: 'Left' }, { ar: 'مُسْتَقِيم', en: 'Straight' },
   { ar: 'قَرِيب', en: 'Near' }, { ar: 'بَعِيد', en: 'Far' }, { ar: 'شَارِع', en: 'Street' }, { ar: 'مَطْعَم', en: 'Restaurant' },
   { ar: 'مَحَطَّة', en: 'Station' }, { ar: 'مُسْتَشْفَى', en: 'Hospital' }
  ],
  reading: { title: { ar: 'أَيْنَ الْمَحَطَّةُ؟', en: 'Where is the station?' }, kind: 'dialogue', lines: [
   d(A, 'لَوْ سَمَحْتِ، أَيْنَ الْمَحَطَّةُ؟', 'Excuse me, where is the station?'),
   d(S, 'الْمَحَطَّةُ قَرِيبَةٌ مِنْ هُنَا.', 'The station is near here.'),
   d(A, 'كَيْفَ أَذْهَبُ إِلَيْهَا؟', 'How do I get there?'),
   d(S, 'اِمْشِ مُسْتَقِيمًا إِلَى آخِرِ الشَّارِعِ.', 'Walk straight to the end of the street.'),
   d(A, 'ثُمَّ مَاذَا؟', 'And then?'),
   d(S, 'اِنْعَطِفْ يَمِينًا.', 'Turn right.'),
   d(A, 'هَلِ الْمَحَطَّةُ بَعِيدَةٌ؟', 'Is the station far?'),
   d(S, 'لَا، تَصِلُ بَعْدَ خَمْسِ دَقَائِقَ.', 'No, you will arrive in five minutes.'),
   d(A, 'شُكْرًا جَزِيلًا.', 'Thank you very much.'),
   d(S, 'عَفْوًا. مَعَ السَّلَامَةِ.', 'You are welcome. Goodbye.')
  ] },
  questions: [
   q('مَاذَا تَعْنِي كَلِمَةُ «يَسَار»؟', 'What does يَسَار mean?', ['Right', 'Left', 'Straight'], 1, 'يَسَار is left; يَمِين is right.'),
   q('تُرِيدُ أَنْ تَسْأَلَ شَخْصًا عَنِ الْمُسْتَشْفَى بِأَدَبٍ. مَاذَا تَقُولُ؟', 'You politely ask a stranger about the hospital. What do you say?', ['لَوْ سَمَحْتَ، أَيْنَ الْمُسْتَشْفَى؟', 'كَمْ عُمْرُ الْمُسْتَشْفَى؟', 'مَا لَوْنُ الْمُسْتَشْفَى؟'], 0, 'لَوْ سَمَحْتَ is "excuse me"; أَيْنَ is where.'),
   q('قَالَ لَكَ أَحَدٌ: «اِمْشِ مُسْتَقِيمًا». مَاذَا يَعْنِي؟', 'Someone tells you "اِمْشِ مُسْتَقِيمًا". What does it mean?', ['Walk straight ahead', 'Turn left', 'Stop here'], 0, 'مُسْتَقِيم means straight.'),
   q('أَيْنَ تَنْعَطِفُ بَعْدَ آخِرِ الشَّارِعِ؟', 'Where do you turn at the end of the street?', ['يَمِينًا', 'يَسَارًا', 'لَا تَنْعَطِفُ'], 0, 'She says اِنْعَطِفْ يَمِينًا: turn right.'),
   q('سَأَلْتَ: «هَلِ الْمَحَطَّةُ بَعِيدَةٌ؟». مَا الْجَوَابُ الْمُنَاسِبُ؟', 'You asked "Is the station far?" What is a fitting answer?', ['لَا، هِيَ قَرِيبَةٌ', 'أَنَا طَالِبٌ', 'عِنْدِي أَخٌ'], 0, 'A yes or no about distance: قَرِيبَة is near.'),
   q('بَعْدَ أَنْ يَدُلَّكَ أَحَدٌ عَلَى الطَّرِيقِ، مَاذَا تَقُولُ؟', 'After someone gives you directions, what do you say?', ['شُكْرًا جَزِيلًا', 'تَشَرَّفْنَا', 'مَا اسْمُكَ؟'], 0, 'شُكْرًا جَزِيلًا is thank you very much.'),
   q('مَا عَكْسُ «بَعِيد»؟', 'What is the opposite of بَعِيد?', ['قَرِيب', 'كَبِير', 'جَدِيد'], 0, 'بَعِيد is far; قَرِيب is near.')
  ],
  pairs: { title: 'Match the place or direction', items: [['Where', 'أَيْنَ'], ['Right', 'يَمِين'], ['Left', 'يَسَار'], ['Straight', 'مُسْتَقِيم'], ['Near', 'قَرِيب'], ['Street', 'شَارِع'], ['Hospital', 'مُسْتَشْفَى']], direction: 'en-ar' },
  discuss: [
   { ar: 'اِسْأَلْ عَنْ طَرِيقِ الْمَحَطَّةِ، وَصَدِيقُكَ يَدُلُّكَ.', en: 'Ask the way to the station while a friend gives you directions.' },
   { ar: 'دُلَّ زَائِرًا عَلَى مَكَانٍ قَرِيبٍ مِنْ بَيْتِكَ.', en: 'Give a visitor directions to a place near your home.' }
  ],
  identity: { ar: 'يُحِبُّ النَّاسُ مُسَاعَدَةَ الزَّائِرِ، وَغَالِبًا يَدُلُّونَهُ عَلَى الطَّرِيقِ بِابْتِسَامَةٍ.', en: 'People often enjoy helping a visitor and will usually point the way with a smile.' },
  exit: { ar: 'اُكْتُبْ ثَلَاثَ جُمَلٍ تَدُلُّ بِهَا عَلَى مَكَانٍ.', en: 'Write three sentences giving directions to a place.' }
 },
 {
  ...base, id: 'std-11-weather-seasons', order: 11, level: 'Intermediate',
  unit: 'Standard Arabic · 11', unitAr: 'الْعَرَبِيَّةُ الْفُصْحَى – ١١', minutes: 13,
  title: 'Weather and Seasons', titleAr: 'الطَّقْسُ وَالْفُصُولُ',
  objectives: [
   { ar: 'أَنْ أَسْأَلَ: كَيْفَ الطَّقْسُ؟', en: 'Ask: how is the weather?' },
   { ar: 'أَنْ أَصِفَ الطَّقْسَ: حَارٌّ، بَارِدٌ، مُمْطِرٌ', en: 'Describe the weather: hot, cold, rainy' },
   { ar: 'أَنْ أَعْرِفَ فُصُولَ السَّنَةِ', en: 'Know the seasons' }
  ],
  starter: { ar: 'كَيْفَ الطَّقْسُ الْيَوْمَ؟', en: 'How is the weather today?' },
  words: [
   { ar: 'الطَّقْس', en: 'The weather' }, { ar: 'حَارّ', en: 'Hot' }, { ar: 'بَارِد', en: 'Cold' }, { ar: 'مُشْمِس', en: 'Sunny' },
   { ar: 'مُمْطِر', en: 'Rainy' }, { ar: 'مَطَر', en: 'Rain' }, { ar: 'شَمْس', en: 'Sun' }, { ar: 'الشِّتَاء', en: 'Winter' },
   { ar: 'الصَّيْف', en: 'Summer' }, { ar: 'الرَّبِيع', en: 'Spring' }
  ],
  reading: { title: { ar: 'كَيْفَ الطَّقْسُ؟', en: 'How is the weather?' }, kind: 'dialogue', lines: [
   d(A, 'كَيْفَ الطَّقْسُ الْيَوْمَ؟', 'How is the weather today?'),
   d(S, 'الطَّقْسُ حَارٌّ وَمُشْمِسٌ.', 'The weather is hot and sunny.'),
   d(A, 'أُحِبُّ الصَّيْفَ. وَأَنْتِ؟', 'I like summer. And you?'),
   d(S, 'أُحِبُّ الشِّتَاءَ. الْجَوُّ بَارِدٌ وَجَمِيلٌ.', 'I like winter. The air is cold and lovely.'),
   d(A, 'هَلْ يَنْزِلُ الْمَطَرُ فِي بَلَدِكِ؟', 'Does it rain in your country?'),
   d(S, 'نَعَمْ، أَحْيَانًا فِي الشِّتَاءِ.', 'Yes, sometimes in winter.'),
   d(A, 'وَمَاذَا تَلْبَسِينَ فِي الْبَرْدِ؟', 'And what do you wear in the cold?'),
   d(S, 'أَلْبَسُ مِعْطَفًا ثَقِيلًا.', 'I wear a heavy coat.'),
   d(A, 'وَأَنَا أَلْبَسُ قُبَّعَةً فِي الشَّمْسِ.', 'And I wear a hat in the sun.'),
   d(S, 'فِكْرَةٌ جَيِّدَةٌ!', 'A good idea!')
  ] },
  questions: [
   q('مَاذَا تَعْنِي كَلِمَةُ «بَارِد»؟', 'What does بَارِد mean?', ['Hot', 'Cold', 'Sunny'], 1, 'بَارِد is cold; حَارّ is hot.'),
   q('تُرِيدُ أَنْ تَسْأَلَ عَنِ الطَّقْسِ. مَاذَا تَقُولُ؟', 'You want to ask about the weather. What do you say?', ['كَيْفَ الطَّقْسُ؟', 'كَمِ الثَّمَنُ؟', 'مَنْ هَذَا؟'], 0, 'كَيْفَ الطَّقْسُ؟ is "How is the weather?"'),
   q('خَرَجْتَ وَالْمَطَرُ يَنْزِلُ. مَاذَا تَقُولُ؟', 'You go out and it is raining. What do you say?', ['الطَّقْسُ مُمْطِرٌ', 'الطَّقْسُ مُشْمِسٌ', 'الطَّقْسُ جَدِيدٌ'], 0, 'مُمْطِر means rainy.'),
   q('أَيُّ فَصْلٍ تُحِبُّ سَلْمَى؟', 'Which season does Salma like?', ['الصَّيْف', 'الشِّتَاء', 'الرَّبِيع'], 1, 'She says: أُحِبُّ الشِّتَاءَ.'),
   q('قَالَ لَكَ أَحْمَد: «أُحِبُّ الصَّيْفَ. وَأَنْتَ؟». مَاذَا تَرُدُّ إِنْ كُنْتَ تُحِبُّ الرَّبِيعَ؟', 'Ahmad says "I like summer. And you?" What do you reply if you like spring?', ['أُحِبُّ الرَّبِيعَ', 'اِسْمِي رَبِيع', 'أَنَا بَارِدٌ'], 0, 'أُحِبُّ = I like.'),
   q('مَتَى يَنْزِلُ الْمَطَرُ فِي بَلَدِ سَلْمَى؟', 'When does it rain in Salma\'s country?', ['أَحْيَانًا فِي الشِّتَاءِ', 'كُلَّ يَوْمٍ', 'فِي الصَّيْفِ فَقَطْ'], 0, 'She says: أَحْيَانًا فِي الشِّتَاءِ.'),
   q('مَا مَعْنَى «مُشْمِس»؟', 'What does مُشْمِس mean?', ['Sunny', 'Windy', 'Cloudy'], 0, 'شَمْس is sun, so مُشْمِس is sunny.')
  ],
  pairs: { title: 'Match the weather word', items: [['Hot', 'حَارّ'], ['Cold', 'بَارِد'], ['Sunny', 'مُشْمِس'], ['Rainy', 'مُمْطِر'], ['Winter', 'الشِّتَاء'], ['Summer', 'الصَّيْف'], ['Autumn', 'الْخَرِيف']], direction: 'en-ar' },
  discuss: [
   { ar: 'تَحَدَّثْ مَعَ صَدِيقٍ عَنْ طَقْسِ الْيَوْمِ.', en: 'Chat with a friend about today\'s weather.' },
   { ar: 'اِسْأَلْ: أَيُّ فَصْلٍ تُحِبُّ؟ وَلِمَاذَا؟', en: 'Ask: which season do you like, and why?' }
  ],
  identity: { ar: 'الْحَدِيثُ عَنِ الطَّقْسِ طَرِيقَةٌ لَطِيفَةٌ لِبَدْءِ الْكَلَامِ مَعَ أَيِّ شَخْصٍ.', en: 'Talking about the weather is a friendly way to start a conversation with anyone.' },
  exit: { ar: 'اُكْتُبْ جُمْلَتَيْنِ عَنْ طَقْسِ الْيَوْمِ.', en: 'Write two sentences about today\'s weather.' }
 },
 {
  ...base, id: 'std-12-plans-small-talk', order: 12, level: 'Intermediate',
  unit: 'Standard Arabic · 12', unitAr: 'الْعَرَبِيَّةُ الْفُصْحَى – ١٢', minutes: 15,
  title: 'Making Plans and Small Talk', titleAr: 'الْخُطَطُ وَالْحَدِيثُ الْوُدِّيُّ',
  objectives: [
   { ar: 'أَنْ أَدْعُوَ صَدِيقًا لِعَمَلٍ مَعًا', en: 'Invite a friend to do something together' },
   { ar: 'أَنْ أَقْبَلَ الدَّعْوَةَ أَوْ أَعْتَذِرَ بِأَدَبٍ', en: 'Accept an invitation or politely say sorry' },
   { ar: 'أَنْ أَتَّفِقَ عَلَى الْمَكَانِ وَالْوَقْتِ', en: 'Agree on a place and time' }
  ],
  starter: { ar: 'مَاذَا سَتَفْعَلُ فِي نِهَايَةِ الْأُسْبُوعِ؟', en: 'What will you do at the weekend?' },
  words: [
   { ar: 'خُطَّة', en: 'Plan' }, { ar: 'نِهَايَةُ الْأُسْبُوعِ', en: 'Weekend' }, { ar: 'حَدِيقَة', en: 'Park / garden' }, { ar: 'فِكْرَة', en: 'Idea' },
   { ar: 'مُمْتَاز', en: 'Excellent' }, { ar: 'آسِف', en: 'Sorry (male) / آسِفَة (female)' }, { ar: 'مَشْغُول', en: 'Busy (male) / مَشْغُولَة (female)' },
   { ar: 'لَا مُشْكِلَةَ', en: 'No problem' }, { ar: 'نَلْتَقِي', en: 'We meet' }, { ar: 'اِتَّفَقْنَا', en: 'Agreed' }
  ],
  reading: { title: { ar: 'خُطَّةُ نِهَايَةِ الْأُسْبُوعِ', en: 'The weekend plan' }, kind: 'dialogue', lines: [
   d(A, 'مَاذَا سَتَفْعَلِينَ فِي نِهَايَةِ الْأُسْبُوعِ؟', 'What will you do at the weekend?'),
   d(S, 'لَا أَعْرِفُ بَعْدُ. وَأَنْتَ؟', 'I do not know yet. And you?'),
   d(A, 'أُرِيدُ أَنْ أَذْهَبَ إِلَى الْحَدِيقَةِ. هَلْ تُرِيدِينَ أَنْ تَأْتِي مَعِي؟', 'I want to go to the park. Would you like to come with me?'),
   d(S, 'فِكْرَةٌ مُمْتَازَةٌ! مَتَى نَذْهَبُ؟', 'Excellent idea! When shall we go?'),
   d(A, 'يَوْمَ السَّبْتِ فِي السَّاعَةِ الرَّابِعَةِ.', 'On Saturday at four.'),
   d(S, 'آسِفَةٌ، أَنَا مَشْغُولَةٌ فِي الرَّابِعَةِ.', 'Sorry, I am busy at four.'),
   d(A, 'لَا مُشْكِلَةَ. هَلِ الْخَامِسَةُ مُنَاسِبَةٌ؟', 'No problem. Is five suitable?'),
   d(S, 'نَعَمْ، الْخَامِسَةُ مُنَاسِبَةٌ.', 'Yes, five is suitable.'),
   d(A, 'إِذًا نَلْتَقِي هُنَاكَ.', 'Then we will meet there.'),
   d(S, 'اِتَّفَقْنَا! أَرَاكَ يَوْمَ السَّبْتِ.', 'Agreed! See you on Saturday.')
  ] },
  questions: [
   q('مَاذَا تَعْنِي «اِتَّفَقْنَا»؟', 'What does اِتَّفَقْنَا mean?', ['We agreed', 'We are late', 'We are lost'], 0, 'اِتَّفَقْنَا means "agreed".'),
   q('تُرِيدُ أَنْ تَدْعُوَ صَدِيقَكَ إِلَى الْحَدِيقَةِ. مَاذَا تَقُولُ؟', 'You want to invite your friend to the park. What do you say?', ['هَلْ تُرِيدُ أَنْ تَأْتِيَ مَعِي إِلَى الْحَدِيقَةِ؟', 'كَمْ ثَمَنُ الْحَدِيقَةِ؟', 'مَا لَوْنُ الْحَدِيقَةِ؟'], 0, 'This is a polite invitation: do you want to come with me?'),
   q('دَعَاكَ صَدِيقُكَ إِلَى الْحَدِيقَةِ وَالْفِكْرَةُ تُعْجِبُكَ. مَاذَا تَقُولُ؟', 'A friend invites you to the park and you like the idea. What do you say?', ['فِكْرَةٌ مُمْتَازَةٌ!', 'مَعَ السَّلَامَةِ', 'أَنَا مِنَ الْأُرْدُنِّ'], 0, 'فِكْرَةٌ مُمْتَازَةٌ means excellent idea.'),
   q('لَا تَسْتَطِيعُ الْمَجِيءَ لِأَنَّكَ مَشْغُولٌ. مَاذَا تَقُولُ؟', 'You cannot come because you are busy. What do you say?', ['آسِفٌ، أَنَا مَشْغُولٌ', 'اِتَّفَقْنَا', 'تَشَرَّفْنَا'], 0, 'آسِفٌ is sorry; مَشْغُولٌ is busy.'),
   q('قَالَتْ سَلْمَى: «آسِفَةٌ، أَنَا مَشْغُولَةٌ». مَاذَا تَرُدُّ بِلُطْفٍ؟', 'Salma says "Sorry, I am busy." What do you reply kindly?', ['لَا مُشْكِلَةَ', 'عَفْوًا، أَنَا جَائِعٌ', 'مَنْ أَنْتِ؟'], 0, 'لَا مُشْكِلَةَ is "no problem".'),
   q('فِي أَيِّ يَوْمٍ سَيَذْهَبَانِ إِلَى الْحَدِيقَةِ؟', 'On which day will they go to the park?', ['يَوْمَ السَّبْتِ', 'يَوْمَ الْجُمُعَةِ', 'يَوْمَ الْخَمِيسِ'], 0, 'Ahmad says: يَوْمَ السَّبْتِ.'),
   q('فِي أَيِّ سَاعَةٍ اتَّفَقَا عَلَى اللِّقَاءِ؟', 'At what time did they agree to meet?', ['الرَّابِعَةِ', 'الْخَامِسَةِ', 'السَّادِسَةِ'], 1, 'Four did not suit Salma, so they chose five (الْخَامِسَة).')
  ],
  pairs: { title: 'Match the phrase', items: [['Plan', 'خُطَّة'], ['Weekend', 'نِهَايَةُ الْأُسْبُوعِ'], ['Park', 'حَدِيقَة'], ['Idea', 'فِكْرَة'], ['Excellent', 'مُمْتَاز'], ['No problem', 'لَا مُشْكِلَةَ'], ['Agreed', 'اِتَّفَقْنَا']], direction: 'en-ar' },
  discuss: [
   { ar: 'اِدْعُ صَدِيقًا إِلَى الْحَدِيقَةِ وَاتَّفِقَا عَلَى الْوَقْتِ.', en: 'Invite a friend to the park and agree on a time.' },
   { ar: 'اِعْتَذِرْ بِأَدَبٍ عَنْ دَعْوَةٍ لَا تَسْتَطِيعُ قَبُولَهَا.', en: 'Politely turn down an invitation you cannot accept.' },
   { ar: 'ابْدَأْ حَدِيثًا وُدِّيًّا بِسُؤَالٍ عَنِ الطَّقْسِ أَوْ نِهَايَةِ الْأُسْبُوعِ.', en: 'Start small talk by asking about the weather or the weekend.' }
  ],
  identity: { ar: 'الْكَرَمُ وَالدَّعْوَةُ إِلَى اللِّقَاءِ مِنْ أَجْمَلِ مَا فِي الثَّقَافَةِ الْعَرَبِيَّةِ.', en: 'Generosity and inviting people to meet are among the warmest parts of Arab culture.' },
  exit: { ar: 'اُكْتُبْ دَعْوَةً قَصِيرَةً لِصَدِيقٍ وَرَدَّهُ عَلَيْهَا.', en: 'Write a short invitation to a friend and their reply.' }
 }
];
