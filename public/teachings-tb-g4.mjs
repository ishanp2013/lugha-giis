/* Textbook lessons: Grade 4, "العربية تجمعنا" (UAE Ministry of Education, Arabic for non-native speakers, Level 4).
   Texts and answers follow the Level 4 teacher guide (volume 1): listening texts, dictionary words and answer keys.
   Every lesson is marked review: true so a teacher checks it before use. */

const q = (ar, en, options, answer, why) => ({ q: { ar, en }, options, answer, why });
const tf = (ar, en, truth, why) => ({ q: { ar, en }, options: ['✓ صحيح · True', '✗ خطأ · False'], answer: truth ? 0 : 1, why });

export const TB_G4 = [
 {
  id: 'tb-g4-city-of-beauty', grade: 4, review: true, unit: 'Unit 1 · An Exciting Experience', unitAr: 'الوحدة الأولى – تجربة مثيرة', emoji: '🏙️', minutes: 30,
  title: 'A Visit to the City of Beauty', titleAr: 'زِيَارَةٌ إِلَى مَدِينَةِ الْجَمَال',
  objectives: [
   { ar: 'أَنْ أَسْتَمِعَ وَأُحَدِّدَ الْمَعْنَى الْكُلِّيَّ لِنَصٍّ وَصْفِيٍّ بَسِيط', en: 'Listen and find the overall meaning of a simple descriptive text' },
   { ar: 'أَنْ أُحَدِّدَ الْأَمَاكِنَ الْمَوْجُودَةَ فِي النَّصّ', en: 'Pick out the places mentioned in the text' },
   { ar: 'أَنْ أَصِفَ مَكَانًا بِصِفَاتٍ مُتَعَدِّدَة', en: 'Describe a place with several adjectives' }
  ],
  starter: { ar: 'مَا أَطْوَلُ بُرْجٍ فِي الْعَالَم؟ أَيْنَ يَقَعُ؟', en: 'What is the tallest tower in the world? Where is it? (Guessing game from the teacher guide.)' },
  words: [
   { ar: 'الْجَمَال', en: 'Beauty', emoji: '✨' }, { ar: 'مَطَار', en: 'Airport', emoji: '✈️' }, { ar: 'فُنْدُق', en: 'Hotel', emoji: '🏨' },
   { ar: 'مَطْعَم', en: 'Restaurant', emoji: '🍽️' }, { ar: 'شَارِع', en: 'Street', emoji: '🛣️' }, { ar: 'مُزْدَحِم', en: 'Crowded', emoji: '🚗' },
   { ar: 'وَاسِع', en: 'Spacious', emoji: '🏛️' }, { ar: 'جَدِيد', en: 'New', emoji: '🆕' }, { ar: 'حَدِيقَة', en: 'Garden / park', emoji: '🌳' }, { ar: 'بُرْج', en: 'Tower', emoji: '🗼' }
  ],
  reading: { title: { ar: 'سَام فِي مَدِينَةِ الْجَمَال', en: 'Sam in the City of Beauty' }, kind: 'text', lines: [
   { ar: 'مِمَّا لَا شَكَّ فِيهِ أَنَّنِي سَعِيدٌ بِزِيَارَةِ مَدِينَةِ الْجَمَالِ (دُبَيّ).', en: 'Without a doubt, I am happy to visit the City of Beauty (Dubai).' },
   { ar: 'اسْمِي سَام. عُمْرِي تِسْعُ سَنَوَاتٍ وَأَنَا مِنْ إِنْجِلْتِرَا.', en: 'My name is Sam. I am nine years old and I am from England.' },
   { ar: 'أَنَا الْآنَ فِي مَطَارِ دُبَيّ.', en: 'I am now at Dubai airport.' },
   { ar: 'أَنْتَقِلُ إِلَى الْفُنْدُقِ وَأَنْتَظِرُ صَدِيقِي سَيْف. الْفُنْدُقُ جَمِيلٌ وَوَاسِع.', en: 'I move to the hotel and wait for my friend Saif. The hotel is beautiful and spacious.' },
   { ar: 'أُرِيدُ أَنْ آكُلَ فِي مَطْعَمٍ مِنْ مَطَاعِمِ مُول دُبَيّ.', en: 'I want to eat at one of the restaurants of Dubai Mall.' },
   { ar: 'لَكِنْ لَمْ يَصِلْ سَيْفٌ بَعْدُ لِأَنَّ الشَّارِعَ مُزْدَحِم.', en: 'But Saif has not arrived yet because the street is crowded.' }
  ] },
  questions: [
   q('مَا اسْمُ مَدِينَةِ الْجَمَالِ فِي النَّصّ؟', 'Which city is called the City of Beauty in the text?', ['دُبَيّ', 'أَبُوظَبِي', 'لَنْدَن'], 0, 'The text says: مَدِينَةِ الْجَمَالِ (دُبَيّ).'),
   q('كَمْ عُمْرُ سَام؟', 'How old is Sam?', ['سَبْعُ سَنَوَات', 'تِسْعُ سَنَوَات', 'عَشْرُ سَنَوَات'], 1, 'He says: عُمْرِي تِسْعُ سَنَوَاتٍ (nine years).'),
   q('مِنْ أَيْنَ سَام؟', 'Where is Sam from?', ['مِنْ إِنْجِلْتِرَا', 'مِنَ الْهِنْد', 'مِنَ الْإِمَارَات'], 0, 'He says: أَنَا مِنْ إِنْجِلْتِرَا.'),
   q('مَنْ سَيْف؟', 'Who is Saif?', ['صَدِيقُ سَام', 'أَخُو سَام', 'مُعَلِّمُ سَام'], 0, 'Sam calls him صَدِيقِي سَيْف (my friend).'),
   q('أَيْنَ يَنْتَظِرُ سَامٌ سَيْفًا؟', 'Where does Sam wait for Saif?', ['فِي الْفُنْدُق', 'فِي الْمَدْرَسَة', 'فِي الْحَدِيقَة'], 0, 'He moves to the hotel and waits there.'),
   q('لِمَاذَا تَأَخَّرَ سَيْف؟', 'Why is Saif late?', ['لِأَنَّ الشَّارِعَ مُزْدَحِم', 'لِأَنَّهُ نَائِم', 'لِأَنَّ الْمَطَارَ بَعِيد'], 0, 'The text: لِأَنَّ الشَّارِعَ مُزْدَحِم.'),
   tf('عُمْرُ سَامٍ عَشْرُ سَنَوَات.', 'Sam is ten years old.', false, 'He is nine (تِسْعُ سَنَوَات).'),
   tf('الْفُنْدُقُ جَمِيلٌ وَوَاسِع.', 'The hotel is beautiful and spacious.', true, 'Stated directly in the text.')
  ],
  pairs: { title: 'Match the place word', items: [['Airport', 'مَطَار'], ['Hotel', 'فُنْدُق'], ['Restaurant', 'مَطْعَم'], ['Street', 'شَارِع'], ['Tower', 'بُرْج']], direction: 'en-ar' },
  discuss: [
   { ar: 'تَحَدَّثْ عَنْ مَكَانٍ تُحِبُّهُ فِي دُبَيّ أَوْ فِي بَلَدِك.', en: 'Talk about a place you love in Dubai or in your own country.' },
   { ar: 'صِفْ فُنْدُقًا أَوْ مَطْعَمًا بِثَلَاثِ صِفَات.', en: 'Describe a hotel or a restaurant with three adjectives.' }
  ],
  identity: { ar: 'دُبَيّ مَدِينَةٌ عَالَمِيَّةٌ فِيهَا أَطْوَلُ بُرْجٍ فِي الْعَالَم وَمَطَاعِمُ كَثِيرَةٌ يَزُورُهَا النَّاسُ مِنْ كُلِّ بَلَد.', en: 'Dubai is a global city with the tallest tower in the world and many restaurants that people from every country visit.' },
  exit: { ar: 'اُكْتُبْ ثَلَاثَةَ أَمَاكِنَ سَمِعْتَهَا فِي النَّصّ.', en: 'Write three places you heard in the text.' }
 },

 {
  id: 'tb-g4-school-tour', grade: 4, review: true, unit: 'Unit 1 · An Exciting Experience', unitAr: 'الوحدة الأولى – تجربة مثيرة', emoji: '🏫', minutes: 30,
  title: 'A Tour of My School', titleAr: 'جَوْلَةٌ فِي مَدْرَسَتِي',
  objectives: [
   { ar: 'أَنْ أَتَعَرَّفَ الْمَعْنَى الْعَامَّ لِلْحِوَارِ الْمَسْمُوع', en: 'Understand the general meaning of a listening dialogue' },
   { ar: 'أَنْ أُحَدِّدَ أَقْسَامَ الْمَدْرَسَةِ الْوَارِدَةَ فِي الْحِوَار', en: 'Identify the school places mentioned in the dialogue' },
   { ar: 'أَنْ أُمَثِّلَ الْأَدْوَارَ الْوَارِدَةَ فِي الْحِوَار', en: 'Act out the roles in the dialogue' }
  ],
  starter: { ar: 'مَا هَذَا؟ مَا هَذِهِ؟ سَمِّ الْأَمَاكِنَ الَّتِي تَرَاهَا فِي مَدْرَسَتِك.', en: 'What is this? Name the places you can see in your school.' },
  words: [
   { ar: 'جَوْلَة', en: 'Tour', emoji: '🚶' }, { ar: 'قَصِير', en: 'Short', emoji: '📏' }, { ar: 'طَابِق', en: 'Floor', emoji: '🏢' },
   { ar: 'مَكْتَبَة', en: 'Library', emoji: '📚' }, { ar: 'تَارِيخ', en: 'History', emoji: '🏛️' }, { ar: 'غُرْفَة', en: 'Room', emoji: '🚪' },
   { ar: 'مُخْتَبَر', en: 'Laboratory', emoji: '🔬' }, { ar: 'مَمَرّ', en: 'Corridor', emoji: '↔️' }, { ar: 'حَاسُوب', en: 'Computer', emoji: '💻' }, { ar: 'رَسْم', en: 'Drawing', emoji: '🎨' }
  ],
  reading: { title: { ar: 'جَوْلَةٌ فِي مَدْرَسَتِي', en: 'A tour of my school' }, kind: 'dialogue', lines: [
   { who: 'سَيْف', ar: 'مَرْحَبًا بِكَ فِي مَدْرَسَتِي الْكَبِيرَة.', en: 'Welcome to my big school.' },
   { who: 'سَام', ar: 'شُكْرًا، أَنَا مُتَحَمِّسٌ جِدًّا.', en: 'Thank you, I am very excited.' },
   { who: 'سَيْف', ar: 'هَيَّا بِنَا فِي جَوْلَةٍ قَصِيرَةٍ فِي الْمَدْرَسَة.', en: 'Let us take a short tour of the school.' },
   { who: 'سَيْف', ar: 'هَذِهِ الْمَكْتَبَة، أَقْرَأُ فِيهَا كَثِيرًا مِنْ تَارِيخِ بِلَادِي، وَهُنَا مُخْتَبَرُ الْعُلُوم.', en: 'This is the library; I read a lot about the history of my country here. And here is the science lab.' },
   { who: 'سَيْف', ar: 'أَمَّا هُنَاكَ فِي آخِرِ الْمَمَرِّ فَيُوجَدُ مُخْتَبَرُ الْحَاسُوب.', en: 'And there, at the end of the corridor, is the computer lab.' },
   { who: 'سَام', ar: 'أَيْنَ فِرْقَةُ الْمُوسِيقَى؟', en: 'Where is the music band?' },
   { who: 'سَيْف', ar: 'فِرْقَةُ الْمُوسِيقَى أَمَامَ غُرْفَةِ الرَّسْم.', en: 'The music band is in front of the drawing room.' },
   { who: 'سَام', ar: 'إِنَّهَا مَدْرَسَةٌ كَبِيرَةٌ حَقًّا.', en: 'It really is a big school.' }
  ] },
  questions: [
   q('بِمَاذَا يَشْعُرُ سَامٌ؟', 'How does Sam feel?', ['مُتَحَمِّس', 'خَائِف', 'حَزِين'], 0, 'He says: أَنَا مُتَحَمِّسٌ جِدًّا (very excited).'),
   q('مَاذَا يَقْرَأُ سَيْفٌ فِي الْمَكْتَبَة؟', 'What does Saif read in the library?', ['عَنْ تَارِيخِ بِلَادِه', 'عَنِ الْحَيَوَانَات', 'عَنِ الرِّيَاضَة'], 0, 'He reads a lot about the history of his country.'),
   q('أَيْنَ مُخْتَبَرُ الْحَاسُوب؟', 'Where is the computer lab?', ['فِي آخِرِ الْمَمَرّ', 'أَمَامَ الْمَكْتَبَة', 'فِي الْمَلْعَب'], 0, 'Saif says it is at the end of the corridor.'),
   q('أَيْنَ فِرْقَةُ الْمُوسِيقَى؟', 'Where is the music band?', ['أَمَامَ غُرْفَةِ الرَّسْم', 'فِي الْمَكْتَبَة', 'فِي مُخْتَبَرِ الْعُلُوم'], 0, 'The music band is in front of the drawing room.'),
   q('مَاذَا قَالَ سَامٌ عَنِ الْمَدْرَسَة؟', 'What did Sam say about the school?', ['إِنَّهَا مَدْرَسَةٌ كَبِيرَةٌ', 'إِنَّهَا مَدْرَسَةٌ صَغِيرَةٌ'], 0, 'He says: إِنَّهَا مَدْرَسَةٌ كَبِيرَةٌ حَقًّا.'),
   q('مَاذَا أَرَاهُ سَيْفٌ لِسَامٍ بِجَانِبِ الْمَكْتَبَة؟', 'What did Saif show Sam next to the library?', ['مُخْتَبَرُ الْعُلُوم', 'مَطْعَم', 'مَطَار'], 0, 'Saif: وَهُنَا مُخْتَبَرُ الْعُلُوم.'),
   tf('سَامٌ خَائِفٌ جِدًّا.', 'Sam is very scared.', false, 'He is excited (مُتَحَمِّس), not scared.'),
   tf('الْجَوْلَةُ فِي الْمَدْرَسَةِ قَصِيرَة.', 'The tour of the school is short.', true, 'Saif says: جَوْلَةٍ قَصِيرَةٍ.')
  ],
  pairs: { title: 'Match the school place', items: [['Library', 'مَكْتَبَة'], ['Corridor', 'مَمَرّ'], ['Laboratory', 'مُخْتَبَر'], ['Floor', 'طَابِق'], ['Drawing', 'رَسْم']], direction: 'en-ar' },
  discuss: [
   { ar: 'قُمْ بِجَوْلَةٍ فِي مَدْرَسَتِكَ وَقُلْ: هَذِهِ ... وَهُنَا ...', en: 'Tour your own school and say: This is ... and here is ...' },
   { ar: 'مَا الْمَكَانُ الْمُفَضَّلُ لَدَيْكَ فِي الْمَدْرَسَة؟ لِمَاذَا؟', en: 'What is your favourite place in school? Why?' }
  ],
  identity: { ar: 'نَحْتَرِمُ مَدْرَسَتَنَا وَنُحَافِظُ عَلَى نَظَافَتِهَا وَنَتَعَلَّمُ فِيهَا بِحُبّ.', en: 'We respect our school, keep it clean and learn in it with love.' },
  exit: { ar: 'اُكْتُبْ جُمْلَتَيْنِ عَنْ مَكَانٍ فِي مَدْرَسَتِك.', en: 'Write two sentences about a place in your school.' }
 },

 {
  id: 'tb-g4-invitation', grade: 4, review: true, unit: 'Unit 1 · An Exciting Experience', unitAr: 'الوحدة الأولى – تجربة مثيرة', emoji: '✉️', minutes: 30,
  title: 'In My Hospitality: Invitation Letters', titleAr: 'فِي ضِيَافَتِي',
  objectives: [
   { ar: 'أَنْ أُمَيِّزَ نَوْعَ الدَّعْوَة', en: 'Recognise the type of an invitation' },
   { ar: 'أَنْ أَسْتَخْرِجَ مَعْلُومَاتٍ مِنْ نَصِّ الرِّسَالَة', en: 'Find information in a letter' },
   { ar: 'أَنْ أُقَارِنَ بَيْنَ عِبَارَاتِ الْقَبُولِ وَالرَّفْض', en: 'Compare phrases of accepting and refusing' }
  ],
  starter: { ar: 'كَيْفَ نُرْسِلُ رِسَالَةً الْيَوْم؟ مَا الْفَرْقُ بَيْنَ رِسَالَةٍ رَسْمِيَّةٍ وَرِسَالَةٍ شَخْصِيَّة؟', en: 'How do we send a message today? What is the difference between a formal and a personal letter?' },
  words: [
   { ar: 'ضِيَافَة', en: 'Hospitality', emoji: '🤝' }, { ar: 'دَعْوَة', en: 'Invitation', emoji: '💌' }, { ar: 'رِسَالَة', en: 'Letter / message', emoji: '✉️' },
   { ar: 'قَبُول', en: 'Acceptance', emoji: '👍' }, { ar: 'رَفْض', en: 'Refusal', emoji: '👎' }, { ar: 'تَحِيَّة', en: 'Greeting', emoji: '👋' },
   { ar: 'تَأْكِيد', en: 'Confirmation', emoji: '✅' }, { ar: 'زِيَارَة', en: 'Visit', emoji: '🏠' }
  ],
  reading: { title: { ar: 'رِسَالَتَانِ بَيْنَ سَيْفٍ وَسَام', en: 'Two letters between Saif and Sam' }, kind: 'text', lines: [
   { ar: 'الرِّسَالَةُ الْأُولَى: صَدِيقِي سَام، تَحِيَّةً طَيِّبَةً وَبَعْدُ.', en: 'Letter one: My friend Sam, warm greetings.' },
   { ar: 'مِمَّا لَا شَكَّ فِيهِ أَنَّنَا قَضَيْنَا يَوْمًا سَعِيدًا فِي مَدْرَسَتِي مَعًا.', en: 'Without a doubt we spent a happy day together at my school.' },
   { ar: 'أُحِبُّ أَنْ أَدْعُوَكَ لِزِيَارَتِي فِي بَيْتِ الْعَائِلَةِ فِي الْجُمَيْرَا يَوْمَ الْجُمُعَةِ الْقَادِم. أَرْجُو التَّأْكِيدَ عَلَى قَبُولِ الدَّعْوَة. صَدِيقُك.', en: 'I would like to invite you to visit me at the family home in Jumeirah next Friday. Please confirm that you accept. Your friend.' },
   { ar: 'الرِّسَالَةُ الثَّانِيَة: صَدِيقِي سَيْف، تَحِيَّةً طَيِّبَةً وَبَعْدُ.', en: 'Letter two: My friend Saif, warm greetings.' },
   { ar: 'أَشْكُرُكَ عَلَى دَعْوَتِكَ لِقَضَاءِ يَوْمٍ فِي ضِيَافَةِ عَائِلَتِكَ الْكَرِيمَة.', en: 'Thank you for your invitation to spend a day as a guest of your generous family.' },
   { ar: 'مِنْ دَوَاعِي سُرُورِي قَبُولُ هَذِهِ الدَّعْوَة، وَأَرَاكَ يَوْمَ الْجُمُعَةِ الْقَادِمِ إِنْ شَاءَ اللَّه. صَدِيقُك.', en: 'It is my pleasure to accept this invitation, and I will see you next Friday, God willing. Your friend.' }
  ] },
  questions: [
   q('مَنْ أَرْسَلَ الرِّسَالَةَ الْأُولَى؟', 'Who sent the first letter?', ['سَيْف', 'سَام', 'جُون'], 0, 'The first letter is addressed to Sam, so Saif wrote it.'),
   q('مَا مَوْضُوعُ الرِّسَالَةِ الْأُولَى؟', 'What is the first letter about?', ['دَعْوَةٌ لِزِيَارَةِ الْبَيْت', 'شِرَاءُ كِتَاب', 'سُؤَالٌ عَنِ الطَّقْس'], 0, 'Saif invites Sam to visit his family home.'),
   q('أَيْنَ بَيْتُ عَائِلَةِ سَيْف؟', 'Where is Saif’s family home?', ['فِي الْجُمَيْرَا', 'فِي الْعَيْن', 'فِي الشَّارِقَة'], 0, 'The letter says: بَيْتِ الْعَائِلَةِ فِي الْجُمَيْرَا.'),
   q('فِي أَيِّ يَوْمٍ الدَّعْوَة؟', 'On which day is the invitation?', ['يَوْمَ الْجُمُعَة', 'يَوْمَ الْأَحَد', 'يَوْمَ السَّبْت'], 0, 'The invitation is for يَوْمَ الْجُمُعَةِ الْقَادِم.'),
   q('هَلْ قَبِلَ سَامٌ الدَّعْوَة؟', 'Did Sam accept the invitation?', ['نَعَم، قَالَ: أَرَاكَ يَوْمَ الْجُمُعَة', 'لَا، رَفَضَ الدَّعْوَة'], 0, 'He wrote: مِنْ دَوَاعِي سُرُورِي قَبُولُ هَذِهِ الدَّعْوَة.'),
   q('أَيُّ عِبَارَةٍ تَدُلُّ عَلَى الْقَبُول؟', 'Which phrase shows acceptance?', ['مِنْ دَوَاعِي سُرُورِي قَبُولُ الدَّعْوَة', 'أَعْتَذِرُ عَنْ عَدَمِ الْحُضُور'], 0, 'The first phrase is accepting; the second means “I apologise for not coming”.'),
   tf('الرِّسَالَتَانِ بَيْنَ صَدِيقَيْن.', 'Both letters are between two friends.', true, 'They begin with صَدِيقِي (my friend).'),
   tf('رَفَضَ سَامٌ دَعْوَةَ سَيْف.', 'Sam refused Saif’s invitation.', false, 'He accepted it.')
  ],
  pairs: { title: 'Match the word', items: [['Invitation', 'دَعْوَة'], ['Letter', 'رِسَالَة'], ['Greeting', 'تَحِيَّة'], ['Visit', 'زِيَارَة'], ['Hospitality', 'ضِيَافَة']], direction: 'en-ar' },
  discuss: [
   { ar: 'اُكْتُبْ رَدًّا عَلَى دَعْوَةِ سَيْفٍ بِطَرِيقَةٍ مُخْتَلِفَة.', en: 'Write a reply to Saif’s invitation in a different way.' },
   { ar: 'تَحَدَّثْ عَنْ يَوْمٍ قَضَيْتَهُ فِي ضِيَافَةِ أَحَدِ أَصْدِقَائِك.', en: 'Talk about a day you spent as a guest of one of your friends.' }
  ],
  identity: { ar: 'كَرَمُ الضِّيَافَةِ مِنْ أَجْمَلِ عَادَاتِنَا فِي الْإِمَارَات.', en: 'Generous hospitality is one of the most beautiful traditions in the UAE.' },
  exit: { ar: 'اُكْتُبْ عِبَارَةً لِلْقَبُولِ وَعِبَارَةً لِلرَّفْض.', en: 'Write one phrase for accepting and one for refusing.' }
 },

 {
  id: 'tb-g4-camel-race', grade: 4, review: true, unit: 'Unit 1 · An Exciting Experience', unitAr: 'الوحدة الأولى – تجربة مثيرة', emoji: '🐪', minutes: 30,
  title: 'Famous Races: The Camel Race', titleAr: 'سِبَاقَاتٌ مَشْهُورَة: سِبَاقُ الْهُجُن',
  objectives: [
   { ar: 'أَنْ أُحَدِّدَ مَوْضُوعَ النَّصِّ الْمَسْمُوع', en: 'Identify the topic of the listening text' },
   { ar: 'أَنْ أُمَيِّزَ الْمُفْرَدَاتِ الْجَدِيدَة', en: 'Recognise the new vocabulary' },
   { ar: 'أَنْ أُجِيبَ عَنْ أَسْئِلَةِ الْفَهْمِ وَالِاسْتِيعَاب', en: 'Answer comprehension questions' }
  ],
  starter: { ar: 'مَا أَشْهَرُ سِبَاقٍ فِي الْعَالَم؟ مَا السِّبَاقُ الْمُفَضَّلُ لَدَيْك؟', en: 'What is the most famous race in the world? What is your favourite race?' },
  words: [
   { ar: 'سِبَاق', en: 'Race', emoji: '🏁' }, { ar: 'الْهُجُن', en: 'Racing camels', emoji: '🐪' }, { ar: 'تَتَسَابَق', en: 'They race', emoji: '🏃' },
   { ar: 'أَرْض رَمْلِيَّة', en: 'Sandy ground', emoji: '🏜️' }, { ar: 'رَاكِب آلِيّ', en: 'Robot jockey', emoji: '🤖' }, { ar: 'يُشَجِّع', en: 'Cheers on', emoji: '📣' },
   { ar: 'مُثِيرَة', en: 'Exciting', emoji: '🎉' }, { ar: 'الْفَوْز', en: 'Winning', emoji: '🏆' }
  ],
  reading: { title: { ar: 'سِبَاقُ الْهُجُن', en: 'The camel race' }, kind: 'text', lines: [
   { ar: 'أَنَا سَام، وَلَمْ تَنْتَهِ جَوْلَتِي فِي الْإِمَارَاتِ بَعْد.', en: 'I am Sam, and my tour of the UAE is not over yet.' },
   { ar: 'فَقَدْ حَضَرْتُ الْيَوْمَ سِبَاقًا مَعَ صَدِيقِي سَيْف، يَا لَهُ مِنْ سِبَاقٍ رَائِع!', en: 'Today I attended a race with my friend Saif. What a wonderful race!' },
   { ar: 'شَاهَدْتُهُ لِأَوَّلِ مَرَّةٍ فِي حَيَاتِي، حَيْثُ هُنَاكَ مَجْمُوعَةٌ كَبِيرَةٌ مِنَ الْهُجُنِ تَتَسَابَقُ عَلَى أَرْضٍ رَمْلِيَّة.', en: 'I saw it for the first time in my life: a large group of racing camels race on sandy ground.' },
   { ar: 'وَكُنْتُ مُنْدَهِشًا لِأَنَّ رَاكِبًا آلِيًّا صَغِيرَ الْحَجْمِ كَانَ يَقُودُ هَذِهِ الْهُجُنَ السَّرِيعَة.', en: 'I was amazed because a small robot jockey was riding these fast camels.' },
   { ar: 'وَكَانَ هُنَاكَ عَدَدٌ كَبِيرٌ مِنَ النَّاسِ يُشَجِّعُونَ الْجِمَال. إِنَّهَا تَجْرِبَةٌ مُثِيرَةٌ حَقًّا.', en: 'And there were many people cheering on the camels. It is truly an exciting experience.' }
  ] },
  questions: [
   q('مَا مَوْضُوعُ النَّصّ؟', 'What is the text about?', ['سِبَاقُ الْهُجُن', 'سِبَاقُ السَّيَّارَات', 'سِبَاقُ السِّبَاحَة'], 0, 'The title and text are about a camel race.'),
   q('عَلَى أَيِّ أَرْضٍ تَتَسَابَقُ الْهُجُن؟', 'On what kind of ground do the camels race?', ['عَلَى أَرْضٍ رَمْلِيَّة', 'عَلَى الْمَاء', 'عَلَى الْجَلِيد'], 0, 'They race على أَرْضٍ رَمْلِيَّة (sandy ground).'),
   q('مَنْ حَضَرَ السِّبَاقَ مَعَ سَيْف؟', 'Who attended the race with Saif?', ['سَام', 'جَاسِم', 'كَارْلُوس'], 0, 'The narrator is Sam: حَضَرْتُ ... مَعَ صَدِيقِي سَيْف.'),
   q('مَنْ يَقُودُ الْهُجُنَ فِي السِّبَاق؟', 'Who rides the camels in the race?', ['رَاكِبٌ آلِيّ', 'طِفْلٌ صَغِير', 'مُعَلِّم'], 0, 'A small robot jockey (رَاكِبٌ آلِيّ).'),
   q('لِمَاذَا انْدَهَشَ سَام؟', 'Why was Sam amazed?', ['لِأَنَّ رَاكِبًا آلِيًّا كَانَ يَقُودُ الْهُجُن', 'لِأَنَّ السِّبَاقَ طَوِيل'], 0, 'He was amazed by the robot jockey.'),
   q('مَاذَا يَفْعَلُ النَّاسُ فِي السِّبَاق؟', 'What do the people do at the race?', ['يُشَجِّعُونَ الْجِمَال', 'يَنَامُون', 'يَطْبُخُون'], 0, 'They cheer on the camels (يُشَجِّعُونَ).'),
   tf('شَاهَدَ سَامٌ سِبَاقَ الْهُجُنِ لِأَوَّلِ مَرَّة.', 'Sam watched a camel race for the first time.', true, 'He says: شَاهَدْتُهُ لِأَوَّلِ مَرَّةٍ فِي حَيَاتِي.'),
   tf('السِّبَاقُ عَلَى أَرْضٍ خَضْرَاء.', 'The race is on green grass.', false, 'It is on sandy ground.')
  ],
  pairs: { title: 'Match the word', items: [['Race', 'سِبَاق'], ['Racing camels', 'الْهُجُن'], ['Robot jockey', 'رَاكِب آلِيّ'], ['Exciting', 'مُثِيرَة'], ['Winning', 'الْفَوْز']], direction: 'en-ar' },
  discuss: [
   { ar: 'مَاذَا تَعْرِفُ عَنْ سِبَاقِ الْهُجُنِ فِي الْإِمَارَات؟', en: 'What do you know about camel racing in the UAE?' },
   { ar: 'اذْكُرْ سِبَاقًا آخَرَ تُحِبُّ مُشَاهَدَتَهُ وَقُلْ لِمَاذَا.', en: 'Name another race you like to watch and say why.' }
  ],
  identity: { ar: 'سِبَاقُ الْهُجُنِ تُرَاثٌ إِمَارَاتِيٌّ قَدِيمٌ يُحِبُّهُ النَّاسُ وَيَحْضُرُونَهُ.', en: 'Camel racing is an old Emirati heritage that people love and attend.' },
  exit: { ar: 'اُكْتُبْ جُمْلَتَيْنِ عَنْ سِبَاقِ الْهُجُن.', en: 'Write two sentences about the camel race.' }
 },

 {
  id: 'tb-g4-colour-festival', grade: 4, review: true, unit: 'Unit 2 · Global Celebrations', unitAr: 'الوحدة الثانية – احْتِفَالَاتٌ عَالَمِيَّة', emoji: '🎨', minutes: 30,
  title: 'The Festival of Colours', titleAr: 'مِهْرَجَانُ الْأَلْوَان',
  objectives: [
   { ar: 'أَنْ أَعُدَّ الدُّوَلَ الْمَذْكُورَةَ فِي النَّصّ', en: 'List the countries mentioned in the text' },
   { ar: 'أَنْ أُجِيبَ عَنْ أَسْئِلَةِ الْفَهْمِ وَالِاسْتِيعَاب', en: 'Answer comprehension questions' },
   { ar: 'أَنْ أَصِفَ مِهْرَجَانًا بِصِفَاتٍ مُتَعَدِّدَة', en: 'Describe a festival with several adjectives' }
  ],
  starter: { ar: 'بِمَاذَا تُشْعِرُكَ الْأَلْوَان؟ مَا لَوْنُكَ الْمُفَضَّل؟', en: 'How do colours make you feel? What is your favourite colour?' },
  words: [
   { ar: 'احْتِفَال شَعْبِيّ', en: 'Popular celebration', emoji: '🎊' }, { ar: 'الْهِنْد', en: 'India', emoji: '🇮🇳' }, { ar: 'مِهْرَجَان', en: 'Festival', emoji: '🎪' },
   { ar: 'قُرُون', en: 'Centuries', emoji: '⏳' }, { ar: 'عُطْلَة', en: 'Holiday', emoji: '🏖️' }, { ar: 'ثِيَاب', en: 'Clothes', emoji: '👕' },
   { ar: 'قَوْسُ الْمَطَر', en: 'Rainbow', emoji: '🌈' }, { ar: 'بَوْدْرَة مُلَوَّنَة', en: 'Coloured powder', emoji: '🟣' }, { ar: 'هُتَاف', en: 'Cheering', emoji: '📢' }
  ],
  reading: { title: { ar: 'مِهْرَجَانُ الْأَلْوَان', en: 'The Festival of Colours' }, kind: 'text', lines: [
   { ar: 'مِهْرَجَانُ الْأَلْوَانِ هُوَ احْتِفَالٌ شَعْبِيٌّ بِقُدُومِ الرَّبِيع.', en: 'The Festival of Colours is a popular celebration of the coming of spring.' },
   { ar: 'يُقَامُ بَيْنَ مُنْتَصَفِ فِبْرَايِرَ وَبِدَايَةِ مَارِس مِنْ كُلِّ عَامٍ فِي بُلْدَانٍ مِثْلِ الْهِنْدِ وَبَنْغْلَادِيش وَنِيبَال وَسْرِيلَانْكَا وَبَاكِسْتَان.', en: 'It is held between mid-February and early March every year in countries such as India, Bangladesh, Nepal, Sri Lanka and Pakistan.' },
   { ar: 'وَيَعُودُ تَارِيخُ هَذَا الْمِهْرَجَانِ إِلَى قُرُونٍ عَدِيدَة.', en: 'The history of this festival goes back many centuries.' },
   { ar: 'هَذَا الْيَوْمُ يَوْمُ عُطْلَةٍ رَسْمِيَّةٍ، وَيَخْرُجُ النَّاسُ فِيهِ إِلَى الشَّوَارِعِ لِلِاحْتِفَالِ بِطُرُقٍ مُخْتَلِفَة.', en: 'This day is an official holiday and people go out into the streets to celebrate in different ways.' },
   { ar: 'يَخْرُجُونَ لَيْلًا مُرْتَدِينَ ثِيَابًا مُلَوَّنَةً مِنْ أَلْوَانِ الطَّيْفِ، أَلْوَانِ قَوْسِ الْمَطَر.', en: 'They go out wearing colourful clothes in the colours of the spectrum, the colours of the rainbow.' },
   { ar: 'وَيَتَرَاشَقُونَ بِالْأَلْوَانِ الْمَائِيَّةِ أَوْ بِبَوْدْرَةٍ مُلَوَّنَةٍ مُبْتَهِجِين، وَسَطَ هُتَافٍ وَصُرَاخٍ عَالٍ وَأَغَانٍ خَاصَّةٍ بِالْمُنَاسَبَة.', en: 'They happily throw water colours or coloured powder at each other, amid loud cheering and shouting and songs for the occasion.' }
  ] },
  questions: [
   q('لِمَاذَا سُمِّيَ بِمِهْرَجَانِ الْأَلْوَان؟', 'Why is it called the Festival of Colours?', ['لِأَنَّ النَّاسَ يَتَرَاشَقُونَ بِالْأَلْوَان', 'لِأَنَّ الْمَدِينَةَ مُلَوَّنَة', 'لِأَنَّهُ فِي الْخَرِيف'], 0, 'People throw colours and coloured powder at each other.'),
   q('هَلْ هَذَا الِاحْتِفَالُ قَدِيمٌ أَمْ جَدِيد؟', 'Is this celebration old or new?', ['قَدِيم', 'جَدِيد'], 0, 'Its history goes back many centuries (قُرُون).'),
   q('بِمَاذَا يَحْتَفِلُ النَّاسُ؟', 'What do the people celebrate?', ['بِقُدُومِ الرَّبِيع', 'بِقُدُومِ الشِّتَاء', 'بِنِهَايَةِ الْمَدْرَسَة'], 0, 'It celebrates the coming of spring.'),
   q('أَيُّ دَوْلَةٍ تَحْتَفِلُ بِالْمِهْرَجَان؟', 'Which country celebrates the festival?', ['الْهِنْد', 'إِسْبَانِيَا', 'بُولِيفِيَا'], 0, 'India is named in the text; Spain and Bolivia are for other festivals.'),
   q('بِمَاذَا يُشْبِهُ لَوْنُ ثِيَابِهِمْ؟', 'What are their clothes’ colours like?', ['أَلْوَانُ قَوْسِ الْمَطَر', 'أَبْيَضُ فَقَط', 'أَسْوَدُ فَقَط'], 0, 'The colours of the spectrum, the rainbow.'),
   q('مَاذَا يَفْعَلُ النَّاسُ فِي الشَّوَارِع؟', 'What do people do in the streets?', ['يَخْرُجُونَ بِثِيَابٍ مُلَوَّنَةٍ وَيَتَرَاشَقُونَ بِالْأَلْوَان', 'يَجْلِسُونَ بِصَمْت'], 0, 'They wear coloured clothes, throw colours and sing.'),
   tf('يَوْمُ الْمِهْرَجَانِ يَوْمُ عُطْلَةٍ رَسْمِيَّة.', 'The day of the festival is an official holiday.', true, 'The text calls it يَوْمُ عُطْلَةٍ رَسْمِيَّةٍ.'),
   tf('يُقَامُ الْمِهْرَجَانُ فِي دَوْلَةٍ وَاحِدَةٍ فَقَط.', 'The festival is held in only one country.', false, 'It is held in several countries: India, Bangladesh, Nepal, Sri Lanka and Pakistan.')
  ],
  pairs: { title: 'Match the word', items: [['Festival', 'مِهْرَجَان'], ['Holiday', 'عُطْلَة'], ['Clothes', 'ثِيَاب'], ['Rainbow', 'قَوْسُ الْمَطَر'], ['India', 'الْهِنْد']], direction: 'en-ar' },
  discuss: [
   { ar: 'لَوْ ذَهَبْتَ إِلَى الْهِنْدِ وَشَارَكْتَ فِي الْمِهْرَجَان، مَا الْأَلْوَانُ الَّتِي سَتَخْتَارُهَا؟ بِمَاذَا سَتَشْعُر؟', en: 'If you went to India and joined the festival, which colours would you choose? How would you feel?' },
   { ar: 'تَحَدَّثْ عَنِ احْتِفَالٍ شَعْبِيٍّ فِي بَلَدِك.', en: 'Talk about a popular celebration in your country.' }
  ],
  identity: { ar: 'نَتَقَبَّلُ عَادَاتِ الْآخَرِينَ وَلَا نَسْخَرُ مِنْهُمْ، فَالثَّقَافَاتُ تَتَحَاوَرُ وَتَتَبَادَلُ الْخِبْرَات.', en: 'We accept the customs of others and do not mock them; cultures talk and share experiences.' },
  exit: { ar: 'اُكْتُبْ ثَلَاثَةَ أَلْوَانٍ مِنْ قَوْسِ الْمَطَرِ بِالْعَرَبِيَّة.', en: 'Write three rainbow colours in Arabic.' }
 },

 {
  id: 'tb-g4-insect-festival', grade: 4, review: true, unit: 'Unit 2 · Global Celebrations', unitAr: 'الوحدة الثانية – احْتِفَالَاتٌ عَالَمِيَّة', emoji: '🐜', minutes: 30,
  title: 'The Insect Festival', titleAr: 'عِيدُ الْحَشَرَات',
  objectives: [
   { ar: 'أَنْ آخُذَ الْفِكْرَةَ الرَّئِيسَةَ فِي النَّصّ', en: 'Take the main idea of the text' },
   { ar: 'أَنْ أُجِيبَ عَنْ أَسْئِلَةِ الْفَهْمِ وَالِاسْتِيعَاب', en: 'Answer comprehension questions' },
   { ar: 'أَنْ أُبْدِيَ رَأْيِي بِجُمَلٍ بَسِيطَة (أَعْتَقِد، أُفَضِّل)', en: 'Give my opinion in simple sentences (I think, I prefer)' }
  ],
  starter: { ar: 'هَلْ أَكَلْتَ طَعَامًا غَرِيبًا مِنْ قَبْل؟ مَاذَا كَانَتْ مُكَوِّنَاتُه؟', en: 'Have you ever eaten strange food? What were its ingredients?' },
  words: [
   { ar: 'مُبْهِج', en: 'Cheerful', emoji: '😊' }, { ar: 'غَرِيب', en: 'Strange', emoji: '🤔' }, { ar: 'مُقْرِف', en: 'Disgusting', emoji: '🤢' },
   { ar: 'مُثِيرٌ لِلِاشْمِئْزَاز', en: 'Revolting', emoji: '😖' }, { ar: 'عَجِيب', en: 'Strange / amazing', emoji: '😮' }, { ar: 'حَشَرَات', en: 'Insects', emoji: '🐜' },
   { ar: 'قَوَارِض', en: 'Rodents', emoji: '🐭' }, { ar: 'تَقْلِيدِيّ', en: 'Traditional', emoji: '🍲' }, { ar: 'مُكَوِّنَات', en: 'Ingredients', emoji: '🥣' }
  ],
  reading: { title: { ar: 'احْتِفَالٌ عَجِيبٌ وَمُقْرِف', en: 'A strange and disgusting celebration' }, kind: 'text', lines: [
   { ar: 'هُنَاكَ كَثِيرٌ مِنَ الْأَعْيَادِ وَالِاحْتِفَالَاتِ وَالْمِهْرَجَانَاتِ حَوْلَ الْعَالَم.', en: 'There are many holidays, celebrations and festivals around the world.' },
   { ar: 'بَعْضُهَا مُبْهِجٌ وَمُفْرِح، وَبَعْضُهَا مُسَلٍّ، وَبَعْضُهَا غَرِيب.', en: 'Some are cheerful and joyful, some are entertaining and some are strange.' },
   { ar: 'لَكِنْ أَنْ يَحْتَفِلَ النَّاسُ بِعِيدٍ مُقْرِفٍ وَمُثِيرٍ لِلِاشْمِئْزَازِ فَهَذَا هُوَ الْعَجِيبُ مِنَ الْأَعْيَادِ الْعَجِيبَة.', en: 'But for people to celebrate a disgusting, revolting holiday is the strangest of the strange holidays.' },
   { ar: 'يَحْتَفِلُ بَعْضُ سُكَّانِ أَمْرِيكَا، وَخُصُوصًا فِي وِلَايَةِ كَارُولِينَا الشَّمَالِيَّة، بِعِيدِ الْحَشَرَاتِ فِي الْحَادِي عَشَرَ مِنْ سِبْتَمْبَر مِنْ كُلِّ عَام.', en: 'Some people in America, especially in North Carolina, celebrate Insect Day on 11 September every year.' },
   { ar: 'يَهْدِفُ الِاحْتِفَالُ إِلَى نَشْرِ ثَقَافَةِ الْأَطْعِمَةِ الَّتِي تَدْخُلُ الْحَشَرَاتُ وَبَعْضُ الْقَوَارِضِ فِي مُكَوِّنَاتِهَا الْأَسَاسِيَّة.', en: 'The celebration aims to spread a culture of foods that have insects and some rodents among their main ingredients.' },
   { ar: 'وَيَجْرِي سَنَوِيًّا بِرِعَايَةِ مَتْحَفِ نُورْث كَارُولِينَا الطَّبِيعِيّ، وَيُشَارِكُ فِيهِ آلَافٌ مِنْ سُكَّانِ الْوِلَايَة.', en: 'It is held every year under the care of the North Carolina Museum of Natural Sciences, and thousands of the state’s residents take part.' }
  ] },
  questions: [
   q('فِي أَيِّ بَلَدٍ يُحْتَفَلُ بِعِيدِ الْحَشَرَات؟', 'In which country is Insect Day celebrated?', ['أَمْرِيكَا', 'الْهِنْد', 'الْإِمَارَات'], 0, 'The text: بَعْضُ سُكَّانِ أَمْرِيكَا.'),
   q('فِي أَيِّ وِلَايَةٍ خُصُوصًا؟', 'In which state in particular?', ['كَارُولِينَا الشَّمَالِيَّة', 'كَالِيفُورْنِيَا', 'فْلُورِيدَا'], 0, 'North Carolina (كَارُولِينَا الشَّمَالِيَّة).'),
   q('فِي أَيِّ شَهْرٍ يُقَامُ الْعِيد؟', 'In which month is the holiday?', ['سِبْتَمْبَر', 'مَايُو', 'مَارِس'], 0, 'It is on 11 September.'),
   q('مَنْ يَرْعَى الِاحْتِفَال؟', 'Who sponsors the celebration?', ['مَتْحَفُ نُورْث كَارُولِينَا', 'مَدْرَسَة', 'فُنْدُق'], 0, 'It takes place under the care of the North Carolina museum.'),
   q('مَا هَدَفُ الِاحْتِفَال؟', 'What is the aim of the celebration?', ['نَشْرُ ثَقَافَةِ الْأَطْعِمَةِ الَّتِي تَدْخُلُ فِيهَا الْحَشَرَات', 'الرَّقْصُ فِي الشَّوَارِع', 'لَعِبُ الْكُرَة'], 0, 'It spreads the culture of foods containing insects.'),
   q('مَا مُرَادِفُ «غَرِيب»؟', 'What is a synonym of «غَرِيب» (strange)?', ['عَجِيب', 'جَمِيل', 'قَرِيب'], 0, 'The teacher guide stresses the pair غَرِيب – عَجِيب.'),
   q('مَا مُرَادِفُ «مُقْرِف»؟', 'What is a synonym of «مُقْرِف» (disgusting)?', ['مُثِيرٌ لِلِاشْمِئْزَاز', 'مُبْهِج', 'لَذِيذ'], 0, 'The guide stresses the pair مُقْرِف – مُثِيرٌ لِلِاشْمِئْزَاز.'),
   tf('عِيدُ الْحَشَرَاتِ فِي الْإِمَارَات.', 'Insect Day is held in the UAE.', false, 'It is celebrated in America (North Carolina).')
  ],
  pairs: { title: 'Match the word', items: [['Insects', 'حَشَرَات'], ['Rodents', 'قَوَارِض'], ['Traditional', 'تَقْلِيدِيّ'], ['Ingredients', 'مُكَوِّنَات'], ['Disgusting', 'مُقْرِف']], direction: 'en-ar' },
  discuss: [
   { ar: 'هَلْ سَتَأْكُلُ طَعَامًا لَا تَعْرِفُ مُكَوِّنَاتِه؟ لِمَاذَا؟', en: 'Would you eat food whose ingredients you do not know? Why?' },
   { ar: 'قَارِنْ بَيْنَ مِهْرَجَانِ الْأَلْوَانِ وَعِيدِ الْحَشَرَات: أُفَضِّلُ ... لِأَنَّ ...', en: 'Compare the Festival of Colours and Insect Day: I prefer ... because ...' }
  ],
  identity: { ar: 'نَحْتَرِمُ آرَاءَ الْآخَرِينَ وَلَوْ كَانَتْ مُخْتَلِفَةً عَنْ آرَائِنَا، وَنَحْفَظُ النِّعْمَةَ وَلَا نُسْرِف.', en: 'We respect other people’s opinions even when they differ from ours, and we value food and do not waste it.' },
  exit: { ar: 'قُلْ مَعْلُومَةً وَاحِدَةً عَنْ عِيدِ الْحَشَرَات.', en: 'Say one piece of information about Insect Day.' }
 },

 {
  id: 'tb-g4-tomato-festival', grade: 4, review: true, unit: 'Unit 2 · Global Celebrations', unitAr: 'الوحدة الثانية – احْتِفَالَاتٌ عَالَمِيَّة', emoji: '🍅', minutes: 30,
  title: 'The Tomato Festival: A Voice Invitation', titleAr: 'مِهْرَجَانُ حَرْبِ الطَّمَاطِم',
  objectives: [
   { ar: 'أَنْ أُمَيِّزَ نَوْعَ النَّصِّ الْمَسْمُوع', en: 'Recognise the type of the listening text' },
   { ar: 'أَنْ أُجِيبَ عَنْ أَسْئِلَةِ الْفَهْم', en: 'Answer comprehension questions' },
   { ar: 'أَنْ أَرُدَّ عَلَى النَّصِّ الْمَسْمُوعِ بِطَرِيقَةٍ مُنَاسِبَة', en: 'Reply to the listening text in a suitable way' }
  ],
  starter: { ar: 'مَاذَا تَفْعَلُ إِذَا أَرَدْتَ أَنْ تَتَوَاصَلَ مَعَ صَدِيقِكَ أَوْ قَرِيبِك؟ مَا أَسْهَلُ طَرِيقَة؟', en: 'What do you do if you want to contact a friend or relative? What is the easiest way?' },
  words: [
   { ar: 'احْتِفَالِيَّة', en: 'Celebration event', emoji: '🎉' }, { ar: 'أَتَوَاصَل', en: 'I get in touch', emoji: '📱' }, { ar: 'مُمَيَّزَة', en: 'Special', emoji: '⭐' },
   { ar: 'سَنَوِيّ', en: 'Yearly', emoji: '📅' }, { ar: 'حَرْبُ الطَّمَاطِم', en: 'Tomato fight', emoji: '🍅' }, { ar: 'التَّرَاشُق', en: 'Throwing at each other', emoji: '🤾' },
   { ar: 'صَاخِب', en: 'Noisy', emoji: '🔊' }, { ar: 'إِسْبَانِيَا', en: 'Spain', emoji: '🇪🇸' }
  ],
  reading: { title: { ar: 'رِسَالَةٌ صَوْتِيَّةٌ مِنْ كَارْلُوس', en: 'A voice message from Carlos' }, kind: 'text', lines: [
   { ar: 'مَرْحَبًا عَزِيزِي جَاسِم. كَيْفَ حَالُك؟', en: 'Hello, my dear Jassim. How are you?' },
   { ar: 'أَتَوَاصَلُ مَعَكَ مِنْ إِسْبَانِيَا لِدَعْوَتِكَ لِحُضُورِ احْتِفَالِيَّةٍ مُمَيَّزَةٍ جِدًّا.', en: 'I am getting in touch from Spain to invite you to a very special celebration.' },
   { ar: 'هُوَ مِهْرَجَانٌ سَنَوِيٌّ يُقَامُ فِي آخِرِ أَرْبِعَاءَ مِنْ شَهْرِ أُغُسْطُسَ مِنْ كُلِّ عَام: مِهْرَجَانُ حَرْبِ الطَّمَاطِم.', en: 'It is a yearly festival held on the last Wednesday of August every year: the Tomato Fight Festival.' },
   { ar: 'لَا شَكَّ أَنَّكَ سَمِعْتَ عَنْهُ، وَلَكِنِّي أَوَدُّ أَنْ تَرَاهُ وَتُجَرِّبَهُ.', en: 'No doubt you have heard about it, but I would like you to see it and try it.' },
   { ar: 'يَسْتَمِرُّ الْمِهْرَجَانُ أُسْبُوعًا كَامِلًا، يَتِمُّ فِيهِ التَّرَاشُقُ بِالطَّمَاطِمِ لِمُدَّةِ سَاعَةٍ يَوْمِيًّا فِي جَوٍّ صَاخِبٍ مَصْحُوبٍ بِالْمُوسِيقَى.', en: 'The festival lasts a whole week, with tomato throwing for an hour daily in a noisy atmosphere with music.' },
   { ar: 'أَتَمَنَّى أَنْ تَتَمَكَّنَ مِنْ تَلْبِيَةِ دَعْوَتِي. بِانْتِظَارِ رَدِّك. صَدِيقُكَ كَارْلُوس.', en: 'I hope you can accept my invitation. Waiting for your reply. Your friend Carlos.' }
  ] },
  questions: [
   q('مَنِ الْمُتَحَدِّث؟', 'Who is the speaker?', ['كَارْلُوس', 'جَاسِم', 'سَام'], 0, 'The message ends: صَدِيقُكَ كَارْلُوس.'),
   q('مَا نَوْعُ الرِّسَالَة؟', 'What kind of message is it?', ['دَعْوَةٌ لِحُضُورِ مِهْرَجَان', 'إِعْلَانٌ تِجَارِيّ', 'نَشْرَةٌ جَوِّيَّة'], 0, 'Carlos invites Jassim to the tomato festival.'),
   q('مِنْ أَيِّ بَلَدٍ يَتَكَلَّمُ كَارْلُوس؟', 'Which country is Carlos speaking from?', ['إِسْبَانِيَا', 'الْهِنْد', 'أَمْرِيكَا'], 0, 'He says: أَتَوَاصَلُ مَعَكَ مِنْ إِسْبَانِيَا.'),
   q('مَتَى يُقَامُ الْمِهْرَجَان؟', 'When is the festival held?', ['فِي آخِرِ أَرْبِعَاءَ مِنْ أُغُسْطُس', 'فِي أَوَّلِ جُمُعَةٍ مِنْ مَارِس', 'فِي سِبْتَمْبَر'], 0, 'The last Wednesday of August each year.'),
   q('كَمْ يَسْتَمِرُّ الْمِهْرَجَان؟', 'How long does the festival last?', ['أُسْبُوعًا كَامِلًا', 'يَوْمًا وَاحِدًا', 'شَهْرًا'], 0, 'It lasts a whole week (أُسْبُوعًا كَامِلًا).'),
   q('كَمْ يَسْتَمِرُّ التَّرَاشُقُ كُلَّ يَوْم؟', 'How long does the throwing last each day?', ['سَاعَةً', 'يَوْمًا', 'دَقِيقَة'], 0, 'لِمُدَّةِ سَاعَةٍ يَوْمِيًّا (an hour daily).'),
   q('أَيُّ عِبَارَةٍ مُنَاسِبَةٌ لِقَبُولِ الدَّعْوَة؟', 'Which phrase suits accepting the invitation?', ['شُكْرًا لِدَعْوَتِكَ، سَأَحْضُر', 'أَعْتَذِر، لَا أَسْتَطِيعُ الْحُضُور'], 0, 'The first says “Thanks for the invitation, I will come”.'),
   tf('الرِّسَالَةُ مَكْتُوبَةٌ طَوِيلَة.', 'The message is a long written letter.', false, 'It is a short voice message (رِسَالَةٌ صَوْتِيَّة).')
  ],
  pairs: { title: 'Match the word', items: [['Yearly', 'سَنَوِيّ'], ['Special', 'مُمَيَّزَة'], ['Noisy', 'صَاخِب'], ['Spain', 'إِسْبَانِيَا'], ['Tomato fight', 'حَرْبُ الطَّمَاطِم']], direction: 'en-ar' },
  discuss: [
   { ar: 'مَا إِيجَابِيَّاتُ وَسَلْبِيَّاتُ مِهْرَجَانِ حَرْبِ الطَّمَاطِم؟', en: 'What are the positives and negatives of the tomato festival?' },
   { ar: 'مَاذَا تَقْتَرِحُ أَنْ يَصْنَعُوا بِالطَّمَاطِمِ بَدَلًا مِنَ التَّرَاشُقِ بِهَا؟', en: 'What do you suggest they make with the tomatoes instead of throwing them?' }
  ],
  identity: { ar: 'حِفْظُ النِّعْمَةِ وَعَدَمُ الْإِسْرَافِ مِنْ قِيَمِنَا الْجَمِيلَة.', en: 'Valuing food and not wasting it is one of our beautiful values.' },
  exit: { ar: 'اُكْتُبْ رَدًّا قَصِيرًا عَلَى دَعْوَةِ كَارْلُوس.', en: 'Write a short reply to Carlos’s invitation.' }
 },

 {
  id: 'tb-g4-neighbours-day', grade: 4, review: true, unit: 'Unit 2 · Global Celebrations', unitAr: 'الوحدة الثانية – احْتِفَالَاتٌ عَالَمِيَّة', emoji: '🏘️', minutes: 30,
  title: 'Hit-Your-Neighbour Day in Bolivia', titleAr: 'عِيدُ ضَرْبِ الْجِيرَان',
  objectives: [
   { ar: 'أَنْ أُمَيِّزَ الْمُفْرَدَاتِ الْجَدِيدَةَ وَأَفْهَمَهَا', en: 'Recognise and understand the new vocabulary' },
   { ar: 'أَنْ أُجِيبَ عَنْ أَسْئِلَةِ الْفَهْمِ وَالِاسْتِيعَاب', en: 'Answer comprehension questions' },
   { ar: 'أَنْ أُقَارِنَ بَيْنَ عِيدَيْنِ مُسْتَخْدِمًا صِيغَةَ «أَفْعَل مِنْ»', en: 'Compare two holidays using the “more than” form' }
  ],
  starter: { ar: 'مَاذَا لَوْ خَصَّصْنَا يَوْمًا فِي السَّنَةِ نَحْتَفِلُ فِيهِ بِالْمُشَاجَرَات؟', en: 'What if we set aside one day a year to celebrate fights?' },
  words: [
   { ar: 'جِيرَان', en: 'Neighbours', emoji: '🏘️' }, { ar: 'مَكَانَة', en: 'Status / standing', emoji: '🏅' }, { ar: 'ضَرْب', en: 'Hitting', emoji: '👊' },
   { ar: 'اعْتِقَاد', en: 'Belief', emoji: '💭' }, { ar: 'مَحَبَّة', en: 'Love', emoji: '❤️' }, { ar: 'كَرَاهِيَة', en: 'Hatred', emoji: '💢' },
   { ar: 'مُشَاجَرَة', en: 'Fight', emoji: '🤼' }, { ar: 'مَحَاصِيل', en: 'Crops', emoji: '🌾' }, { ar: 'حَظّ', en: 'Luck', emoji: '🍀' }, { ar: 'بُولِيفِيَا', en: 'Bolivia', emoji: '🇧🇴' }
  ],
  reading: { title: { ar: 'عِيدُ ضَرْبِ الْجِيرَانِ فِي بُولِيفِيَا', en: 'Hit-Your-Neighbour Day in Bolivia' }, kind: 'text', lines: [
   { ar: 'لِلْجَارِ مَكَانَةٌ عَظِيمَةٌ فِي مُعْظَمِ الدُّوَلِ وَعِنْدَ مُعْظَمِ الشُّعُوب.', en: 'Neighbours have a great standing in most countries and among most peoples.' },
   { ar: 'لَكِنْ رُبَّمَا يَخْتَلِفُ الْأَمْرُ فِي بُولِيفِيَا، الَّتِي تُقِيمُ سَنَوِيًّا وَاحِدًا مِنْ أَكْثَرِ الِاحْتِفَالَاتِ غَرَابَةً وَخُطُورَة.', en: 'But things may differ in Bolivia, which holds each year one of the strangest and most dangerous celebrations.' },
   { ar: 'وَهُوَ عِيدُ ضَرْبِ الْجِيرَان.', en: 'It is Hit-Your-Neighbour Day.' },
   { ar: 'يَخْرُجُ النَّاسُ مِنْ بُيُوتِهِمْ فِي أَحَدِ أَيَّامِ شَهْرِ مَايُو لِيَضْرِبُوا جِيرَانَهُمْ بِقُوَّةٍ وَشِدَّة.', en: 'People come out of their homes on one day in May to hit their neighbours hard.' },
   { ar: 'اعْتِقَادًا مِنْهُمْ أَنَّ هَذَا يَجْلِبُ لَهُمُ الْحَظَّ السَّعِيدَ وَيَزِيدُ فِي وَفْرَةِ الْمَحَاصِيل.', en: 'They believe this brings them good luck and increases the abundance of crops.' },
   { ar: 'هَذَا لَا يَعْنِي أَنَّهُمْ لَا يُحِبُّونَ جِيرَانَهُمْ، فَسَبَبُ الِاحْتِفَالِ لَا عَلَاقَةَ لَهُ عِنْدَهُمْ بِالْمَحَبَّةِ أَوِ الْكَرَاهِيَة.', en: 'This does not mean they do not love their neighbours; for them the reason for the celebration has nothing to do with love or hatred.' }
  ] },
  questions: [
   q('مَا مَوْضُوعُ النَّصّ؟', 'What is the text about?', ['مُشَاجَرَةٌ بَيْنَ الْجِيرَانِ فِي عِيدٍ غَرِيب', 'سِبَاقُ خُيُول', 'رِحْلَةٌ إِلَى الْمَتْحَف'], 0, 'It describes a strange holiday in which neighbours hit each other.'),
   q('فِي أَيِّ بَلَدٍ هَذَا الْعِيد؟', 'In which country is this holiday?', ['بُولِيفِيَا', 'إِسْبَانِيَا', 'الْهِنْد'], 0, 'The text: فِي بُولِيفِيَا.'),
   q('فِي أَيِّ شَهْرٍ يَحْدُث؟', 'In which month does it happen?', ['مَايُو', 'سِبْتَمْبَر', 'فِبْرَايِر'], 0, 'On one day of the month of May.'),
   q('لِمَاذَا يَحْتَفِلُونَ بِهِ؟', 'Why do they celebrate it?', ['لِجَلْبِ الْحَظِّ وَزِيَادَةِ الْمَحَاصِيل', 'لِأَنَّهُمْ يَكْرَهُونَ جِيرَانَهُمْ', 'لِاسْتِقْبَالِ الرَّبِيع'], 0, 'They believe it brings luck and more crops.'),
   q('هَلْ يَكْرَهُونَ جِيرَانَهُم؟', 'Do they hate their neighbours?', ['لَا، الْأَمْرُ لَا عَلَاقَةَ لَهُ بِالْمَحَبَّةِ وَالْكَرَاهِيَة', 'نَعَم، يَكْرَهُونَهُم'], 0, 'The text says it is unrelated to love or hatred.'),
   q('مَا ضِدُّ «مَحَبَّة»؟', 'What is the opposite of «مَحَبَّة» (love)?', ['كَرَاهِيَة', 'شِدَّة', 'حَظّ'], 0, 'مَحَبَّة and كَرَاهِيَة appear together as opposites.'),
   tf('لِلْجَارِ مَكَانَةٌ عَظِيمَةٌ فِي مُعْظَمِ الدُّوَل.', 'Neighbours have a great standing in most countries.', true, 'It is the first sentence of the text.'),
   tf('يَضْرِبُ النَّاسُ جِيرَانَهُمْ فِي شَهْرِ مَارِس.', 'People hit their neighbours in March.', false, 'It is in May (مَايُو).')
  ],
  pairs: { title: 'Match the word', items: [['Neighbours', 'جِيرَان'], ['Love', 'مَحَبَّة'], ['Crops', 'مَحَاصِيل'], ['Luck', 'حَظّ'], ['Belief', 'اعْتِقَاد']], direction: 'en-ar' },
  discuss: [
   { ar: 'ابْتَكِرْ عِيدًا جَدِيدًا لِلِاحْتِفَالِ بَيْنَ الْجِيرَانِ بِدُونِ ضَرْب.', en: 'Invent a new neighbours’ holiday with no hitting.' },
   { ar: 'قَارِنْ بَيْنَ هَذَا الْعِيدِ وَعِيدٍ فِي بَلَدِك: أَيُّهُمَا أَجْمَل؟', en: 'Compare this holiday with one in your country: which is nicer?' }
  ],
  identity: { ar: 'لِلْجَارِ حُقُوقٌ عَلَيْنَا: نُحْسِنُ إِلَيْهِ وَنَتَسَامَحُ مَعَهُ وَنَزُورُهُ.', en: 'A neighbour has rights over us: we are kind to them, forgive them and visit them.' },
  exit: { ar: 'اُكْتُبْ جُمْلَةً عَنِ الْجَارِ الطَّيِّب.', en: 'Write a sentence about a good neighbour.' }
 },

 {
  id: 'tb-g4-silence-day', grade: 4, review: true, unit: 'Unit 2 · Global Celebrations', unitAr: 'الوحدة الثانية – احْتِفَالَاتٌ عَالَمِيَّة', emoji: '🤫', minutes: 30,
  title: 'The Day of Silence in Bali', titleAr: 'عِيدُ الصَّمْتِ فِي بَالِي',
  objectives: [
   { ar: 'أَنْ أَخْتَارَ عُنْوَانًا لِلنَّصِّ الْمَسْمُوع', en: 'Choose a title for the listening text' },
   { ar: 'أَنْ أُمَيِّزَ الْمُفْرَدَاتِ الْجَدِيدَة', en: 'Recognise the new vocabulary' },
   { ar: 'أَنْ أُبْدِيَ رَأْيِي: أُؤَيِّدُ أَوْ أُعَارِض', en: 'Give my opinion: I agree or I disagree' }
  ],
  starter: { ar: 'مَنْ زَارَ جَزِيرَةَ بَالِي؟ أَيْنَ تُوجَدُ؟ مَا مَعْنَى «جَزِيرَة»؟', en: 'Who has visited the island of Bali? Where is it? What does “island” mean?' },
  words: [
   { ar: 'جَزِيرَة', en: 'Island', emoji: '🏝️' }, { ar: 'صَمْت', en: 'Silence', emoji: '🤫' }, { ar: 'تَأَمُّل', en: 'Meditation / reflection', emoji: '🧘' },
   { ar: 'ارْتِبَاط', en: 'Connection', emoji: '🔗' }, { ar: 'مَنَازِل', en: 'Houses', emoji: '🏠' }, { ar: 'الْأَصْوَات', en: 'Sounds', emoji: '🔊' },
   { ar: 'مُنَاظَرَة', en: 'Debate', emoji: '🗣️' }, { ar: 'أُعَارِض', en: 'I disagree', emoji: '🙅' }, { ar: 'أُؤَيِّد', en: 'I agree / support', emoji: '🙆' }
  ],
  reading: { title: { ar: 'عِيدُ الصَّمْتِ فِي بَالِي', en: 'The Day of Silence in Bali' }, kind: 'text', lines: [
   { ar: 'جَزِيرَةُ بَالِي هِيَ إِحْدَى جُزُرِ إِنْدُونِيسِيَا.', en: 'The island of Bali is one of the islands of Indonesia.' },
   { ar: 'يَحْتَفِلُ النَّاسُ فِيهَا فِي شَهْرِ مَارِسَ بِعِيدٍ صَامِتٍ يَقُومُ عَلَى الصَّمْتِ وَالتَّأَمُّل.', en: 'People there celebrate in March with a silent holiday based on silence and meditation.' },
   { ar: 'وَعَلَى الرَّغْمِ مِنِ ارْتِبَاطِ الِاحْتِفَالَاتِ بِالْمُوسِيقَى وَالْغِنَاءِ وَالْأَصْوَاتِ الْعَالِيَة،', en: 'Although celebrations are usually linked with music, singing and loud sounds,' },
   { ar: 'إِلَّا أَنَّ هَذَا الْعِيدَ يَخْلُو مِنْ أَيِّ صَوْتٍ، سَوَاءٌ مِنَ الْكَلَامِ أَمْ تَشْغِيلِ التِّلْفِزْيُونِ أَوِ الرَّادِيُو.', en: 'this holiday is free of any sound, whether from speaking or from turning on the television or the radio.' },
   { ar: 'وَيَجْلِسُ النَّاسُ فِي مَنَازِلِهِمْ فِي هَذَا الْيَوْمِ لِلتَّأَمُّل.', en: 'And people sit in their homes on this day to reflect.' }
  ] },
  questions: [
   q('مَا الْعُنْوَانُ الْمُنَاسِبُ لِلنَّصّ؟', 'What is a suitable title for the text?', ['عِيدُ الصَّمْتِ وَالتَّأَمُّل', 'عِيدُ الْأَلْوَان', 'سِبَاقُ الْهُجُن'], 0, 'The text is about a holiday of silence and reflection.'),
   q('أَيْنَ تَقَعُ جَزِيرَةُ بَالِي؟', 'Where is the island of Bali?', ['فِي إِنْدُونِيسِيَا', 'فِي إِسْبَانِيَا', 'فِي بُولِيفِيَا'], 0, 'It is one of the islands of Indonesia.'),
   q('فِي أَيِّ شَهْرٍ يَحْتَفِلُونَ؟', 'In which month do they celebrate?', ['مَارِس', 'مَايُو', 'أُغُسْطُس'], 0, 'The text says: فِي شَهْرِ مَارِس.'),
   q('عَلَى مَاذَا يَقُومُ هَذَا الْعِيد؟', 'What is this holiday based on?', ['الصَّمْتِ وَالتَّأَمُّل', 'الْغِنَاءِ وَالرَّقْص', 'السِّبَاق'], 0, 'It is based on silence and meditation.'),
   q('أَيْنَ يَجْلِسُ النَّاسُ فِي هَذَا الْيَوْم؟', 'Where do people sit on this day?', ['فِي مَنَازِلِهِم', 'فِي الشَّوَارِع', 'فِي الْمَلْعَب'], 0, 'They sit in their homes (مَنَازِلِهِمْ).'),
   q('هَلْ يَخْرُجُ النَّاسُ مِنْ بُيُوتِهِمْ فِي عِيدِ الصَّمْت؟', 'Do people go out of their homes on the Day of Silence?', ['لَا', 'نَعَم'], 0, 'No, they stay home in silence.'),
   tf('فِي هَذَا الْعِيدِ يُشَغِّلُ النَّاسُ الرَّادِيُو.', 'On this holiday people turn on the radio.', false, 'The holiday is free of any sound, including radio and television.'),
   tf('عِيدُ الصَّمْتِ يَخْتَلِفُ عَنِ الِاحْتِفَالَاتِ الْمُعْتَادَةِ.', 'The Day of Silence differs from usual celebrations.', true, 'Usual celebrations have loud sounds; this one has none.')
  ],
  pairs: { title: 'Match the word', items: [['Island', 'جَزِيرَة'], ['Silence', 'صَمْت'], ['Houses', 'مَنَازِل'], ['Sounds', 'الْأَصْوَات'], ['Debate', 'مُنَاظَرَة']], direction: 'en-ar' },
  discuss: [
   { ar: 'هَلْ أَنْتَ مَعَ عِيدِ الصَّمْتِ أَمْ ضِدَّهُ؟ أُؤَيِّدُ / أُعَارِضُ لِأَنَّ ...', en: 'Are you for or against a Day of Silence? I agree / disagree because ...' },
   { ar: 'مَا فَوَائِدُ الصَّمْتِ وَمَا فَوَائِدُ الْكَلَام؟', en: 'What are the benefits of silence and the benefits of speaking?' }
  ],
  identity: { ar: 'تَتَنَوَّعُ احْتِفَالَاتُ الشُّعُوبِ، وَنَحْتَرِمُ اخْتِلَافَهَا وَنَتَعَلَّمُ مِنْهَا.', en: 'Peoples’ celebrations vary; we respect the differences and learn from them.' },
  exit: { ar: 'اُكْتُبْ رَأْيَكَ فِي عِيدِ الصَّمْتِ بِجُمْلَتَيْن.', en: 'Write your opinion of the Day of Silence in two sentences.' }
 }
];
