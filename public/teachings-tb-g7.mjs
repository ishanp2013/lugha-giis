/* Grade 7 textbook lessons: "العربية تجمعنا" (UAE Ministry of Education, Arabic for non-native speakers, Level 7).
   Built from the student book text (OCR cleaned conservatively). Every lesson is marked review: true so a teacher checks it. */

const q = (ar, en, options, answer, why) => ({ q: { ar, en }, options, answer, why });
const tf = (ar, en, truth, why) => ({ q: { ar, en }, options: ['✓ صحيح · True', '✗ خطأ · False'], answer: truth ? 0 : 1, why });

const UNIT3 = { unit: 'Unit 3 · Young Interests', unitAr: 'الوحدة الثالثة – اهتمامات ناشئ' };
const UNIT4 = { unit: 'Unit 4 · Inventions and Discoveries', unitAr: 'الوحدة الرابعة – اختراعات واكتشافات' };
const UNIT5 = { unit: 'Unit 5 · Natural Phenomena', unitAr: 'الوحدة الخامسة – ظواهر طبيعية' };
const UNIT6 = { unit: 'Unit 6 · Major Disasters', unitAr: 'الوحدة السادسة – كوارث عالمية' };

export const TB_G7 = [
 {
  id: 'tb-g7-warm-home', grade: 7, ...UNIT3, emoji: '🏡', minutes: 35, review: true,
  title: 'The Warm Home', titleAr: 'الْبَيْتُ الدَّافِئ',
  objectives: [
   { ar: 'أَسْتَمِعُ وَأُحَدِّدُ تَفَاصِيلَ فِي نَصٍّ عَنِ الْبَيْتِ وَالْأُسْرَة', en: 'Listen to and pick out details in a text about home and family' },
   { ar: 'أَقْرَأُ أَقْوَالًا مَشْهُورَةً وَأُحَدِّدُ الْمَوْضُوعَ الْأَكْثَرَ تَكْرَارًا', en: 'Read famous sayings and find the most repeated topic' },
   { ar: 'أَتَعَرَّفُ الْكِنَايَةَ: قَوْلُ شَيْءٍ وَقَصْدُ شَيْءٍ آخَرَ', en: 'Recognise metonymy (kināya): saying one thing and meaning another' }
  ],
  starter: { ar: 'مَا الَّذِي يَجْعَلُ الْبَيْتَ دَافِئًا؟ هَلْ هُوَ الْأَثَاثُ أَمِ النَّاسُ؟', en: 'What makes a home warm? Is it the furniture or the people?' },
  words: [
   { ar: 'التَّفَاهُم', en: 'Understanding', emoji: '🤝' }, { ar: 'التَّعَاطُف', en: 'Sympathy', emoji: '💞' }, { ar: 'الْوِئَام', en: 'Harmony', emoji: '☮️' },
   { ar: 'أَحْضَان', en: 'Arms / embrace', emoji: '🤗' }, { ar: 'قَوْل', en: 'A saying', emoji: '💬' }, { ar: 'عِبَارَة', en: 'Phrase', emoji: '📝' },
   { ar: 'مَشْهُور', en: 'Famous', emoji: '⭐' }, { ar: 'مُكَدَّسَة', en: 'Piled up / crowded', emoji: '📚' }
  ],
  reading: { title: { ar: 'أَقْوَالٌ عَنِ الْبَيْتِ وَالْأُسْرَة', en: 'Sayings about home and family' }, kind: 'list', lines: [
   { ar: 'بَيْتٌ بِلَا كُتُبٍ جَسَدٌ بِلَا رُوحٍ.', en: 'A house without books is a body without a soul.' },
   { ar: 'لَا نَعْرِفُ حُبَّ أَبْنَائِنَا لَنَا حَتَّى نُصْبِحَ آبَاءً.', en: 'We do not know our children’s love for us until we become parents.' },
   { ar: 'عِنْدَمَا تَنْظُرُ إِلَى حَيَاتِكَ، فَإِنَّ أَعْظَمَ حُبٍّ هُوَ حُبُّ الْعَائِلَةِ.', en: 'When you look at your life, the greatest love is the love of family.' },
   { ar: 'طِيبَةُ الْأَبِ أَعْلَى مِنَ الْقِمَمِ وَطِيبَةُ الْأُمِّ أَعْمَقُ مِنَ الْمُحِيطَاتِ.', en: 'A father’s kindness is higher than mountain peaks; a mother’s kindness is deeper than the oceans.' },
   { ar: 'الْعِلْمُ يَرْفَعُ بَيْتًا لَا عِمَادَ لَهُ، وَالْجَهْلُ يَهْدِمُ بَيْتَ الْعِزِّ وَالْكَرَمِ.', en: 'Knowledge raises a house with no pillar; ignorance destroys the house of honour and generosity.' },
   { ar: 'إِنْ لَمْ تَسْتَطِعْ أَنْ تَكُونَ نَجْمًا فِي السَّمَاءِ، فَحَاوِلْ أَنْ تَكُونَ مِصْبَاحًا فِي الْمَنْزِلِ.', en: 'If you cannot be a star in the sky, try to be a lamp in the house.' },
   { ar: 'الْأُسْرَةُ الْإِيجَابِيَّةُ حِضْنٌ دَافِئٌ لِلصَّغِيرِ حَتَّى يَكْبُرَ، وَلِلْمَرِيضِ حَتَّى يَبْرَأَ، وَلِلطَّالِبِ حَتَّى يَتَفَوَّقَ، وَلِلشَّابِّ حَتَّى يُحَقِّقَ ذَاتَهُ.', en: 'A positive family is a warm embrace for the child until he grows, the sick until he recovers, the student until he excels, and the young person until he fulfils himself.' }
  ] },
  questions: [
   q('مَا مَوْضُوعُ هَذِهِ الْأَقْوَالِ؟', 'What is the topic of these sayings?', ['الْبَيْتُ وَالْأُسْرَة', 'السَّفَرُ وَالسِّيَاحَة', 'الرِّيَاضَةُ وَالْأَلْعَاب'], 0, 'Every saying is about the house and the family.'),
   q('بَيْتٌ بِلَا كُتُبٍ يُشْبِهُ ...', 'A house without books is like ...', ['حَدِيقَةٍ بِلَا وُرُودٍ', 'جَسَدٍ بِلَا رُوحٍ', 'سَمَاءٍ بِلَا نُجُومٍ'], 1, 'The saying says: بَيْتٌ بِلَا كُتُبٍ جَسَدٌ بِلَا رُوحٍ.'),
   q('الْعِلْمُ يَرْفَعُ بَيْتًا ...', 'Knowledge raises a house that ...', ['لَا بَابَ لَهُ', 'لَا عِمَادَ لَهُ'], 1, 'عِمَاد means pillar: knowledge lifts even a house with no pillar.'),
   q('الْأُسْرَةُ الْإِيجَابِيَّةُ حِضْنٌ دَافِئٌ لِلصَّغِيرِ حَتَّى ...', 'A positive family is a warm embrace for the child until he ...', ['يَكْبُرَ', 'يَنَامَ', 'يَذْهَبَ'], 0, 'The text says: لِلصَّغِيرِ حَتَّى يَكْبُرَ (until he grows up).'),
   q('مَنْ قَالَ: «الْأُسْرَةُ الْإِيجَابِيَّةُ حِضْنٌ دَافِئٌ»؟', 'Who said: “A positive family is a warm embrace”?', ['أَحْمَدُ شَوْقِي', 'الشَّيْخُ مُحَمَّدُ بْنُ رَاشِدٍ آلُ مَكْتُوم', 'تُومَاسُ جِيفَرْسُون'], 1, 'The textbook credits Sheikh Mohammed bin Rashid Al Maktoum.'),
   tf('طِيبَةُ الْأُمِّ أَعْمَقُ مِنَ الْمُحِيطَاتِ.', 'A mother’s kindness is deeper than the oceans.', true, 'This is exactly what the saying states.'),
   tf('الْجَهْلُ يَرْفَعُ بَيْتَ الْعِزِّ وَالْكَرَمِ.', 'Ignorance raises the house of honour and generosity.', false, 'It is knowledge that raises; ignorance يَهْدِمُ (destroys).'),
   q('«الْمَكَانُ مَلِيءٌ بِالذُّبَابِ» كِنَايَةٌ عَنْ أَنَّ الْمَكَانَ ...', '“The place is full of flies” is a metonymy meaning the place is ...', ['جَمِيل', 'مُتَّسِخ', 'هَادِئ'], 1, 'The book explains it: المَكَانُ مُتَّسِخٌ (dirty).')
  ],
  pairs: { title: 'Match the word', items: [['Understanding', 'التَّفَاهُم'], ['Sympathy', 'التَّعَاطُف'], ['Harmony', 'الْوِئَام'], ['Embrace', 'أَحْضَان'], ['Famous', 'مَشْهُور'], ['A saying', 'قَوْل']], direction: 'en-ar' },
  discuss: [
   { ar: 'أَيُّ قَوْلٍ أَعْجَبَكَ أَكْثَرَ؟ وَلِمَاذَا؟', en: 'Which saying did you like most? Why?' },
   { ar: 'كَيْفَ تَجْعَلُ بَيْتَكَ مَكَانًا دَافِئًا؟', en: 'How can you make your home a warm place?' },
   { ar: 'اُكْتُبْ عِبَارَةً جَدِيدَةً عَنِ الْأُسْرَةِ.', en: 'Write a new phrase about the family.' }
  ],
  identity: { ar: 'الْأُسْرَةُ هِيَ أَسَاسُ الْمُجْتَمَعِ فِي دَوْلَةِ الْإِمَارَاتِ، وَالْبَيْتُ الدَّافِئُ يَبْنِيهِ الْحُبُّ وَالِاحْتِرَامُ.', en: 'The family is the foundation of society in the UAE, and a warm home is built on love and respect.' },
  exit: { ar: 'اُذْكُرْ كَلِمَتَيْنِ جَدِيدَتَيْنِ مِنْ دَرْسِ الْيَوْمِ.', en: 'Say two new words from today’s lesson.' }
 },

 {
  id: 'tb-g7-swap-roles', grade: 7, ...UNIT3, emoji: '👩‍👧', minutes: 35, review: true,
  title: 'Swapping Roles', titleAr: 'تَبَادُلُ الْأَدْوَار',
  objectives: [
   { ar: 'أَقْرَأُ مُذَكِّرَاتٍ شَخْصِيَّةً وَأُقَارِنُ بَيْنَهَا وَبَيْنَ رِسَالَةٍ', en: 'Read a personal diary entry and compare it with a letter' },
   { ar: 'أَسْتَخْدِمُ تَعْبِيرَاتٍ مِثْلَ «عَلَى عَجَلٍ» لِلْحَدِيثِ عَنْ يَوْمِي', en: 'Use expressions such as “in a hurry” to talk about my day' },
   { ar: 'أَتَعَرَّفُ تَرْتِيبَ الْأَحْدَاثِ فِي يَوْمِيَّاتٍ', en: 'Follow the order of events in a diary' }
  ],
  starter: { ar: 'مَاذَا لَوْ تَبَادَلْتَ الْأَدْوَارَ مَعَ أُمِّكَ يَوْمًا كَامِلًا؟ مَاذَا سَتَفْعَلُ؟', en: 'What if you swapped roles with your mother for a whole day? What would you do?' },
  words: [
   { ar: 'وَصْفَةُ طَبْخٍ', en: 'Cooking recipe', emoji: '🍳' }, { ar: 'إِجْبَارِيَّة', en: 'Compulsory', emoji: '📌' }, { ar: 'عَلَى عَجَلٍ', en: 'In a hurry', emoji: '⏱️' },
   { ar: 'الْمُبَالَغَة', en: 'Exaggeration', emoji: '🎭' }, { ar: 'التَّذَمُّر', en: 'Complaining', emoji: '😤' }, { ar: 'شَاقّ', en: 'Tiring / hard', emoji: '😓' },
   { ar: 'أَوْهَام', en: 'Illusions', emoji: '💭' }, { ar: 'تَارِيخُ الصَّلَاحِيَّة', en: 'Expiry date', emoji: '📅' }
  ],
  reading: { title: { ar: 'مِنْ مُذَكِّرَاتِ طَالِبَة', en: 'From a student’s diary' }, kind: 'text', lines: [
   { ar: 'يَوْمُ تَبَادُلِ الْأَدْوَارِ مَعَ أُمِّي: الْخَمِيس، ٢٤ نُوفَمْبَر ٢٠٢٢م.', en: 'Role-swap day with my mother: Thursday, 24 November 2022.' },
   { ar: 'كَانَ الْيَوْمُ مُرْهِقًا جِدًّا إِلَى أَقْصَى حَدٍّ.', en: 'The day was extremely tiring.' },
   { ar: 'لَمْ أَكُنْ أَتَخَيَّلُ أَنَّ دَوْرَهَا شَاقٌّ إِلَى هَذِهِ الدَّرَجَةِ.', en: 'I never imagined her role was this hard.' },
   { ar: 'اسْتَيْقَظْتُ مُبَكِّرًا، وَأَطْعَمْتُ أَخِي الصَّغِيرَ إِفْطَارَهُ عَلَى عَجَلٍ.', en: 'I woke up early and fed my little brother his breakfast in a hurry.' },
   { ar: 'كُنْتُ أَتَسَاءَلُ: كَيْفَ تَقُومُ أُمِّي بِكُلِّ هَذِهِ الْمَهَامِّ وَحْدَهَا؟', en: 'I kept wondering how my mother does all these tasks by herself.' },
   { ar: 'وَتَذَكَّرْتُ عِنْدَمَا كُنْتُ أَتَذَمَّرُ مِنْ مُسَاعَدَتِهَا فِي أَشْيَاءَ بَسِيطَةٍ، فَنَدِمْتُ نَدَمًا كَبِيرًا.', en: 'I remembered when I used to complain about helping her with simple things, and I felt very sorry.' },
   { ar: 'وَفِي نِهَايَةِ الْيَوْمِ احْتَضَنْتُ أُمِّي وَشَكَرْتُهَا كَثِيرًا عَلَى مَا تَقُومُ بِهِ مِنْ أَعْمَالٍ عَدِيدَةٍ مِنْ أَجْلِ رَاحَتِنَا.', en: 'At the end of the day I hugged my mother and thanked her a lot for the many things she does for our comfort.' },
   { ar: 'أُحِبُّكِ يَا أُمِّي!', en: 'I love you, Mum!' }
  ] },
  questions: [
   q('مَا نَوْعُ هَذَا النَّصِّ؟', 'What kind of text is this?', ['مُذَكِّرَاتٌ شَخْصِيَّة', 'قِصَّةٌ خَيَالِيَّة', 'إِعْلَانٌ تِجَارِيّ'], 0, 'It is a diary (مُذَكِّرَات) written by a student.'),
   q('كَيْفَ كَانَ يَوْمُ الطَّالِبَةِ؟', 'How was the student’s day?', ['مُرْهِقًا جِدًّا', 'مُمِلًّا', 'سَهْلًا جِدًّا'], 0, 'She says: كَانَ الْيَوْمُ مُرْهِقًا جِدًّا.'),
   q('مَاذَا فَعَلَتِ الطَّالِبَةُ فِي الصَّبَاحِ؟', 'What did the student do in the morning?', ['ذَهَبَتْ إِلَى السُّوقِ', 'أَطْعَمَتْ أَخَاهَا الصَّغِيرَ الْإِفْطَارَ', 'سَافَرَتْ'], 1, 'She fed her little brother his breakfast in a hurry.'),
   q('مَاذَا فَعَلَتِ الطَّالِبَةُ فِي نِهَايَةِ الْيَوْمِ؟', 'What did she do at the end of the day?', ['اِحْتَضَنَتْ أُمَّهَا وَشَكَرَتْهَا', 'غَضِبَتْ مِنْ أُمِّهَا', 'نَامَتْ مُبَكِّرًا'], 0, 'She hugged her mother and thanked her.'),
   tf('اِكْتَشَفَتِ الطَّالِبَةُ أَنَّ دَوْرَ أُمِّهَا سَهْلٌ.', 'The student found that her mother’s role is easy.', false, 'She says it is شَاقٌّ (hard) to this degree.'),
   tf('نَدِمَتِ الطَّالِبَةُ لِأَنَّهَا كَانَتْ تَتَذَمَّرُ مِنَ الْمُسَاعَدَةِ.', 'The student regretted that she used to complain about helping.', true, 'She remembered complaining and felt very sorry (نَدِمْتُ).'),
   q('مَعْنَى «عَلَى عَجَلٍ» هُوَ ...', 'The meaning of «عَلَى عَجَلٍ» is ...', ['بِبُطْءٍ', 'بِسُرْعَةٍ', 'بِصَمْتٍ'], 1, 'عَلَى عَجَلٍ means in a hurry, quickly.')
  ],
  pairs: { title: 'Match the word', items: [['Compulsory', 'إِجْبَارِيَّة'], ['In a hurry', 'عَلَى عَجَلٍ'], ['Complaining', 'التَّذَمُّر'], ['Exaggeration', 'الْمُبَالَغَة'], ['Expiry date', 'تَارِيخُ الصَّلَاحِيَّة'], ['Cooking recipe', 'وَصْفَةُ طَبْخٍ']], direction: 'en-ar' },
  discuss: [
   { ar: 'مَاذَا تَفْعَلُ أُمُّكَ مِنْ أَجْلِ الْأُسْرَةِ كُلَّ يَوْمٍ؟', en: 'What does your mother do for the family every day?' },
   { ar: 'كَيْفَ تُسَاعِدُ فِي الْبَيْتِ؟', en: 'How do you help at home?' },
   { ar: 'اُكْتُبْ جُمْلَتَيْنِ عَنْ يَوْمٍ مُرْهِقٍ مَرَرْتَ بِهِ.', en: 'Write two sentences about a tiring day you had.' }
  ],
  identity: { ar: 'شُكْرُ الْأُمِّ وَاحْتِرَامُهَا جُزْءٌ مِنْ قِيَمِنَا الْعَرَبِيَّةِ وَالْإِمَارَاتِيَّةِ.', en: 'Thanking and respecting mothers is part of our Arab and Emirati values.' },
  exit: { ar: 'اُكْتُبْ جُمْلَةَ شُكْرٍ لِأُمِّكَ أَوْ لِأَحَدِ أَفْرَادِ أُسْرَتِكَ.', en: 'Write a thank-you sentence to your mother or a family member.' }
 },

 {
  id: 'tb-g7-invention-or-discovery', grade: 7, ...UNIT4, emoji: '💡', minutes: 35, review: true,
  title: 'Invention or Discovery?', titleAr: 'اخْتِرَاعٌ أَمِ اكْتِشَاف؟',
  objectives: [
   { ar: 'أَسْتَمِعُ وَأَقْرَأُ لِأُحَدِّدَ الْفِكْرَةَ الرَّئِيسَةَ فِي مَقَالٍ', en: 'Listen and read to identify the main idea of an article' },
   { ar: 'أُفَرِّقُ بَيْنَ الِاخْتِرَاعِ وَالِاكْتِشَافِ', en: 'Tell the difference between an invention and a discovery' },
   { ar: 'أَسْتَخْدِمُ الْمُعْجَمَ لِأَتَعَرَّفَ مُفْرَدَاتٍ مِنْ جِذْرٍ وَاحِدٍ', en: 'Use the dictionary to learn words from one root' }
  ],
  starter: { ar: 'اُذْكُرْ شَيْئًا اخْتَرَعَهُ الْإِنْسَانُ، وَشَيْئًا اكْتَشَفَهُ. مَا الْفَرْقُ؟', en: 'Name something people invented and something they discovered. What is the difference?' },
  words: [
   { ar: 'اِخْتِرَاع', en: 'Invention', emoji: '💡' }, { ar: 'اِكْتِشَاف', en: 'Discovery', emoji: '🔭' }, { ar: 'مُخْتَرِع', en: 'Inventor', emoji: '🧑‍🔬' },
   { ar: 'تَجْرِيب', en: 'Experimenting', emoji: '🧪' }, { ar: 'صُدْفَة', en: 'Chance', emoji: '🎲' }, { ar: 'مَعْمَل', en: 'Laboratory', emoji: '🥼' },
   { ar: 'اِبْتِكَار', en: 'Innovation', emoji: '✨' }, { ar: 'هَنْدَسَة', en: 'Engineering', emoji: '📐' }, { ar: 'بَرَاءَةُ اخْتِرَاع', en: 'Patent', emoji: '📜' }
  ],
  reading: { title: { ar: 'مَعْرِضُ جِنِيف الدُّوَلِيُّ لِلِاخْتِرَاعَات', en: 'The Geneva International Exhibition of Inventions' }, kind: 'text', lines: [
   { ar: 'سَيُقَامُ مَعْرِضُ جِنِيف الدُّوَلِيُّ لِلِاخْتِرَاعَاتِ هَذَا الْعَامَ مِنْ ٢٥ إِلَى ٢٩ مَارِس.', en: 'The Geneva International Exhibition of Inventions will be held this year from 25 to 29 March.' },
   { ar: 'وَهُوَ مَعْرِضٌ سَنَوِيٌّ مِنْ أَكْبَرِ الْمَعَارِضِ فِي مَدِينَةِ جِنِيف فِي سُوِيسْرَا.', en: 'It is an annual exhibition, one of the biggest, in the city of Geneva in Switzerland.' },
   { ar: 'يُقَدِّمُ الْمُخْتَرِعُونَ فِيهِ اخْتِرَاعَاتِهِمْ فِي مَجَالَاتٍ مُتَعَدِّدَةٍ.', en: 'Inventors present their inventions there in many fields.' },
   { ar: 'كَانَ جَدُّ مُؤَسِّسِ الْمَعْرِضِ مُخْتَرِعًا، وَقَدِ اخْتَرَعَ عَامَ ١٩٤٠ الْعَدَّادَ الْكَهْرَبَائِيَّ مُسْبَقَ الدَّفْعِ.', en: 'The exhibition founder’s grandfather was an inventor; in 1940 he invented the prepaid electricity meter.' },
   { ar: 'دَرَسَ الْمُؤَسِّسُ الْهَنْدَسَةَ وَعَمِلَ فِي مَجَالِ الصِّنَاعَةِ.', en: 'The founder studied engineering and worked in industry.' },
   { ar: 'وَفِي سِنِّ الثَّامِنَةِ وَالْعِشْرِينَ قَرَّرَ أَنْ يُصْبِحَ مُسْتَقِلًّا فِي عَمَلِهِ.', en: 'At the age of 28 he decided to become independent in his work.' },
   { ar: 'ثُمَّ أَسَّسَ شَرِكَةً خَاصَّةً سَنَةَ ١٩٦٨ لِتَمْثِيلِ الْمُخْتَرِعِينَ فِي مَعَارِضِ بْرُوكْسِل وَنُورِنْبِرْغ.', en: 'Then in 1968 he founded his own company to represent inventors at exhibitions in Brussels and Nuremberg.' },
   { ar: 'وَفِي عَامِ ١٩٧٢ أَقَامَ مَعْرِضَهُ الْخَاصَّ فِي جِنِيف، وَهُوَ يَسْتَقْبِلُ أَكْثَرَ مِنْ ٣٠٬٠٠٠ زَائِرٍ سَنَوِيًّا.', en: 'In 1972 he held his own exhibition in Geneva, which welcomes more than 30,000 visitors a year.' }
  ] },
  questions: [
   q('مَا مَوْضُوعُ الْمَقَالِ؟', 'What is the topic of the article?', ['مَعْرِضُ جِنِيف الدُّوَلِيُّ لِلِاخْتِرَاعَاتِ', 'مَعْرِضُ السَّيَّارَاتِ', 'مَهْرَجَانُ الْأَفْلَامِ'], 0, 'The whole article is about the Geneva exhibition of inventions.'),
   q('فِي أَيِّ مَدِينَةٍ يُقَامُ الْمَعْرِضُ؟', 'In which city is the exhibition held?', ['بْرُوكْسِل', 'جِنِيف', 'لَنْدَن'], 1, 'The text says: فِي مَدِينَةِ جِنِيف فِي سُوِيسْرَا.'),
   q('مَاذَا اخْتَرَعَ جَدُّ الْمُؤَسِّسِ عَامَ ١٩٤٠؟', 'What did the founder’s grandfather invent in 1940?', ['الْعَدَّادَ الْكَهْرَبَائِيَّ مُسْبَقَ الدَّفْعِ', 'الْهَاتِفَ', 'الْمِصْبَاحَ'], 0, 'He invented the prepaid electricity meter.'),
   q('فِي أَيِّ سَنَةٍ أَسَّسَ الْمُؤَسِّسُ شَرِكَتَهُ الْخَاصَّةَ؟', 'In which year did the founder set up his own company?', ['١٩٤٠', '١٩٦٨', '١٩٧٢'], 1, '١٩٦٨ is when the company was founded; ١٩٧٢ is the Geneva exhibition.'),
   q('كَمْ زَائِرًا يَسْتَقْبِلُ الْمَعْرِضُ سَنَوِيًّا؟', 'How many visitors does the exhibition receive each year?', ['أَكْثَرَ مِنْ ٣٠٬٠٠٠', 'نَحْوَ ٣٠٠', 'أَقَلَّ مِنْ ١٠٠٠'], 0, 'The text says more than 30,000 visitors annually.'),
   tf('يُقَامُ الْمَعْرِضُ مَرَّةً كُلَّ عَشْرِ سَنَوَاتٍ.', 'The exhibition is held once every ten years.', false, 'It is a yearly (سَنَوِيّ) exhibition.'),
   q('أَيُّهُمَا اخْتِرَاعٌ؟', 'Which one is an invention?', ['الْقَمَرُ', 'الْحَاسُوبُ', 'الْبَحْرُ'], 1, 'A computer is made by people; the moon and the sea already exist.'),
   q('الِاكْتِشَافُ هُوَ ...', 'A discovery is ...', ['إِيجَادُ شَيْءٍ مَوْجُودٍ مِنْ قَبْلُ', 'صُنْعُ شَيْءٍ جَدِيدٍ لَمْ يَكُنْ مَوْجُودًا'], 0, 'A discovery finds something that already existed; an invention creates something new.')
  ],
  pairs: { title: 'Match the word', items: [['Invention', 'اِخْتِرَاع'], ['Discovery', 'اِكْتِشَاف'], ['Inventor', 'مُخْتَرِع'], ['Laboratory', 'مَعْمَل'], ['Chance', 'صُدْفَة'], ['Patent', 'بَرَاءَةُ اخْتِرَاع']], direction: 'en-ar' },
  discuss: [
   { ar: 'هَلِ الْهَاتِفُ اخْتِرَاعٌ أَمِ اكْتِشَافٌ؟ وَلِمَاذَا؟', en: 'Is the telephone an invention or a discovery? Why?' },
   { ar: 'مَا الِاخْتِرَاعُ الَّذِي تُحِبُّ أَنْ تُقَدِّمَهُ فِي مَعْرِضٍ؟', en: 'Which invention would you like to present at an exhibition?' },
   { ar: 'لِمَاذَا يَحْتَاجُ الْمُخْتَرِعُ إِلَى بَرَاءَةِ اخْتِرَاعٍ؟', en: 'Why does an inventor need a patent?' }
  ],
  identity: { ar: 'تُشَجِّعُ دَوْلَةُ الْإِمَارَاتِ الِابْتِكَارَ وَتَدْعَمُ الْمُخْتَرِعِينَ الشَّبَابَ.', en: 'The UAE encourages innovation and supports young inventors.' },
  exit: { ar: 'اُكْتُبْ جُمْلَةً تَشْرَحُ فِيهَا الْفَرْقَ بَيْنَ الِاخْتِرَاعِ وَالِاكْتِشَافِ.', en: 'Write a sentence explaining the difference between an invention and a discovery.' }
 },

 {
  id: 'tb-g7-old-and-new', grade: 7, ...UNIT4, emoji: '⏳', minutes: 35, review: true,
  title: 'Then and Now', titleAr: 'قَدِيمًا وَحَدِيثًا',
  objectives: [
   { ar: 'أَسْتَمِعُ وَأَقْرَأُ نَصًّا عَنْ تَطَوُّرِ الِاخْتِرَاعَاتِ عَبْرَ الزَّمَنِ', en: 'Listen to and read a text on how inventions developed over time' },
   { ar: 'أَقْرَأُ خَطًّا زَمَنِيًّا وَأُرَتِّبُ الْأَحْدَاثَ', en: 'Read a timeline and put events in order' },
   { ar: 'أُقَارِنُ بَيْنَ اخْتِرَاعٍ قَدِيمٍ وَآخَرَ حَدِيثٍ', en: 'Compare an old invention with a modern one' }
  ],
  starter: { ar: 'كَيْفَ كَانَتِ الْحَيَاةُ بِلَا كَهْرَبَاءَ وَلَا حَاسُوبٍ؟', en: 'What was life like without electricity or computers?' },
  words: [
   { ar: 'الْحَاسُوب', en: 'Computer', emoji: '💻' }, { ar: 'اِسْتِخْدَام', en: 'Use', emoji: '🛠️' }, { ar: 'التِّقْنِيَّة', en: 'Technology', emoji: '⚙️' },
   { ar: 'السَّيَّارَةُ الْهَجِينَة', en: 'Hybrid car', emoji: '🚗' }, { ar: 'أَعْوَادُ الثِّقَاب', en: 'Matches', emoji: '🔥' }, { ar: 'الرَّقْمِيَّة', en: 'Digital', emoji: '🔢' },
   { ar: 'وَقْتٌ قِيَاسِيّ', en: 'Record time', emoji: '⏱️' }
  ],
  reading: { title: { ar: 'مِنَ النَّارِ إِلَى الْحَاسُوبِ', en: 'From fire to the computer' }, kind: 'text', lines: [
   { ar: 'اِكْتَشَفَ الْإِنْسَانُ إِشْعَالَ النَّارِ مُنْذُ آلَافِ السِّنِينَ.', en: 'Humans discovered how to light a fire thousands of years ago.' },
   { ar: 'وَلَمْ يَحْصُلْ عَلَى مَصْدَرٍ سَهْلٍ وَآمِنٍ لِلنَّارِ إِلَّا فِي الْقَرْنِ التَّاسِعَ عَشَرَ مَعَ اخْتِرَاعِ أَعْوَادِ الثِّقَابِ.', en: 'He got an easy, safe source of fire only in the nineteenth century, with the invention of matches.' },
   { ar: 'وَظَهَرَتْ أَوَّلُ كِتَابَةٍ فِي بِلَادِ سُومَر حَوَالَيْ سَنَةِ ٣٠٠٠ قَبْلَ الْمِيلَادِ.', en: 'The first writing appeared in Sumer around 3000 BC.' },
   { ar: 'وَفِي سَنَةِ ١٤٥٥م تَمَّ اخْتِرَاعُ آلَةِ الطِّبَاعَةِ فَأَسْرَعَ إِنْتَاجُ الْكُتُبِ.', en: 'In 1455 the printing press was invented, which sped up book production.' },
   { ar: 'وَفِي سَنَةِ ١٧٦٩م حَسَّنَ جِيمْس وَاتْ الْمُحَرِّكَ الْبُخَارِيَّ، وَسَاهَمَ ذَلِكَ فِي الثَّوْرَةِ الصِّنَاعِيَّةِ.', en: 'In 1769 James Watt improved the steam engine, which contributed to the Industrial Revolution.' },
   { ar: 'وَفِي سَنَةِ ١٨٣٢م رَسَمَ تْشَارْلْز بَابَاج تَصْمِيمًا لِآلَةٍ حَاسِبَةٍ، وَيُعَدُّ أَوَّلَ مَنْ فَكَّرَ فِي الْحَاسُوبِ.', en: 'In 1832 Charles Babbage drew a design for a calculating machine, and he is counted as the first to think of the computer.' },
   { ar: 'وَفِي سَنَةِ ١٩٧٧م صُنِعَ أَوَّلُ حَاسُوبٍ شَخْصِيٍّ.', en: 'In 1977 the first personal computer was made.' }
  ] },
  questions: [
   q('مَا أَوَّلُ شَيْءٍ اكْتَشَفَهُ الْإِنْسَانُ فِي النَّصِّ؟', 'What is the first thing humans discovered in the text?', ['إِشْعَالُ النَّارِ', 'الْحَاسُوبُ', 'الْآلَةُ الْحَاسِبَةُ'], 0, 'The text begins with lighting a fire, thousands of years ago.'),
   q('مَتَى اخْتُرِعَتْ أَعْوَادُ الثِّقَابِ؟', 'When were matches invented?', ['فِي الْقَرْنِ التَّاسِعَ عَشَرَ', 'فِي سَنَةِ ١٤٥٥م', 'فِي سَنَةِ ١٩٧٧م'], 0, 'Matches gave a safe source of fire in the nineteenth century.'),
   q('أَيْنَ ظَهَرَتْ أَوَّلُ كِتَابَةٍ؟', 'Where did the first writing appear?', ['فِي بِلَادِ سُومَر', 'فِي سُوِيسْرَا', 'فِي الْيَابَان'], 0, 'The first writing appeared in Sumer.'),
   q('مَاذَا حَدَثَ سَنَةَ ١٤٥٥م؟', 'What happened in 1455?', ['اخْتِرَاعُ آلَةِ الطِّبَاعَةِ', 'صُنْعُ أَوَّلِ حَاسُوبٍ شَخْصِيٍّ', 'اخْتِرَاعُ الْحَاسِبَةِ'], 0, 'The printing press was invented in 1455.'),
   q('مَنْ حَسَّنَ الْمُحَرِّكَ الْبُخَارِيَّ؟', 'Who improved the steam engine?', ['جِيمْس وَاتْ', 'تْشَارْلْز بَابَاج', 'جُورْج'], 0, 'James Watt improved it in 1769.'),
   q('رَتِّبِ الْأَحْدَاثَ: أَيُّهَا الْأَقْدَمُ؟', 'Which of these is the oldest?', ['الْحَاسُوبُ الشَّخْصِيُّ', 'آلَةُ الطِّبَاعَةِ', 'أَوَّلُ كِتَابَةٍ فِي سُومَر'], 2, 'Writing (about 3000 BC) is far older than printing (1455) or the PC (1977).'),
   tf('صُنِعَ أَوَّلُ حَاسُوبٍ شَخْصِيٍّ سَنَةَ ١٩٧٧م.', 'The first personal computer was made in 1977.', true, 'The text gives 1977 for the first personal computer.'),
   tf('فَكَّرَ جِيمْس وَاتْ فِي الْحَاسُوبِ قَبْلَ كُلِّ النَّاسِ.', 'James Watt was the first person to think of the computer.', false, 'It was Charles Babbage (1832) who first thought of the computer.')
  ],
  pairs: { title: 'Match the word', items: [['Computer', 'الْحَاسُوب'], ['Technology', 'التِّقْنِيَّة'], ['Matches', 'أَعْوَادُ الثِّقَاب'], ['Digital', 'الرَّقْمِيَّة'], ['Use', 'اِسْتِخْدَام'], ['Hybrid car', 'السَّيَّارَةُ الْهَجِينَة']], direction: 'en-ar' },
  discuss: [
   { ar: 'أَيُّ اخْتِرَاعٍ مِنَ النَّصِّ هُوَ الْأَهَمُّ فِي رَأْيِكَ؟ وَلِمَاذَا؟', en: 'Which invention in the text is the most important in your opinion? Why?' },
   { ar: 'كَيْفَ تَغَيَّرَتِ الْكِتَابَةُ مِنَ الْقَدِيمِ إِلَى الْيَوْمِ؟', en: 'How has writing changed from the past to today?' },
   { ar: 'مَاذَا لَوْ لَمْ يُخْتَرَعِ الْحَاسُوبُ؟', en: 'What if the computer had never been invented?' }
  ],
  identity: { ar: 'اِهْتَمَّتِ الْإِمَارَاتُ بِالتِّقْنِيَّةِ الْحَدِيثَةِ وَالْحُكُومَةِ الرَّقْمِيَّةِ لِتَخْدِمَ النَّاسَ.', en: 'The UAE has embraced modern technology and digital government to serve people.' },
  exit: { ar: 'اُكْتُبْ اخْتِرَاعًا قَدِيمًا وَاخْتِرَاعًا حَدِيثًا تَعَلَّمْتَهُمَا الْيَوْمَ.', en: 'Write one old invention and one modern invention you learned today.' }
 },

 {
  id: 'tb-g7-cappuccino-coast', grade: 7, ...UNIT5, emoji: '🌊', minutes: 35, review: true,
  title: 'The Cappuccino Phenomenon', titleAr: 'ظَاهِرَةُ الْكَابْتْشِينُو',
  objectives: [
   { ar: 'أَنْتَبِهُ عِنْدَ الِاسْتِمَاعِ لِنَصٍّ عَنْ ظَاهِرَةٍ طَبِيعِيَّةٍ', en: 'Listen carefully to a text about a natural phenomenon' },
   { ar: 'أَقْرَأُ خُطُوَاتِ تَجْرِبَةٍ وَأُفَسِّرُ نَتِيجَتَهَا', en: 'Read the steps of an experiment and explain its result' },
   { ar: 'أَتَعَرَّفُ الْمَفْعُولَ الْمُطْلَقَ وَأَسْتَخْدِمُهُ', en: 'Recognise and use the absolute object (al-maf‘ūl al-muṭlaq)' }
  ],
  starter: { ar: 'هَلْ رَأَيْتَ رَغْوَةً عَلَى شَاطِئِ الْبَحْرِ؟ مَا الَّذِي يُسَبِّبُهَا فِي رَأْيِكَ؟', en: 'Have you seen foam on the beach? What do you think causes it?' },
  words: [
   { ar: 'ظَاهِرَة', en: 'Phenomenon', emoji: '🌍' }, { ar: 'الزَّبَد', en: 'Foam / froth', emoji: '🫧' }, { ar: 'الرَّغْوَة', en: 'Bubbles / foam', emoji: '☕' },
   { ar: 'مِجْهَر', en: 'Microscope', emoji: '🔬' }, { ar: 'عَمِيق', en: 'Deep', emoji: '🌊' }, { ar: 'نَفْع', en: 'Benefit', emoji: '👍' },
   { ar: 'ضَرَر', en: 'Harm', emoji: '⚠️' }, { ar: 'شَغُوف', en: 'Keen / passionate', emoji: '🤩' }
  ],
  reading: { title: { ar: 'مَاذَا يَحْدُثُ عَلَى سَطْحِ الْبَحْرِ؟', en: 'What happens on the sea surface?' }, kind: 'text', lines: [
   { ar: 'الظَّاهِرَةُ الَّتِي نَتَحَدَّثُ عَنْهَا اسْمُهَا «ظَاهِرَةُ الْكَابْتْشِينُو».', en: 'The phenomenon we are talking about is called “the cappuccino phenomenon”.' },
   { ar: 'هِيَ رَغْوَةٌ خَفِيفَةٌ تَتَكَوَّنُ عَلَى سَطْحِ الْبَحْرِ.', en: 'It is a light foam that forms on the surface of the sea.' },
   { ar: 'تَتَكَوَّنُ تَيَّارَاتٌ قَوِيَّةٌ عِنْدَمَا تَلْتَقِي أَمْوَاجٌ شَدِيدَةٌ بَعْضُهَا بِبَعْضٍ.', en: 'Strong currents form when powerful waves meet each other.' },
   { ar: 'وَتَحْتَوِي الْمِيَاهُ عَلَى مَوَادَّ عُضْوِيَّةٍ مِثْلِ الْبُرُوتِينَاتِ وَالدُّهُونِ الْحَيَوَانِيَّةِ وَالنَّبَاتِيَّةِ.', en: 'The water contains organic materials such as proteins and animal and plant fats.' },
   { ar: 'وَتَرْتَفِعُ الرَّغْوَةُ إِلَى أَعْلَى بِسَبَبِ خِفَّةِ وَزْنِهَا.', en: 'The foam rises to the top because it is light.' },
   { ar: 'جَرِّبْ بِنَفْسِكَ: خُذْ قَلِيلًا مِنْ مَاءِ الْبَحْرِ فِي زُجَاجَةٍ، وَأَغْلِقْهَا، ثُمَّ هُزَّهَا بِقُوَّةٍ.', en: 'Try it yourself: take a little sea water in a bottle, close it, then shake it hard.' },
   { ar: 'وَسَتَتَكَوَّنُ مَجْمُوعَةٌ مِنَ الرَّغْوَةِ فِي أَعْلَى الزُّجَاجَةِ.', en: 'A layer of foam will form at the top of the bottle.' }
  ] },
  questions: [
   q('مَا اسْمُ الظَّاهِرَةِ فِي النَّصِّ؟', 'What is the name of the phenomenon in the text?', ['ظَاهِرَةُ الْكَابْتْشِينُو', 'ظَاهِرَةُ الْمَدِّ وَالْجَزْرِ', 'ظَاهِرَةُ قَوْسِ قُزَحٍ'], 0, 'The text names it ظَاهِرَةُ الْكَابْتْشِينُو.'),
   q('أَيْنَ تَتَكَوَّنُ الرَّغْوَةُ؟', 'Where does the foam form?', ['عَلَى سَطْحِ الْبَحْرِ', 'فِي أَعْمَاقِ الْأَرْضِ', 'فِي السَّمَاءِ'], 0, 'It forms on the surface (سَطْح) of the sea.'),
   q('مَاذَا يَحْدُثُ عِنْدَمَا تَلْتَقِي الْأَمْوَاجُ الشَّدِيدَةُ؟', 'What happens when strong waves meet?', ['تَتَكَوَّنُ تَيَّارَاتٌ قَوِيَّةٌ', 'يَتَجَمَّدُ الْمَاءُ', 'يَخْتَفِي الْبَحْرُ'], 0, 'Meeting waves form strong currents.'),
   q('لِمَاذَا تَرْتَفِعُ الرَّغْوَةُ إِلَى أَعْلَى؟', 'Why does the foam rise to the top?', ['لِأَنَّهَا ثَقِيلَةٌ', 'بِسَبَبِ خِفَّةِ وَزْنِهَا'], 1, 'The text says it rises because of its light weight.'),
   q('مَاذَا نَفْعَلُ فِي التَّجْرِبَةِ بَعْدَ إِغْلَاقِ الزُّجَاجَةِ؟', 'What do we do in the experiment after closing the bottle?', ['نَهُزُّهَا بِقُوَّةٍ', 'نُسَخِّنُهَا', 'نَرْمِيهَا'], 0, 'We shake it hard, then foam forms at the top.'),
   q('عَكْسُ كَلِمَةِ «نَفْع» هُوَ ...', 'The opposite of «نَفْع» (benefit) is ...', ['ضَرَر', 'عَمِيق', 'شَغُوف'], 0, 'نَفْع is benefit and ضَرَر is harm, as in the lesson’s dictionary.'),
   q('فِي جُمْلَةِ «رَكَضَ جَادٌّ رَكْضًا سَرِيعًا» الْمَفْعُولُ الْمُطْلَقُ هُوَ ...', 'In “Jād ran a fast run”, the absolute object is ...', ['جَادٌّ', 'رَكْضًا', 'سَرِيعًا'], 1, 'The absolute object is the verbal noun of the same verb, in the accusative: رَكْضًا.')
  ],
  pairs: { title: 'Match the word', items: [['Phenomenon', 'ظَاهِرَة'], ['Foam / froth', 'الزَّبَد'], ['Microscope', 'مِجْهَر'], ['Deep', 'عَمِيق'], ['Benefit', 'نَفْع'], ['Harm', 'ضَرَر']], direction: 'en-ar' },
  discuss: [
   { ar: 'هَلْ يُمْكِنُ أَنْ نُجَرِّبَ هَذِهِ الظَّاهِرَةَ فِي الْبَيْتِ؟ كَيْفَ؟', en: 'Can we try this phenomenon at home? How?' },
   { ar: 'لِمَاذَا نُسَمِّي هَذِهِ الظَّاهِرَةَ «الْكَابْتْشِينُو»؟', en: 'Why do we call this phenomenon “cappuccino”?' },
   { ar: 'اِذْكُرْ ظَاهِرَةً طَبِيعِيَّةً أُخْرَى تُعْجِبُكَ.', en: 'Name another natural phenomenon you find interesting.' }
  ],
  identity: { ar: 'سَوَاحِلُ الْإِمَارَاتِ جُزْءٌ مِنْ بِيئَتِنَا، وَنَحْنُ نَحْمِي الْبَحْرَ وَنُحَافِظُ عَلَيْهِ.', en: 'The UAE’s coasts are part of our environment, and we protect and look after the sea.' },
  exit: { ar: 'اُكْتُبْ جُمْلَةً فِيهَا مَفْعُولٌ مُطْلَقٌ.', en: 'Write a sentence that has an absolute object.' }
 },

 {
  id: 'tb-g7-the-moon', grade: 7, ...UNIT5, emoji: '🌕', minutes: 35, review: true,
  title: 'The Moon', titleAr: 'الْقَمَر',
  objectives: [
   { ar: 'أَسْتَمِعُ وَأَقْرَأُ قِصَّةً قَصِيرَةً وَأُحَدِّدُ عَنَاصِرَهَا', en: 'Listen to and read a short story and identify its elements' },
   { ar: 'أَتَعَرَّفُ التَّشْبِيهَ وَوَجْهَ الشَّبَهِ', en: 'Recognise a simile and its point of likeness' },
   { ar: 'أَتَعَلَّمُ كَلِمَاتٍ عَنِ الْقَمَرِ وَالظَّوَاهِرِ الْقَمَرِيَّةِ', en: 'Learn words about the moon and lunar phenomena' }
  ],
  starter: { ar: 'هَلْ يَبْدُو الْقَمَرُ كُلَّ لَيْلَةٍ بِالشَّكْلِ نَفْسِهِ؟ صِفْ مَا تَرَاهُ.', en: 'Does the moon look the same every night? Describe what you see.' },
  words: [
   { ar: 'الْقَمَر', en: 'The moon', emoji: '🌙' }, { ar: 'الْبَدْر', en: 'Full moon', emoji: '🌕' }, { ar: 'الْخُسُوف', en: 'Lunar eclipse', emoji: '🌘' },
   { ar: 'مُدْهِشَة', en: 'Amazing', emoji: '😲' }, { ar: 'عَابِسَة', en: 'Frowning', emoji: '😠' }, { ar: 'الصَّفْحَة', en: 'Page / surface', emoji: '📄' },
   { ar: 'عَصِيبَة', en: 'Hard / difficult', emoji: '😰' }
  ],
  reading: { title: { ar: 'وُجُوهٌ قَمَرِيَّة', en: 'Moon faces' }, kind: 'text', lines: [
   { ar: 'سَلْمَى طَالِبَةٌ فِي الصَّفِّ السَّابِعِ، حَيْثُمَا حَضَرَتْ حَضَرَتْ مَعَهَا الْبَهْجَةُ وَالْمَرَحُ.', en: 'Salma is a seventh-grade student; wherever she went, joy and fun went with her.' },
   { ar: 'فِي يَوْمٍ مِنَ الْأَيَّامِ عَادَتْ سَلْمَى مِنَ الْمَدْرَسَةِ عَابِسَةً.', en: 'One day Salma came back from school frowning.' },
   { ar: 'دَخَلَتْ غُرْفَتَهَا دُونَ أَنْ تُلْقِيَ التَّحِيَّةَ عَلَى أَحَدٍ.', en: 'She went into her room without greeting anyone.' },
   { ar: 'جَلَسَتْ سَلْمَى فِي الْغُرْفَةِ تُحَدِّثُ نَفْسَهَا:', en: 'Salma sat in her room talking to herself:' },
   { ar: 'كَمْ لَكِ مِنْ وَجْهٍ يَا قَمَر! كَانَ وَجْهُكِ فِي هَذِهِ اللَّيْلَةِ أَبْيَضَ كَالْبَدْرِ.', en: 'How many faces you have, moon! Tonight your face was white like the full moon.' },
   { ar: 'لَكِنَّ وُجُوهَكِ الْمُتَعَدِّدَةَ أَصْبَحَتْ تُخِيفُنِي أَكْثَرَ مِمَّا تُدْهِشُنِي.', en: 'But your many faces have started to frighten me more than they amaze me.' },
   { ar: 'أَنْتِ تُشْبِهِينَ الْقَمَرَ الْحَقِيقِيَّ فِي صَفْحَةِ السَّمَاءِ؛ يَتَغَيَّرُ وَجْهُهُ كُلَّ يَوْمٍ.', en: 'You are like the real moon on the page of the sky; its face changes every day.' },
   { ar: 'وَبَيْنَمَا سَلْمَى غَارِقَةٌ فِي حِوَارِهَا الدَّاخِلِيِّ، سَمِعَتْ طَرْقًا عَلَى الْبَابِ وَصَوْتَ وَالِدَتِهَا تَقُولُ: افْتَحِي!', en: 'While Salma was lost in her inner dialogue, she heard a knock and her mother’s voice saying: Open up!' },
   { ar: 'يَا سَلْمَى، إِنَّهَا صَدِيقَتُكِ قَمَر.', en: 'Salma, it is your friend Qamar (“Moon”).' }
  ] },
  questions: [
   q('كَيْفَ عَادَتْ سَلْمَى مِنَ الْمَدْرَسَةِ؟', 'How did Salma come back from school?', ['عَابِسَةً', 'ضَاحِكَةً', 'نَائِمَةً'], 0, 'The text says she returned عَابِسَةً (frowning).'),
   q('بِمَاذَا شَبَّهَتْ سَلْمَى صَدِيقَتَهَا؟', 'What did Salma compare her friend to?', ['بِالشَّمْسِ', 'بِالْقَمَرِ', 'بِالْبَحْرِ'], 1, 'She addresses her friend as the moon: كَمْ لَكِ مِنْ وَجْهٍ يَا قَمَر.'),
   q('فِي «أَبْيَضَ كَالْبَدْرِ» أَدَاةُ التَّشْبِيهِ هِيَ ...', 'In «أَبْيَضَ كَالْبَدْرِ» the simile word is ...', ['أَبْيَضَ', 'الْكَافُ', 'الْبَدْرِ'], 1, 'The كَاف in كَالْبَدْرِ means “like”.'),
   q('فِي «وَجْهُكِ أَبْيَضُ كَالْبَدْرِ» وَجْهُ الشَّبَهِ هُوَ ...', 'In “your face is white like the full moon”, the point of likeness is ...', ['الْبَيَاضُ', 'الْحَجْمُ', 'الصَّوْتُ'], 0, 'Both the face and the full moon are white.'),
   q('مَنْ كَانَ عِنْدَ الْبَابِ فِي نِهَايَةِ الْقِصَّةِ؟', 'Who was at the door at the end of the story?', ['صَدِيقَتُهَا قَمَر', 'الْمُعَلِّمَةُ', 'أَخُوهَا'], 0, 'The mother says: إِنَّهَا صَدِيقَتُكِ قَمَر.'),
   tf('كَانَتْ سَلْمَى تَتَحَدَّثُ مَعَ الْقَمَرِ فِي السَّمَاءِ.', 'Salma was speaking with the moon in the sky.', false, 'She was talking to herself about her friend, using the moon as a comparison.'),
   q('خُسُوفُ الْقَمَرِ يَحْدُثُ لِـ ...', 'The “khusūf” is an eclipse of ...', ['الْقَمَرِ', 'الشَّمْسِ'], 0, 'خُسُوف is the lunar eclipse; كُسُوف is the solar eclipse.')
  ],
  pairs: { title: 'Match the word', items: [['The moon', 'الْقَمَر'], ['Full moon', 'الْبَدْر'], ['Lunar eclipse', 'الْخُسُوف'], ['Amazing', 'مُدْهِشَة'], ['Frowning', 'عَابِسَة'], ['Hard / difficult', 'عَصِيبَة']], direction: 'en-ar' },
  discuss: [
   { ar: 'لِمَاذَا شَبَّهَتْ سَلْمَى صَدِيقَتَهَا بِالْقَمَرِ؟', en: 'Why did Salma compare her friend to the moon?' },
   { ar: 'هَلْ تَعْرِفُ أَحَدًا يَتَغَيَّرُ مِزَاجُهُ كَثِيرًا؟ كَيْفَ تُعَامِلُهُ؟', en: 'Do you know someone whose mood changes a lot? How do you treat them?' },
   { ar: 'اُكْتُبْ تَشْبِيهًا جَدِيدًا عَنِ الْقَمَرِ.', en: 'Write a new simile about the moon.' }
  ],
  identity: { ar: 'يُحَدِّدُ الْقَمَرُ بَدَايَةَ الشُّهُورِ الْهِجْرِيَّةِ، وَلِذَلِكَ يَرْقُبُ النَّاسُ الْهِلَالَ فِي رَمَضَانَ وَالْعِيدِ.', en: 'The moon marks the start of the Hijri months, so people watch for the crescent at Ramadan and Eid.' },
  exit: { ar: 'اُكْتُبْ كَلِمَتَيْنِ جَدِيدَتَيْنِ عَنِ الْقَمَرِ.', en: 'Write two new words about the moon.' }
 },

 {
  id: 'tb-g7-the-sun', grade: 7, ...UNIT5, emoji: '☀️', minutes: 35, review: true,
  title: 'The Sun', titleAr: 'الشَّمْس',
  objectives: [
   { ar: 'أَسْتَمِعُ لِنَصٍّ عَنِ الشَّمْسِ وَأَتَنَبَّأُ بِمَوْضُوعِهِ', en: 'Listen to a text about the sun and predict its topic' },
   { ar: 'أُمَيِّزُ بَيْنَ الْكُسُوفِ وَالْخُسُوفِ', en: 'Tell solar and lunar eclipses apart' },
   { ar: 'أَسْتَخْدِمُ مُفْرَدَاتٍ مِثْلَ الشُّرُوقِ وَالْغُرُوبِ وَالشَّفَقِ', en: 'Use words like sunrise, sunset and twilight glow' }
  ],
  starter: { ar: 'مَاذَا تَرَى فِي السَّمَاءِ عِنْدَ الشُّرُوقِ وَعِنْدَ الْغُرُوبِ؟', en: 'What do you see in the sky at sunrise and at sunset?' },
  words: [
   { ar: 'الْكُسُوف', en: 'Solar eclipse', emoji: '🌑' }, { ar: 'الشُّرُوق', en: 'Sunrise', emoji: '🌅' }, { ar: 'الْغُرُوب', en: 'Sunset', emoji: '🌇' },
   { ar: 'تَوْأَم', en: 'Twin', emoji: '👯' }, { ar: 'الشَّفَق', en: 'Twilight glow', emoji: '🌆' }, { ar: 'الْخَلَّاب', en: 'Captivating', emoji: '😍' },
   { ar: 'الْأَزَل', en: 'Eternity (since forever)', emoji: '♾️' }, { ar: 'الشَّوْق', en: 'Longing', emoji: '💛' }
  ],
  reading: { title: { ar: 'حِوَارُ الشُّرُوقِ وَالْغُرُوبِ', en: 'A dialogue between sunrise and sunset' }, kind: 'dialogue', lines: [
   { who: 'شَمْسُ الشُّرُوقِ', ar: 'مَرْحَبًا، أُعَرِّفُكِ بِنَفْسِي، أَنَا شَمْسُ الشُّرُوقِ.', en: 'Hello, let me introduce myself: I am the sunrise sun.' },
   { who: 'شَمْسُ الشُّرُوقِ', ar: 'أَنَا مَنْ تُشْرِقُ كُلَّ يَوْمٍ. أَلَا تَعْرِفِينَنِي؟', en: 'I am the one who rises every day. Don’t you know me?' },
   { who: 'شَمْسُ الشُّرُوقِ', ar: 'أَنَا تَوْأَمُكِ الَّذِي يُرَافِقُكِ مُنْذُ الْأَزَلِ.', en: 'I am your twin who has accompanied you since forever.' },
   { who: 'شَمْسُ الْغُرُوبِ', ar: 'أَنَا مَنْ يَرْسُمُ لَوْنَ الشَّفَقِ الْأَحْمَرِ الْخَلَّابِ الَّذِي يَسْحَرُ الْأَلْبَابَ.', en: 'I am the one who paints the captivating red twilight that enchants minds.' },
   { who: 'شَمْسُ الشُّرُوقِ', ar: 'أَنَا أُشْرِقُ فَيَنْتَشِرُ الدِّفْءُ، وَأُطِلُّ كُلَّ يَوْمٍ بِبَهَائِي الْجَذَّابِ.', en: 'I rise and warmth spreads, and I appear each day in my attractive splendour.' },
   { who: 'شَمْسُ الْغُرُوبِ', ar: 'أَنَا شَمْسٌ حَائِرَةٌ فِي مَنْظَرِ الْغُرُوبِ الْبَدِيعِ.', en: 'I am a sun that wonders at the lovely sight of sunset.' }
  ] },
  questions: [
   q('مَنِ الْمُتَحَدِّثُ الْأَوَّلُ فِي الْحِوَارِ؟', 'Who is the first speaker in the dialogue?', ['شَمْسُ الشُّرُوقِ', 'شَمْسُ الْغُرُوبِ', 'الْقَمَرُ'], 0, 'The dialogue begins with the sunrise sun introducing herself.'),
   q('بِمَاذَا وَصَفَتْ شَمْسُ الشُّرُوقِ نَفْسَهَا؟', 'How did the sunrise sun describe herself?', ['تَوْأَمَ شَمْسِ الْغُرُوبِ', 'نَجْمَةً', 'سَحَابَةً'], 0, 'She says: أَنَا تَوْأَمُكِ.'),
   q('مَنْ تَرْسُمُ لَوْنَ الشَّفَقِ الْأَحْمَرِ؟', 'Who paints the red twilight glow?', ['شَمْسُ الْغُرُوبِ', 'شَمْسُ الشُّرُوقِ'], 0, 'The sunset sun says she paints the red Shafaq.'),
   q('الشُّرُوقُ يَحْدُثُ عِنْدَ ...', 'Sunrise happens at ...', ['بِدَايَةِ النَّهَارِ', 'نِهَايَةِ النَّهَارِ', 'مُنْتَصَفِ اللَّيْلِ'], 0, 'Sunrise (الشُّرُوق) is the start of the day; sunset is its end.'),
   q('كُسُوفُ الشَّمْسِ يَحْدُثُ عِنْدَمَا يَمُرُّ ... بَيْنَ الْأَرْضِ وَالشَّمْسِ.', 'A solar eclipse happens when ... passes between Earth and the sun.', ['الْقَمَرُ', 'نَجْمٌ', 'كَوْكَبُ الْمِرِّيخِ'], 0, 'When the moon blocks the sun’s light we call it كُسُوف.'),
   tf('الْخُسُوفُ هُوَ ظَاهِرَةٌ تَخُصُّ الْقَمَرَ.', 'Khusūf is a phenomenon of the moon.', true, 'خُسُوفُ الْقَمَرِ is a lunar eclipse; the sun’s is كُسُوف.'),
   tf('شَمْسُ الْغُرُوبِ تَظْهَرُ فِي الشَّرْقِ صَبَاحًا.', 'The sunset sun appears in the east in the morning.', false, 'It is the sunrise sun that appears in the east.')
  ],
  pairs: { title: 'Match the word', items: [['Sunrise', 'الشُّرُوق'], ['Sunset', 'الْغُرُوب'], ['Solar eclipse', 'الْكُسُوف'], ['Twin', 'تَوْأَم'], ['Twilight glow', 'الشَّفَق'], ['Longing', 'الشَّوْق']], direction: 'en-ar' },
  discuss: [
   { ar: 'أَيُّهُمَا تُفَضِّلُ: الشُّرُوقَ أَمِ الْغُرُوبَ؟ وَلِمَاذَا؟', en: 'Which do you prefer, sunrise or sunset? Why?' },
   { ar: 'مَا الْفَرْقُ بَيْنَ كُسُوفِ الشَّمْسِ وَخُسُوفِ الْقَمَرِ؟', en: 'What is the difference between a solar and a lunar eclipse?' },
   { ar: 'اُكْتُبْ جُمْلَتَيْنِ تَصِفُ فِيهِمَا مَنْظَرَ الْغُرُوبِ.', en: 'Write two sentences describing a sunset.' }
  ],
  identity: { ar: 'تَتَمَيَّزُ الْإِمَارَاتُ بِشُرُوقٍ وَغُرُوبٍ جَمِيلَيْنِ فَوْقَ الصَّحْرَاءِ وَالْبَحْرِ.', en: 'The UAE is known for beautiful sunrises and sunsets over the desert and the sea.' },
  exit: { ar: 'اُكْتُبْ كَلِمَتَيْنِ جَدِيدَتَيْنِ عَنِ الشَّمْسِ.', en: 'Write two new words about the sun.' }
 },

 {
  id: 'tb-g7-volcanoes', grade: 7, ...UNIT6, emoji: '🌋', minutes: 40, review: true,
  title: 'Earthquakes and Volcanoes', titleAr: 'الزَّلَازِلُ وَالْبَرَاكِين',
  objectives: [
   { ar: 'أَسْتَمِعُ وَأَقْرَأُ نَصًّا عَنِ الْبَرَاكِينِ وَأَسْتَخْرِجُ الْفِكْرَةَ الرَّئِيسَةَ', en: 'Listen to and read a text on volcanoes and pull out the main idea' },
   { ar: 'أُفَرِّقُ بَيْنَ الْكَوَارِثِ الطَّبِيعِيَّةِ وَالْبَشَرِيَّةِ', en: 'Separate natural disasters from man-made ones' },
   { ar: 'أَسْتَخْدِمُ الْمَفْعُولَ الْمُطْلَقَ فِي جُمَلِي', en: 'Use the absolute object in my sentences' }
  ],
  starter: { ar: 'هَلْ سَمِعْتَ عَنْ بُرْكَانٍ أَوْ زِلْزَالٍ؟ مَاذَا يَحْدُثُ؟', en: 'Have you heard of a volcano or an earthquake? What happens?' },
  words: [
   { ar: 'زِلْزَال', en: 'Earthquake', emoji: '🫨' }, { ar: 'بُرْكَان', en: 'Volcano', emoji: '🌋' }, { ar: 'دَمَار', en: 'Destruction', emoji: '💥' },
   { ar: 'خَسَائِر', en: 'Losses', emoji: '📉' }, { ar: 'اِنْفِجَار', en: 'Explosion / eruption', emoji: '💣' }, { ar: 'خَصْبَة', en: 'Fertile', emoji: '🌱' },
   { ar: 'مِقْيَاس', en: 'Scale / gauge', emoji: '📏' }, { ar: 'قُنْبُلَةٌ نَوَوِيَّة', en: 'Nuclear bomb', emoji: '☢️' }, { ar: 'السِّجْن', en: 'Prison', emoji: '⛓️' }
  ],
  reading: { title: { ar: 'خَطَرُ الْبَرَاكِين', en: 'The danger of volcanoes' }, kind: 'text', lines: [
   { ar: 'الْبَرَاكِينُ خَطَرٌ يَتَعَرَّضُ لَهُ مَلَايِينُ النَّاسِ حَوْلَ الْعَالَمِ.', en: 'Volcanoes are a danger to millions of people around the world.' },
   { ar: 'وَقَدْ شَهِدَ الْعَالَمُ عَلَى مَرِّ التَّارِيخِ بَرَاكِينَ مُدَمِّرَةً.', en: 'Throughout history the world has seen destructive volcanoes.' },
   { ar: 'فِي عَامِ ١٨٨٣ انْفَجَرَ بُرْكَانُ «كْرَاكَاتُو» فِي إِنْدُونِيسِيَا.', en: 'In 1883 the Krakatoa volcano erupted in Indonesia.' },
   { ar: 'وَقَدْ دَمَّرَ الِانْفِجَارُ جَزِيرَتَيْنِ، وَمَاتَ نَحْوُ ٣٦٠٠٠ شَخْصٍ.', en: 'The eruption destroyed two islands and about 36,000 people died.' },
   { ar: 'وَيُعْتَبَرُ التُّسُونَامِي مِنْ أَعْنَفِ آثَارِ الْبُرْكَانِ.', en: 'The tsunami is considered one of the most violent effects of the volcano.' },
   { ar: 'وَفِي عَامِ ١٩٠٢ لَمْ يَنْجُ مِنْ مَدِينَةِ «سَان بِيير» إِلَّا شَخْصٌ وَاحِدٌ كَانَ فِي سِجْنٍ جُدْرَانُهُ سَمِيكَةٌ.', en: 'In 1902 only one person survived in the city of Saint-Pierre: a man in a prison with thick walls.' },
   { ar: 'وَلِلْبُرْكَانِ فَوَائِدُ أَيْضًا؛ فَالرَّمَادُ الْبُرْكَانِيُّ يَجْعَلُ التُّرْبَةَ خَصْبَةً فَتَزِيدُ الْمَحَاصِيلُ الزِّرَاعِيَّةُ.', en: 'Volcanoes also have benefits: volcanic ash makes the soil fertile so farm crops increase.' }
  ] },
  questions: [
   q('أَيْنَ انْفَجَرَ بُرْكَانُ كْرَاكَاتُو؟', 'Where did the Krakatoa volcano erupt?', ['فِي إِنْدُونِيسِيَا', 'فِي إِيطَالِيَا', 'فِي الْيَابَانِ'], 0, 'The text places it in Indonesia, in 1883.'),
   q('كَمْ شَخْصًا مَاتَ فِي ثَوَرَانِ كْرَاكَاتُو؟', 'How many people died in the Krakatoa eruption?', ['نَحْوُ ٣٦٠٠٠', 'نَحْوُ ٣٦', 'نَحْوُ ٣٠٠'], 0, 'About 36,000 people.'),
   q('مَا أَعْنَفُ آثَارِ الْبُرْكَانِ فِي النَّصِّ؟', 'What is the most violent effect of the volcano in the text?', ['التُّسُونَامِي', 'الْمَطَرُ', 'الرِّيَاحُ'], 0, 'The tsunami is described as one of its most violent effects.'),
   q('كَيْفَ نَجَا الشَّخْصُ الْوَحِيدُ فِي مَدِينَةِ سَان بِيير؟', 'How did the only survivor in Saint-Pierre survive?', ['كَانَ فِي سِجْنٍ جُدْرَانُهُ سَمِيكَةٌ', 'سَبَحَ فِي الْبَحْرِ', 'هَرَبَ بِالطَّائِرَةِ'], 0, 'He was inside a prison with thick walls.'),
   q('مَا فَائِدَةُ الرَّمَادِ الْبُرْكَانِيِّ؟', 'What is the benefit of volcanic ash?', ['يَجْعَلُ التُّرْبَةَ خَصْبَةً', 'يُوقِفُ الْمَطَرَ', 'يُلَوِّثُ الْمَاءَ'], 0, 'It makes the soil fertile, so crops grow more.'),
   q('أَيُّهَا كَارِثَةٌ طَبِيعِيَّةٌ؟', 'Which is a natural disaster?', ['الزِّلْزَالُ', 'سُقُوطُ الطَّائِرَةِ', 'الْقُنْبُلَةُ النَّوَوِيَّةُ'], 0, 'An earthquake happens in nature; the other two are caused by people.'),
   tf('قُنْبُلَةٌ نَوَوِيَّةٌ كَارِثَةٌ بَشَرِيَّةٌ.', 'A nuclear bomb is a man-made disaster.', true, 'It is made and used by humans.'),
   tf('الْبُرْكَانُ لَيْسَ لَهُ أَيُّ فَائِدَةٍ.', 'A volcano has no benefit at all.', false, 'The text says its ash makes soil fertile.')
  ],
  pairs: { title: 'Match the word', items: [['Earthquake', 'زِلْزَال'], ['Volcano', 'بُرْكَان'], ['Destruction', 'دَمَار'], ['Losses', 'خَسَائِر'], ['Fertile', 'خَصْبَة'], ['Prison', 'السِّجْن']], direction: 'en-ar' },
  discuss: [
   { ar: 'لِمَاذَا يَعِيشُ بَعْضُ النَّاسِ قُرْبَ الْبَرَاكِينِ؟', en: 'Why do some people live near volcanoes?' },
   { ar: 'كَيْفَ نُسَاعِدُ ضَحَايَا الْكَوَارِثِ؟', en: 'How can we help the victims of disasters?' },
   { ar: 'اُكْتُبْ جُمْلَةً فِيهَا مَفْعُولٌ مُطْلَقٌ عَنِ الْبُرْكَانِ.', en: 'Write a sentence with an absolute object about a volcano.' }
  ],
  identity: { ar: 'تُسَارِعُ دَوْلَةُ الْإِمَارَاتِ إِلَى مُسَاعَدَةِ الدُّوَلِ الْمُتَضَرِّرَةِ مِنَ الْكَوَارِثِ.', en: 'The UAE is quick to help countries hit by disasters.' },
  exit: { ar: 'اُذْكُرْ كَارِثَةً طَبِيعِيَّةً وَكَارِثَةً بَشَرِيَّةً.', en: 'Name one natural disaster and one man-made disaster.' }
 },

 {
  id: 'tb-g7-hurricanes', grade: 7, ...UNIT6, emoji: '🌀', minutes: 40, review: true,
  title: 'Hurricanes', titleAr: 'أَعَاصِير',
  objectives: [
   { ar: 'أَسْتَمِعُ لِنَصٍّ عَنِ الْأَعَاصِيرِ وَأَتَعَرَّفُ الْمُتَحَدِّثِينَ', en: 'Listen to a text on hurricanes and identify the speakers' },
   { ar: 'أَقْرَأُ نَصِيحَةً لِلتَّحَضُّرِ لِلْكَوَارِثِ', en: 'Read advice on preparing for disasters' },
   { ar: 'أَسْتَخْدِمُ اسْمَ الْمَفْعُولِ مِنَ الْأَفْعَالِ', en: 'Form the passive participle (ism al-maf‘ūl) from verbs' }
  ],
  starter: { ar: 'مَاذَا تَضَعُ فِي حَقِيبَةٍ إِذَا كَانَ عَلَيْكَ مُغَادَرَةُ الْبَيْتِ بِسُرْعَةٍ؟', en: 'What would you put in a bag if you had to leave home quickly?' },
  words: [
   { ar: 'إِعْصَار', en: 'Hurricane', emoji: '🌀' }, { ar: 'الْأَحْيَاء', en: 'Neighbourhoods', emoji: '🏘️' }, { ar: 'الْأَثَاث', en: 'Furniture', emoji: '🛋️' },
   { ar: 'مَشْحُون', en: 'Charged', emoji: '🔋' }, { ar: 'النَّاجُون', en: 'Survivors', emoji: '🙏' }, { ar: 'مَحَطَّةُ الطَّاقَة', en: 'Power station', emoji: '⚡' },
   { ar: 'إِجْرَاءَاتُ السَّلَامَة', en: 'Safety procedures', emoji: '🦺' }, { ar: 'قَنَوَاتُ التِّلْفَاز', en: 'TV channels', emoji: '📺' }
  ],
  reading: { title: { ar: 'كَيْفَ نَتَحَضَّرُ لِلْإِعْصَار؟', en: 'How do we prepare for a hurricane?' }, kind: 'list', lines: [
   { ar: 'تَتَدَفَّقُ الْمِيَاهُ أَسْرَعَ مِنَ التَّفْكِيرِ بِمَا يَحْدُثُ.', en: 'The water flows in faster than you can think about what is happening.' },
   { ar: 'أَوَّلًا: أَعِدَّ «حَقِيبَةَ الِانْتِقَالِ» وَضَعْ فِيهَا الْإِسْعَافَاتِ الْأَوَّلِيَّةَ وَالْمَاءَ وَطَعَامًا غَيْرَ قَابِلٍ لِلتَّلَفِ.', en: 'First: prepare a “go bag” with first aid, water and food that will not spoil.' },
   { ar: 'وَضَعْ فِيهَا بَطَّارِيَّةً مَشْحُونَةً وَمَصَابِيحَ وَبَطَّارِيَّاتٍ إِضَافِيَّةً.', en: 'Also put in a charged battery, torches and extra batteries.' },
   { ar: 'ثَانِيًا: ضَعْ خُطَّةَ طَوَارِئَ لِلْأُسْرَةِ.', en: 'Second: make an emergency plan for the family.' },
   { ar: 'ثَالِثًا: خَطِّطْ لِحِمَايَةِ مُمْتَلَكَاتِكَ.', en: 'Third: plan how to protect your belongings.' },
   { ar: 'رَابِعًا: كُنْ وَاعِيًا وَلَا تَسْتَمِعْ لِلشَّائِعَاتِ.', en: 'Fourth: be aware and do not listen to rumours.' },
   { ar: 'الْتَزِمْ بِإِجْرَاءَاتِ السَّلَامَةِ الْمُصَاحِبَةِ لِكُلِّ نَوْعٍ مِنْ أَنْوَاعِ الْكَوَارِثِ.', en: 'Follow the safety procedures that go with each type of disaster.' },
   { ar: 'وَكَمَا يَقُولُ الْمَثَلُ الْعَرَبِيُّ: دِرْهَمُ وِقَايَةٍ خَيْرٌ مِنْ قِنْطَارِ عِلَاجٍ.', en: 'As the Arabic proverb says: a dirham of prevention is better than a hundredweight of cure.' }
  ] },
  questions: [
   q('مَا اسْمُ الْحَقِيبَةِ الَّتِي نُعِدُّهَا قَبْلَ الْكَارِثَةِ؟', 'What is the bag we prepare before a disaster called?', ['حَقِيبَةُ الِانْتِقَالِ', 'حَقِيبَةُ الْمَدْرَسَةِ', 'حَقِيبَةُ السَّفَرِ'], 0, 'The text says: أَعِدَّ «حَقِيبَةَ الِانْتِقَالِ».'),
   q('أَيُّهَا لَا نَضَعُهُ فِي حَقِيبَةِ الِانْتِقَالِ؟', 'Which one do we NOT put in the go bag?', ['الْمَاءُ', 'الْإِسْعَافَاتُ الْأَوَّلِيَّةُ', 'لُعْبَةٌ كَبِيرَةٌ'], 2, 'The list names water, first aid, non-perishable food, torches and batteries.'),
   q('مَاذَا نَفْعَلُ بِالشَّائِعَاتِ؟', 'What do we do about rumours?', ['لَا نَسْتَمِعُ لَهَا', 'نَنْشُرُهَا', 'نُصَدِّقُهَا'], 0, 'The text says: كُنْ وَاعِيًا وَلَا تَسْتَمِعْ لِلشَّائِعَاتِ.'),
   q('مَعْنَى «دِرْهَمُ وِقَايَةٍ خَيْرٌ مِنْ قِنْطَارِ عِلَاجٍ» ...', 'The proverb “a dirham of prevention is better than a hundredweight of cure” means ...', ['الْوِقَايَةُ أَفْضَلُ مِنَ الْعِلَاجِ', 'الْمَالُ أَهَمُّ مِنَ الصِّحَّةِ'], 0, 'Preventing a problem is better than treating it later.'),
   q('اسْمُ الْمَفْعُولِ مِنَ الْفِعْلِ «شَكَرَ» هُوَ ...', 'The passive participle of the verb «شَكَرَ» is ...', ['شَاكِر', 'مَشْكُور', 'شُكْر'], 1, 'The pattern مَفْعُول gives مَشْكُور (thanked).'),
   q('اسْمُ الْمَفْعُولِ مِنَ الْفِعْلِ «كَتَبَ» هُوَ ...', 'The passive participle of «كَتَبَ» is ...', ['كَاتِب', 'مَكْتُوب', 'كِتَابَة'], 1, 'كَتَبَ gives مَكْتُوب (written).'),
   tf('كَلِمَةُ «مَشْحُونَة» اسْمُ مَفْعُولٍ مِنَ الْفِعْلِ شَحَنَ.', '«مَشْحُونَة» is the passive participle of the verb شَحَنَ.', true, 'It follows the مَفْعُول pattern: charged.'),
   tf('نَضَعُ خُطَّةَ الطَّوَارِئِ بَعْدَ أَنْ يَبْدَأَ الْإِعْصَارُ.', 'We make the emergency plan after the hurricane starts.', false, 'The advice is to prepare before the disaster comes.')
  ],
  pairs: { title: 'Match the word', items: [['Hurricane', 'إِعْصَار'], ['Furniture', 'الْأَثَاث'], ['Survivors', 'النَّاجُون'], ['Charged', 'مَشْحُون'], ['Power station', 'مَحَطَّةُ الطَّاقَة'], ['Safety procedures', 'إِجْرَاءَاتُ السَّلَامَة']], direction: 'en-ar' },
  discuss: [
   { ar: 'مَاذَا لَوْ حَدَثَ إِعْصَارٌ فِي مَدِينَتِكَ؟ كَيْفَ سَتَتَصَرَّفُ؟', en: 'What if a hurricane hit your city? How would you act?' },
   { ar: 'لِمَاذَا لَا نُصَدِّقُ الشَّائِعَاتِ وَقْتَ الْكَوَارِثِ؟', en: 'Why should we not believe rumours during disasters?' },
   { ar: 'اِقْتَرِحْ عُنْوَانًا آخَرَ لِلنَّصِّ.', en: 'Suggest another title for the text.' }
  ],
  identity: { ar: 'السَّلَامَةُ مَسْؤُولِيَّةُ الْجَمِيعِ، وَتَهْتَمُّ الْإِمَارَاتُ بِخُطَطِ الطَّوَارِئِ لِحِمَايَةِ النَّاسِ.', en: 'Safety is everyone’s responsibility, and the UAE cares about emergency plans to protect people.' },
  exit: { ar: 'اُكْتُبْ ثَلَاثَةَ أَشْيَاءَ تَضَعُهَا فِي حَقِيبَةِ الِانْتِقَالِ.', en: 'Write three things you would put in the go bag.' }
 },

 {
  id: 'tb-g7-butterfly-effect', grade: 7, ...UNIT6, emoji: '🦋', minutes: 40, review: true,
  title: 'Man-made Disasters: The Butterfly Effect', titleAr: 'كَوَارِثُ مِنْ صُنْعِ الْإِنْسَان',
  objectives: [
   { ar: 'أَسْتَمِعُ لِتَعْرِيفِ الْكَوَارِثِ الْبَشَرِيَّةِ وَأَكْتُبُ مَعْنَاهَا', en: 'Listen to a definition of man-made disasters and write its meaning' },
   { ar: 'أَقْرَأُ نَصًّا عَنْ «نَظَرِيَّةِ تَأْثِيرِ الْفَرَاشَةِ»', en: 'Read a text about the “butterfly effect” theory' },
   { ar: 'أَقْتَرِحُ حُلُولًا لِلتَّخْفِيفِ مِنَ الْكَوَارِثِ الْبَشَرِيَّةِ', en: 'Suggest solutions to reduce man-made disasters' }
  ],
  starter: { ar: 'هَلْ يُمْكِنُ لِعَمَلٍ صَغِيرٍ أَنْ يُغَيِّرَ شَيْئًا كَبِيرًا؟ أَعْطِ مِثَالًا.', en: 'Can a small action change something big? Give an example.' },
  words: [
   { ar: 'نَبْتَة', en: 'Small plant', emoji: '🌱' }, { ar: 'السَّامّ', en: 'Toxic', emoji: '☠️' }, { ar: 'الزِّئْبَق', en: 'Mercury', emoji: '🧪' },
   { ar: 'السُّكَّانُ الْمَحَلِّيُّون', en: 'Local residents', emoji: '🏘️' }, { ar: 'إِشْعَاعَات', en: 'Radiation', emoji: '☢️' }, { ar: 'بُحَيْرَة', en: 'Lake', emoji: '🏞️' },
   { ar: 'دُومِينُو', en: 'Dominoes', emoji: '🁢' }, { ar: 'تَقْلِيل', en: 'Reducing', emoji: '📉' }
  ],
  reading: { title: { ar: 'تَأْثِيرُ الْفَرَاشَة', en: 'The butterfly effect' }, kind: 'list', lines: [
   { ar: 'تَقُولُ نَظَرِيَّةُ «تَأْثِيرِ الْفَرَاشَةِ» إِنَّ رَفْرَفَةَ جَنَاحَيْ فَرَاشَةٍ صَغِيرَةٍ فِي الصِّينِ قَدْ تَتَسَبَّبُ فِي حُدُوثِ فَيَضَانَاتٍ وَأَعَاصِيرَ وَعَوَاصِفَ فِي أَمْرِيكَا.', en: 'The “butterfly effect” theory says that the flutter of a small butterfly’s wings in China may cause floods, hurricanes and storms in America.' },
   { ar: 'قِسْ ذَلِكَ عَلَى جَمِيعِ أَعْمَالِكَ؛ فَلَا تَدَعِ الْكَوَارِثَ تَحْدُثُ لِمُجَرَّدِ التَّفْكِيرِ بِأَنَّ هَذَا السُّلُوكَ صَغِيرٌ وَلَنْ يُؤَثِّرَ عَلَى الْكَوْنِ.', en: 'Apply this to all your actions; do not let disasters happen just because you think a behaviour is small and will not affect the world.' },
   { ar: 'زِرَاعَةُ نَبْتَةٍ.', en: 'Planting a small plant.' },
   { ar: 'إِطْفَاءُ الْحَاسُوبِ عِنْدَ عَدَمِ اسْتِخْدَامِهِ.', en: 'Switching off the computer when it is not in use.' },
   { ar: 'اسْتِخْدَامُ حَبْلِ الْغَسِيلِ لِتَجْفِيفِ الْمَلَابِسِ.', en: 'Using a washing line to dry clothes.' },
   { ar: 'التَّقْلِيلُ مِنِ اسْتِخْدَامِ الْبْلَاسْتِيكِ.', en: 'Reducing the use of plastic.' },
   { ar: 'رُكُوبُ الدَّرَّاجَةِ الْهَوَائِيَّةِ بَدَلًا مِنَ السَّيَّارَةِ.', en: 'Riding a bicycle instead of a car.' },
   { ar: 'اسْتِخْدَامُ الْمِلَفَّاتِ الرَّقْمِيَّةِ بَدَلًا مِنَ الْوَرَقِيَّةِ.', en: 'Using digital files instead of paper ones.' }
  ] },
  questions: [
   q('أَيْنَ تَرْفَرِفُ الْفَرَاشَةُ فِي النَّظَرِيَّةِ؟', 'Where does the butterfly flutter in the theory?', ['فِي الصِّينِ', 'فِي أَمْرِيكَا', 'فِي الْإِمَارَاتِ'], 0, 'The butterfly is in China; the storms happen in America.'),
   q('مَاذَا قَدْ يُسَبِّبُ رَفْرَفَةُ جَنَاحَيِ الْفَرَاشَةِ؟', 'What might the flutter of the butterfly’s wings cause?', ['فَيَضَانَاتٍ وَأَعَاصِيرَ', 'ثَلْجًا فَقَطْ', 'لَا شَيْءَ'], 0, 'According to the theory: floods, hurricanes and storms.'),
   q('مَا رِسَالَةُ النَّصِّ؟', 'What is the message of the text?', ['الْأَعْمَالُ الصَّغِيرَةُ قَدْ تُؤَثِّرُ فِي الْكَوْنِ', 'الْفَرَاشَاتُ خَطِيرَةٌ', 'الْكَوَارِثُ لَا يُمْكِنُ تَجَنُّبُهَا'], 0, 'Even a small behaviour can matter, so do not think it is too small to count.'),
   q('أَيُّهَا يُسَاعِدُ الْبِيئَةَ؟', 'Which one helps the environment?', ['رُكُوبُ الدَّرَّاجَةِ الْهَوَائِيَّةِ', 'تَرْكُ الْحَاسُوبِ مَفْتُوحًا', 'اسْتِخْدَامُ الْبْلَاسْتِيكِ الْكَثِيرِ'], 0, 'The text suggests a bicycle instead of a car.'),
   q('بَدَلًا مِنَ الْمِلَفَّاتِ الْوَرَقِيَّةِ نَسْتَخْدِمُ ...', 'Instead of paper files we use ...', ['الْمِلَفَّاتِ الرَّقْمِيَّةَ', 'مَزِيدًا مِنَ الْوَرَقِ'], 0, 'The text says: digital files instead of paper ones.'),
   tf('النَّظَرِيَّةُ تُشَجِّعُنَا عَلَى إِهْمَالِ الْأَعْمَالِ الصَّغِيرَةِ.', 'The theory encourages us to ignore small actions.', false, 'It says the opposite: small actions can matter.'),
   tf('زِرَاعَةُ نَبْتَةٍ عَمَلٌ يُسَاعِدُ عَلَى حِمَايَةِ الْبِيئَةِ.', 'Planting a small plant helps protect the environment.', true, 'It is one of the small actions listed.'),
   q('«الْكَارِثَةُ الْبَشَرِيَّةُ» هِيَ كَارِثَةٌ ...', 'A “human disaster” is a disaster ...', ['يَتَسَبَّبُ فِيهَا الْإِنْسَانُ', 'تَحْدُثُ دُونَ أَيِّ سَبَبٍ'], 0, 'The lesson separates natural disasters from those caused by people.')
  ],
  pairs: { title: 'Match the word', items: [['Small plant', 'نَبْتَة'], ['Toxic', 'السَّامّ'], ['Mercury', 'الزِّئْبَق'], ['Lake', 'بُحَيْرَة'], ['Radiation', 'إِشْعَاعَات'], ['Reducing', 'تَقْلِيل']], direction: 'en-ar' },
  discuss: [
   { ar: 'مَا الْعَمَلُ الصَّغِيرُ الَّذِي تَسْتَطِيعُ أَنْ تَقُومَ بِهِ كُلَّ يَوْمٍ لِحِمَايَةِ الْبِيئَةِ؟', en: 'What small action can you do every day to protect the environment?' },
   { ar: 'هَلْ تُوَافِقُ عَلَى «تَأْثِيرِ الْفَرَاشَةِ»؟ وَلِمَاذَا؟', en: 'Do you agree with the “butterfly effect”? Why?' },
   { ar: 'اِقْتَرِحْ حَلًّا جَدِيدًا لِتَقْلِيلِ الْكَوَارِثِ الْبَشَرِيَّةِ.', en: 'Suggest a new solution to reduce man-made disasters.' }
  ],
  identity: { ar: 'تُشَجِّعُ الْإِمَارَاتُ الِاسْتِدَامَةَ وَحِمَايَةَ الْبِيئَةِ، وَكُلُّ طَالِبٍ يَسْتَطِيعُ أَنْ يُسَاهِمَ.', en: 'The UAE promotes sustainability and protecting the environment, and every student can contribute.' },
  exit: { ar: 'اُكْتُبْ عَمَلَيْنِ صَغِيرَيْنِ سَتَقُومُ بِهِمَا لِحِمَايَةِ الْبِيئَةِ.', en: 'Write two small actions you will do to protect the environment.' }
 }
];
