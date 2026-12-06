/* Teachings: the school's own Arabic lesson plans (from the department PPTs), turned into interactive lessons.
   Each teaching = objectives, starter, key words, a reading or dialogue, practice questions and discussion prompts.
   Content follows the source presentations; answers marked in the slides are used as written. */

import { TB_G12 } from './teachings-tb-g12.mjs';
import { TB_G3 } from './teachings-tb-g3.mjs';
import { TB_G4 } from './teachings-tb-g4.mjs';
import { TB_G5 } from './teachings-tb-g5.mjs';
import { TB_G7 } from './teachings-tb-g7.mjs';

const q = (ar, en, options, answer, why) => ({ q: { ar, en }, options, answer, why });
const tf = (ar, en, truth, why) => ({ q: { ar, en }, options: ['✓ صحيح · True', '✗ خطأ · False'], answer: truth ? 0 : 1, why });

const TEACHER_PPT = [
 {
  id: 'g2-days', grade: 2, unit: 'Unit 3 · Time', unitAr: 'الوحدة الثالثة – الوقت', emoji: '📅', minutes: 25,
  title: 'The Days', titleAr: 'اَلْأَيَّام',
  objectives: [
   { ar: 'أَنْ أَتَعَرَّفَ عَلَى الْمُفْرَدَاتِ الْجَدِيدَة', en: 'Recognise the new vocabulary' },
   { ar: 'أَنْ أَتَحَدَّثَ عَنْ أَيَّامِ الْأُسْبُوعِ بِالتَّسَلْسُلِ', en: 'Talk about the days of the week in order' },
   { ar: 'أَنْ أَكْتُبَ الْمُفْرَدَاتِ الْجَدِيدَة', en: 'Write the new vocabulary' }
  ],
  starter: { ar: 'كَمْ يَوْمًا فِي الْأُسْبُوع؟ مَا هُوَ الْيَوْم؟', en: 'How many days are in a week? What day is it today?' },
  words: [
   { ar: 'الْأَحَد', en: 'Sunday', emoji: '☀️' }, { ar: 'الْإِثْنَيْن', en: 'Monday', emoji: '🌙' }, { ar: 'الثُّلَاثَاء', en: 'Tuesday', emoji: '🎨' },
   { ar: 'الْأَرْبِعَاء', en: 'Wednesday', emoji: '⚽' }, { ar: 'الْخَمِيس', en: 'Thursday', emoji: '🎵' }, { ar: 'الْجُمُعَة', en: 'Friday', emoji: '👨‍👩‍👧' }, { ar: 'السَّبْت', en: 'Saturday', emoji: '🌳' }
  ],
  reading: { title: { ar: 'اسْمَعْ وَرَدِّد', en: 'Listen and repeat' }, kind: 'list', lines: [
   { ar: 'يَوْمُ الْأَحَد', en: 'Sunday' }, { ar: 'يَوْمُ الْإِثْنَيْن', en: 'Monday' }, { ar: 'يَوْمُ الثُّلَاثَاء', en: 'Tuesday' }, { ar: 'يَوْمُ الْأَرْبِعَاء', en: 'Wednesday' },
   { ar: 'يَوْمُ الْخَمِيس', en: 'Thursday' }, { ar: 'يَوْمُ الْجُمُعَة', en: 'Friday' }, { ar: 'يَوْمُ السَّبْت', en: 'Saturday' }
  ] },
  questions: [
   q('كَمْ يَوْمًا فِي الْأُسْبُوع؟', 'How many days are in a week?', ['خَمْسَةُ أَيَّام', 'سَبْعَةُ أَيَّام', 'عَشَرَةُ أَيَّام'], 1, 'There are seven days in a week: Sunday to Saturday.'),
   q('مَا أَوَّلُ يَوْمٍ فِي الْأُسْبُوع؟', 'What is the first day of the week?', ['الْأَحَد', 'السَّبْت', 'الْجُمُعَة'], 0, 'The week starts on Sunday (يَوْمُ الْأَحَد).'),
   q('قَبْلَ الْجُمُعَةِ يَأْتِي ...', 'Before Friday comes ...', ['الْخَمِيس', 'السَّبْت'], 0, 'Thursday comes just before Friday.'),
   q('بَعْدَ الثُّلَاثَاءِ يَأْتِي ...', 'After Tuesday comes ...', ['الْأَرْبِعَاء', 'الْأَحَد'], 0, 'Wednesday comes right after Tuesday.'),
   q('مَا الْيَوْمُ بَعْدَ الْأَرْبِعَاء؟', 'What is the day after Wednesday?', ['الْخَمِيس', 'الثُّلَاثَاء', 'الْجُمُعَة'], 0, 'After Wednesday comes Thursday (الْخَمِيس).'),
   q('مَا الْيَوْمُ قَبْلَ الثُّلَاثَاء؟', 'What is the day before Tuesday?', ['الْإِثْنَيْن', 'الْأَرْبِعَاء', 'الْأَحَد'], 0, 'Monday (الْإِثْنَيْن) comes right before Tuesday.'),
   q('مَا الْيَوْمُ بَعْدَ الْخَمِيس؟', 'What is the day after Thursday?', ['الْجُمُعَة', 'الْأَرْبِعَاء', 'السَّبْت'], 0, 'Friday (الْجُمُعَة) comes after Thursday.'),
   q('جَمْعُ «يَوْم» هُوَ ...', 'The plural of «يَوْم» (day) is ...', ['أَيَّام', 'يَوْمَات', 'يَوْمُون'], 0, 'The broken plural of يَوْم is أَيَّام.'),
   q('جَمْعُ «شَجَرَة» هُوَ ...', 'The plural of «شَجَرَة» (tree) is ...', ['أَشْجَار', 'شَجَرُون', 'شَجَرَاتَة'], 0, 'The plural of شَجَرَة is أَشْجَار.')
  ],
  pairs: { title: 'Match the day', items: [['Sunday', 'يَوْمُ الْأَحَد'], ['Monday', 'يَوْمُ الْإِثْنَيْن'], ['Wednesday', 'يَوْمُ الْأَرْبِعَاء'], ['Thursday', 'يَوْمُ الْخَمِيس'], ['Friday', 'يَوْمُ الْجُمُعَة']], direction: 'en-ar' },
  discuss: [
   { ar: 'اذْكُرْ يَوْمًا وَاحِدًا بِالْعَرَبِيَّة', en: 'Say one day in Arabic.' },
   { ar: 'مَا أَوَّلُ يَوْمٍ فِي الْأُسْبُوع؟', en: 'What is the first day of the week?' },
   { ar: 'مَا الْيَوْمُ بَعْدَ الْأَرْبِعَاء؟', en: 'What is the day after Wednesday?' }
  ],
  identity: { ar: 'يَوْمُ الْجُمُعَةِ فِي الْإِمَارَات: يَوْمٌ مُمَيَّزٌ يَجْتَمِعُ فِيهِ الْأَهْلُ وَالْأَصْدِقَاء. وَفِي الْعَيْنِ يُقَامُ سُوقُ الْجُمُعَة.', en: 'Friday in the UAE is a special day when family and friends get together. In Al Ain there is the famous Friday Market.' },
  exit: { ar: 'اُكْتُبْ يَوْمَيْنِ تَعَلَّمْتَهُمَا الْيَوْم.', en: 'Write two days you learned today.' }
 },

 {
  id: 'g3-farm', grade: 3, unit: 'Animals · At the Farm', unitAr: 'فِي الْمَزْرَعَة', emoji: '🐄', minutes: 30,
  title: 'At the Farm', titleAr: 'فِي الْمَزْرَعَة',
  objectives: [
   { ar: 'أَنْ أَتَعَرَّفَ حَيَوَانَاتِ الْمَزْرَعَة', en: 'Recognise the animals on the farm' },
   { ar: 'أَنْ أُحَلِّلَ الْكَلِمَاتِ وَأَضُمَّهَا لِتَكْوِينِ الْجُمَل', en: 'Break words into parts and build sentences' },
   { ar: 'أَنْ أُكَوِّنَ جُمَلًا مُفِيدَةً مُسْتَخْدِمًا اسْمَ الْإِشَارَة', en: 'Make useful sentences using a pointing word (هَذَا / هَذِهِ)' }
  ],
  starter: { ar: 'مَنْ أَنَا؟ أَنَا دَجَاجَة!', en: 'Who am I? I am a hen! (Guess the farm animal.)' },
  words: [
   { ar: 'دَجَاجَة', en: 'Hen', emoji: '🐔' }, { ar: 'بَطَّة', en: 'Duck', emoji: '🦆' }, { ar: 'خَرُوف', en: 'Sheep', emoji: '🐑' }, { ar: 'بَقَرَة', en: 'Cow', emoji: '🐄' },
   { ar: 'حِصَان', en: 'Horse', emoji: '🐴' }, { ar: 'دِيك', en: 'Rooster', emoji: '🐓' }, { ar: 'مَاعِز', en: 'Goat', emoji: '🐐' },
   { ar: 'حَلِيب', en: 'Milk', emoji: '🥛' }, { ar: 'لَحْم', en: 'Meat', emoji: '🥩' }, { ar: 'بَيْض', en: 'Eggs', emoji: '🥚' }
  ],
  reading: { title: { ar: 'بِيل فِي الْمَزْرَعَة', en: 'Bill at the farm' }, kind: 'text', lines: [
   { ar: 'مَرْحَبًا، أَنَا بِيل. أَعِيشُ مَعَ أُمِّي وَأَبِي فِي مَزْرَعَة.', en: 'Hello, I am Bill. I live with my mother and father on a farm.' },
   { ar: 'أُحِبُّ حَيَوَانَاتِ الْمَزْرَعَةِ كَثِيرًا وَدَائِمًا أَعْتَنِي بِهَا.', en: 'I love farm animals very much and I always take care of them.' },
   { ar: 'الْيَوْمَ ذَهَبَ وَالِدَايَ إِلَى السُّوقِ وَتَأَخَّرَا، فَكَانَ لَا بُدَّ أَنْ أُطْعِمَ الْحَيَوَانَات.', en: 'Today my parents went to the market and were late, so I had to feed the animals.' },
   { ar: 'وَبِالْفِعْلِ بَحَثْتُ عَنِ الطَّعَامِ وَأَطْعَمْتُهَا جَمِيعَهَا.', en: 'I searched for food and fed them all.' },
   { ar: 'وَلَكِنْ فُجْأَةً تَحَوَّلَتْ وَأَصْبَحَتْ غَرِيبَة! أَصْبَحَ الْخَرُوفُ أَصْفَرَ، وَالْحِصَانُ بُرْتُقَالِيًّا، وَالْبَقَرَةُ بَنَفْسَجِيَّةً، وَالدِّيكُ زَهْرِيًّا، وَالْكَلْبُ أَزْرَقَ.', en: 'But suddenly they changed and became strange! The sheep became yellow, the horse orange, the cow purple, the rooster pink and the dog blue.' }
  ] },
  questions: [
   q('مَاذَا يُحِبُّ بِيل كَثِيرًا؟', 'What does Bill love very much?', ['مَزْرَعَةَ الْحَيَوَانَات', 'السُّوق', 'الطَّعَام'], 0, 'Bill loves the farm animals very much.'),
   q('إِلَى أَيْنَ ذَهَبَ وَالِدَا بِيل؟', 'Where did Bill’s parents go?', ['السُّوق', 'الْمَدْرَسَة', 'الْمَزْرَعَة'], 0, 'His parents went to the market (السُّوق).'),
   q('بَحَثَ بِيل عَنِ ...', 'Bill searched for ...', ['الطَّعَام', 'الْحَلِيب', 'الْأُمّ'], 0, 'He searched for food (الطَّعَام) to feed the animals.'),
   q('كَيْفَ أَصْبَحَ الْخَرُوف؟', 'What colour did the sheep become?', ['أَصْفَر', 'بُرْتُقَالِيًّا', 'زَهْرِيًّا'], 0, 'The sheep became yellow (أَصْفَر).'),
   q('مَاذَا تُعْطِينَا الدَّجَاجَة؟', 'What does the hen give us?', ['لَحْم – بَيْض', 'حَلِيب – صُوف', 'رِيَاضَة – عَمَل'], 0, 'Hens give us meat and eggs.'),
   q('مَاذَا تُعْطِينَا الْبَقَرَة؟', 'What does the cow give us?', ['لَحْم – حَلِيب', 'بَيْض – رِيش', 'صُوف – عَمَل'], 0, 'Cows (and goats) give us meat and milk.'),
   q('مَاذَا يُعْطِينَا الْخَرُوف؟', 'What does the sheep give us?', ['لَحْم – صُوف', 'حَلِيب – بَيْض', 'رِيَاضَة – عَمَل'], 0, 'Sheep are raised for meat and wool (صُوف) to make clothes.'),
   q('لِمَاذَا نُرَبِّي الْحِصَان؟', 'Why do we raise horses?', ['لِلرِّيَاضَةِ وَالْعَمَل', 'لِلْبَيْض', 'لِلْحَلِيب'], 0, 'Horses are raised for sport and work.'),
   q('أَيُّهُمَا صَحِيح؟', 'Which is correct?', ['هَذِهِ دَجَاجَةٌ', 'هَذَا دَجَاجَةٌ'], 0, 'دَجَاجَة is feminine, so we point with هَذِهِ.'),
   q('أَيُّهُمَا صَحِيح؟', 'Which is correct?', ['هَذَا حِصَانٌ', 'هَذِهِ حِصَانٌ'], 0, 'حِصَان is masculine, so we point with هَذَا.'),
   q('هَذِهِ دَجَاجَةٌ ...', 'This is a ___ hen. (red)', ['حَمْرَاءُ', 'أَحْمَرُ'], 0, 'The adjective must be feminine like دَجَاجَة: حَمْرَاء.')
  ],
  pairs: { title: 'Match the animal', items: [['Hen', 'دَجَاجَة'], ['Duck', 'بَطَّة'], ['Sheep', 'خَرُوف'], ['Cow', 'بَقَرَة'], ['Horse', 'حِصَان'], ['Rooster', 'دِيك'], ['Goat', 'مَاعِز']], direction: 'en-ar' },
  discuss: [
   { ar: 'مَنْ أَنَا؟ أَنَا أُعْطِي لَحْمًا وَحَلِيبًا.', en: 'Who am I? I give meat and milk. (Say the animal.)' },
   { ar: 'ارْسُمْ حَيَوَانَاتِ الْمَزْرَعَةِ مَعَ أَسْمَائِهَا.', en: 'Draw the farm animals with their names.' },
   { ar: 'اُكْتُبْ فِقْرَةً قَصِيرَةً عَنْ رِحْلَةٍ إِلَى الْمَزْرَعَة.', en: 'Write a short paragraph about a trip to the farm.' }
  ],
  identity: { ar: 'نَحْنُ نَعْتَنِي بِالْحَيَوَانَاتِ وَنَحْمِيهَا، فَهِيَ لَطِيفَةٌ وَتُشْعِرُنَا بِالْفَرَح.', en: 'We take care of animals and protect them. They are kind and make us feel happy.' },
  exit: { ar: 'تَذْكِرَةُ الْخُرُوج: اُكْتُبْ حَيَوَانَيْنِ تَعَلَّمْتَهُمَا الْيَوْم.', en: 'Exit ticket: write two animals you learned today.' }
 },

 {
  id: 'g4-hotel', grade: 4, unit: 'Daily Life · At the Hotel', unitAr: 'فِي الْفُنْدُق', emoji: '🏨', minutes: 30,
  title: 'In the Hotel', titleAr: 'فِي الْفُنْدُق',
  objectives: [
   { ar: 'تَعَلُّمُ الْمُفْرَدَاتِ الْجَدِيدَة', en: 'Learn the new vocabulary' },
   { ar: 'فَهْمُ مُحْتَوَى النَّصِّ الْمَسْمُوعِ وَالْإِجَابَةُ عَنْ أَسْئِلَتِهِ', en: 'Understand the listening text and answer its questions' }
  ],
  starter: { ar: 'هَلْ زُرْتَ فُنْدُقًا فِي يَوْمٍ مِنَ الْأَيَّام؟ اذْكُرْ ثَلَاثَةَ فَنَادِقَ مَشْهُورَةٍ فِي الْإِمَارَات.', en: 'Have you ever visited a hotel? Name 3 famous hotels in the UAE.' },
  words: [
   { ar: 'فُنْدُق', en: 'Hotel', emoji: '🏨' }, { ar: 'غُرْفَة', en: 'Room', emoji: '🛏️' }, { ar: 'لَيْلَة', en: 'Night', emoji: '🌙' }, { ar: 'مُزْدَوَجَة', en: 'Double', emoji: '👫' },
   { ar: 'الْحَجْز', en: 'Booking', emoji: '📋' }, { ar: 'وَجْبَةُ الْفُطُور', en: 'Breakfast', emoji: '🍳' }, { ar: 'الْعَائِلَة', en: 'The family', emoji: '👨‍👩‍👧' },
   { ar: 'يَتَوَفَّر', en: 'Available', emoji: '✅' }, { ar: 'تُطِلُّ', en: 'Overlooking', emoji: '🌅' }, { ar: 'كَمْ', en: 'How many', emoji: '❓' }
  ],
  reading: { title: { ar: 'حَجْزُ غُرْفَةٍ فِي فُنْدُق', en: 'Booking a room at a hotel' }, kind: 'dialogue', lines: [
   { who: 'الْمُوَظَّف', ar: 'مَسَاءَ الْخَيْرِ، فُنْدُقُ الْبَحْرِ، كَيْفَ أُسَاعِدُكَ؟', en: 'Good evening, Al-Bahr Hotel. How can I help you?' },
   { who: 'السَّيِّدَة', ar: 'مَسَاءَ النُّورِ، أُرِيدُ أَنْ أَحْجِزَ غُرْفَةً مِنْ فَضْلِكَ.', en: 'Good evening. I would like to book a room, please.' },
   { who: 'الْمُوَظَّف', ar: 'بِالتَّأْكِيدِ يَا سَيِّدَتِي، مَتَى سَيَكُونُ ذَلِكَ؟', en: 'Certainly, madam. When will that be?' },
   { who: 'السَّيِّدَة', ar: 'يَوْمَ الْأَحَدِ.', en: 'On Sunday.' },
   { who: 'الْمُوَظَّف', ar: 'كَمْ لَيْلَةً؟', en: 'How many nights?' },
   { who: 'السَّيِّدَة', ar: 'أَرْبَعَ لَيَالٍ.', en: 'Four nights.' },
   { who: 'الْمُوَظَّف', ar: 'مَا نَوْعُ الْغُرْفَةِ يَا سَيِّدَتِي؟', en: 'What type of room, madam?' },
   { who: 'السَّيِّدَة', ar: 'غُرْفَةٌ مُزْدَوَجَةٌ، وَتُطِلُّ عَلَى مَلْعَبِ الْجُولْف، وَسَرِيرٌ لِلْأَطْفَال.', en: 'A double room overlooking the golf course, and a bed for children.' },
   { who: 'الْمُوَظَّف', ar: 'لَحْظَةً لِأَتَأَكَّد.', en: 'One moment while I check.' }
  ] },
  questions: [
   q('مَا اسْمُ الْفُنْدُق؟', 'What is the name of the hotel?', ['فُنْدُقُ الْبَحْر', 'فُنْدُقُ الْجَبَل', 'فُنْدُقُ الْمَدِينَة'], 0, 'The employee says: فُنْدُقُ الْبَحْرِ (Al-Bahr Hotel).'),
   q('مَاذَا تُرِيدُ السَّيِّدَة؟', 'What does the lady want?', ['شِرَاءَ طَعَام', 'حَجْزَ غُرْفَة', 'حَجْزَ تَذْكِرَة'], 1, 'She says: أُرِيدُ أَنْ أَحْجِزَ غُرْفَةً (I want to book a room).'),
   q('مَا الْهَدَفُ مِنَ الْحِوَار؟', 'What is the purpose of the dialogue?', ['حَجْزُ غُرْفَةٍ فِي الْفُنْدُق', 'شِرَاءُ مَلَابِس', 'السُّؤَالُ عَنِ الطَّقْس'], 0, 'The whole conversation is about booking a hotel room.'),
   tf('تُرِيدُ السَّيِّدَةُ حَجْزَ غُرْفَة.', 'The lady wants to book a room.', true, 'Yes: أُرِيدُ أَنْ أَحْجِزَ غُرْفَةً.'),
   tf('اسْمُ الْفُنْدُقِ فُنْدُقُ الْجَبَل.', 'The hotel is called the Mountain Hotel.', false, 'It is فُنْدُقُ الْبَحْر (the Sea hotel).'),
   tf('تُرِيدُ السَّيِّدَةُ الْحَجْزَ يَوْمَ الْأَحَد.', 'The lady wants to book for Sunday.', true, 'She answers: يَوْمَ الْأَحَد.'),
   q('كَمْ لَيْلَةً سَتُقِيمُ السَّيِّدَة؟', 'How many nights will the lady stay?', ['لَيْلَتَيْن', 'أَرْبَعَ لَيَالٍ', 'عَشْرَ لَيَالٍ'], 1, 'She says: أَرْبَعَ لَيَالٍ (four nights).'),
   q('مَسَاءَ الْخَيْرِ، فُنْدُقُ ....، كَيْفَ أُسَاعِدُكَ؟', 'Complete: Good evening, ____ Hotel...', ['الْبَحْر', 'الْجَمَل'], 0, 'The hotel is فُنْدُقُ الْبَحْر.'),
   q('.... النُّورِ، أُرِيدُ أَنْ أَحْجِزَ غُرْفَةً.', 'Complete the reply: ____ al-noor.', ['مَسَاءَ', 'صَبَاحَ'], 0, 'The answer to مَسَاءَ الْخَيْر is مَسَاءَ النُّور.')
  ],
  pairs: { title: 'Match the word', items: [['Hotel', 'فُنْدُق'], ['Room', 'غُرْفَة'], ['Night', 'لَيْلَة'], ['Booking', 'الْحَجْز'], ['Breakfast', 'وَجْبَةُ الْفُطُور'], ['Double', 'مُزْدَوَجَة']], direction: 'en-ar' },
  discuss: [
   { ar: 'عَرِّفْ نَفْسَكَ: أَنَا اسْمِي ... أَنَا مِنَ ... أَنَا أَعِيشُ فِي أَبُوظَبِي. أَنَا فِي الصَّفِّ ...', en: 'Introduce yourself: My name is ... I am from ... I live in Abu Dhabi. I am in grade ...' },
   { ar: 'اذْكُرْ ثَلَاثَةَ فَنَادِقَ مَشْهُورَةٍ فِي الْإِمَارَات.', en: 'Name 3 famous hotels in the UAE.' },
   { ar: 'ارْسُمْ فُنْدُقَ أَحْلَامِكَ وَاكْتُبْ الْكَلِمَاتِ الْجَدِيدَة.', en: 'Draw your dream hotel and write the new words in your notebook.' }
  ],
  identity: { ar: 'الْإِمَارَاتُ السَّبْع: أَبُوظَبِي، دُبَيّ، الشَّارِقَة، عَجْمَان، أُمُّ الْقُوَيْن، رَأْسُ الْخَيْمَة، الْفُجَيْرَة.', en: 'The seven emirates: Abu Dhabi, Dubai, Sharjah, Ajman, Umm Al Quwain, Ras Al Khaimah, Fujairah.' },
  exit: { ar: 'مَاذَا تَعَلَّمْنَا الْيَوْم؟ اُكْتُبْ شَيْئَيْنِ.', en: 'What did we learn today? Write two things.' }
 },

 {
  id: 'g9-helen', grade: 9, unit: 'Citizenship · Global Understanding', unitAr: 'الْمُوَاطَنَة – التَّفَاهُمُ الْعَالَمِيّ', emoji: '📖', minutes: 45,
  title: 'The Miracle Lady – Helen Keller', titleAr: 'السَّيِّدَةُ الْمُعْجِزَة – هِيلِين كِيلَر',
  objectives: [
   { ar: 'أَنْ يَسْتَمِعَ الطَّالِبُ وَيُحَدِّدَ مَعْلُومَاتٍ تَفْصِيلِيَّةً فِي النُّصُوص', en: 'Listen and pick out detailed information from texts' },
   { ar: 'أَنْ يُحَدِّدَ مَوْضُوعَ النَّصّ', en: 'Identify the topic of the text' },
   { ar: 'أَنْ يَتَعَرَّفَ عَلَى كِتَابَةِ الْمُذَكِّرَات', en: 'Recognise memoir writing' }
  ],
  starter: { ar: 'مَاذَا تَعْرِفُ عَنْ هِيلِين كِيلَر؟ نَاقِشْ مَعْلُومَاتِكَ مَعَ زُمَلَائِكَ.', en: 'What do you know about Helen Keller? Discuss with your classmates.' },
  words: [
   { ar: 'أَصَمّ', en: 'Deaf', emoji: '🦻' }, { ar: 'أَعْمَى', en: 'Blind', emoji: '🧑‍🦯' }, { ar: 'الْمُؤَلَّفَات', en: 'Written works / books', emoji: '📚' }, { ar: 'بِالتَّدْرِيج', en: 'Gradually', emoji: '📈' },
   { ar: 'الْوَحْش', en: 'The beast (figurative: wild temper)', emoji: '🐺' }, { ar: 'لَاقَتْ أَجَلَهَا', en: 'She passed away', emoji: '🕊️' }
  ],
  reading: { title: { ar: 'هِيلِين كِيلَر وَمُعَلِّمَتُهَا', en: 'Helen Keller and her teacher' }, kind: 'text', lines: [
   { ar: 'بَدَأَتْ «آن سُولِيفَان» الْعَمَلَ مَعَ الطِّفْلَةِ «هِيلِين» خِلَالَ شَهْرِ مَارِس مِنَ الْعَامِ 1887، أَيْ عِنْدَمَا كَانَتْ بِالسَّابِعَةِ مِنْ عُمْرِهَا.', en: 'Anne Sullivan began working with the child Helen in March 1887, when Helen was seven.' },
   { ar: 'وَلَمْ تَتْرُكْهَا «سُولِيفَان» أَبَدًا طَوَالَ 49 عَامًا كَامِلَةً، حَتَّى لَاقَتْ أَجَلَهَا فِي الْعَامِ 1936.', en: 'Sullivan never left her for 49 full years, until she passed away in 1936.' },
   { ar: 'تَمَكَّنَتْ مِنْ تَعْلِيمِهَا الْأَدَبَ وَاللَّبَاقَةَ وَالْحُرُوفَ الْهِجَائِيَّةَ، وَتَهْجِئَةَ الْكَلِمَاتِ بِطَرِيقَةٍ صَحِيحَةٍ مِنْ خِلَالِ الْأَصَابِع.', en: 'She taught her manners, the alphabet, and how to spell words correctly using her fingers.' },
   { ar: 'خِلَالَ سَنَوَاتِ حَيَاتِهَا الثَّمَانِ وَالثَّمَانِين، أَلَّفَتْ «هِيلِين كِيلَر» 18 كِتَابًا رَغْمَ أَنَّهَا تُعَانِي مِنَ الْعَمَى وَالصَّمَم.', en: 'During her 88 years, Helen Keller wrote 18 books even though she was blind and deaf.' },
   { ar: 'وَتُرْجِمَتْ مُؤَلَّفَاتُهَا إِلَى أَكْثَرَ مِنْ 50 لُغَةً عَالَمِيَّة.', en: 'Her books were translated into more than 50 languages.' }
  ] },
  questions: [
   q('النَّوْعُ الْأَدَبِيُّ لِلنَّصِّ هُوَ ...', 'The literary type of the text is ...', ['قِصَّةٌ قَصِيرَة', 'مُذَكِّرَات', 'رَسَائِلُ أَدَبِيَّة'], 1, 'The slide marks the text type as memoirs (مُذَكِّرَات).'),
   q('كَانَتْ مُعَلِّمَةُ هِيلِين تَتَوَاصَلُ مَعَهَا مِنْ خِلَالِ ...', 'Helen’s teacher communicated with her through ...', ['الْكَلَام', 'التَّهَجِّي بِأَبْجَدِيَّةِ الْأَصَابِع', 'الرَّسْم'], 1, 'She spelled words into Helen’s hand with the finger alphabet.'),
   q('مَعْنَى «لَاقَتْ أَجَلَهَا» ...', 'The meaning of «لَاقَتْ أَجَلَهَا» is ...', ['عَاشَتْ', 'تُوُفِّيَتْ', 'الطُّفُولَة'], 1, 'It means she died (تُوُفِّيَتْ).'),
   q('كَانَتْ مُعَلِّمَةُ هِيلِين ...', 'Helen’s teacher was ...', ['صَعْبَة', 'صَبُورَة', 'مُتَشَدِّدَة'], 1, 'The slide’s answer: patient (صَبُورَة).'),
   q('مَاذَا كَانَتْ تُعَانِي هِيلِين؟', 'What did Helen live with?', ['الْإِعَاقَةُ السَّمْعِيَّةُ وَالْبَصَرِيَّة', 'الْمَرَضُ الْقَلْبِيّ', 'ضَعْفُ الذَّاكِرَة'], 0, 'She was both hearing and visually impaired.'),
   q('أَيُّ لُغَتَيْنِ أَتْقَنَتْهُمَا هِيلِين؟', 'Which two languages did Helen master?', ['الْإِنْجِلِيزِيَّةُ وَالْأَلْمَانِيَّة', 'الْفَرَنْسِيَّةُ وَالْإِسْبَانِيَّة', 'الْعَرَبِيَّةُ وَالْهِنْدِيَّة'], 0, 'English and German.'),
   q('مُؤَنَّثُ «قَرَأَ» هُوَ ...', 'The feminine of «قَرَأَ» (he read) is ...', ['قَرَأْنَ', 'قَرَأَتْ'], 1, 'Add تْ for she: قَرَأَتْ.'),
   q('«عَرَفَ» فِعْلٌ ...', '«عَرَفَ» is a ___ verb.', ['مَاضٍ', 'مُضَارِع'], 0, 'عَرَفَ (he knew) is past tense.'),
   q('التَّنْوِينُ فِي «مُعَلِّمَةٌ» تَنْوِينُ ...', 'The tanween in «مُعَلِّمَةٌ» is a tanween of ...', ['ضَمّ', 'كَسْر'], 0, 'Two dammas (ٌ) are tanween of damma.'),
   q('«يَكْتُبُ» فِعْلٌ ...', '«يَكْتُبُ» is a ___ verb.', ['مَاضٍ', 'مُضَارِع'], 1, 'The prefix يـ shows present tense (مُضَارِع).')
  ],
  pairs: { title: 'Match the word to its meaning', items: [['أَصَمّ', 'Deaf'], ['أَعْمَى', 'Blind'], ['الْمُؤَلَّفَات', 'Written works'], ['بِالتَّدْرِيج', 'Gradually'], ['لَاقَتْ أَجَلَهَا', 'She passed away']], direction: 'ar-en' },
  discuss: [
   { ar: 'مَا رَأْيُكَ فِي شَخْصِيَّةِ هِيلِين كِيلَر؟', en: 'What do you think of Helen Keller’s character? (critical thinking)' },
   { ar: 'مَا رَأْيُكَ فِي شَخْصِيَّةِ آن سُولِيفَان؟', en: 'What do you think of Anne Sullivan’s character?' },
   { ar: 'صِفْ حَالَةَ هِيلِين قَبْلَ اكْتِشَافِ اللُّغَةِ وَبَعْدَ اكْتِشَافِهَا.', en: 'Describe Helen’s condition before and after discovering language. (writing time)' },
   { ar: 'مَنْ يَسْتَطِيعُ أَنْ يَقُولَ «أُحِبُّكَ» بِلُغَةِ الْإِشَارَة؟ ابْحَثْ وَقَلِّدِ الْحَرَكَة.', en: 'Who can say “I love you” in sign language? Research and copy the sign.' }
  ],
  identity: { ar: 'الرَّبْطُ بِالْأَجِنْدَةِ الْوَطَنِيَّة: الْأَشْخَاصُ ذَوُو الْإِعَاقَةِ فِي الْإِمَارَاتِ يُسَمَّوْنَ «أَصْحَابَ الْهِمَم». هَلْ تَعْرِفُ شَخْصِيَّةً إِمَارَاتِيَّةً تَحَدَّتِ الْإِعَاقَة؟', en: 'National agenda link: people with disabilities in the UAE are called “People of Determination” (أَصْحَابُ الْهِمَم). Do you know an Emirati who overcame a disability?' },
  exit: { ar: 'مَا جُمْلَةُ هِيلِين كِيلَر الشَّهِيرَةُ فِي صَفْحَةِ 21، وَمَا الْقِيمَةُ الْمُسْتَفَادَةُ مِنَ الدَّرْس؟', en: 'What is Helen Keller’s famous sentence on page 21, and what value do we learn from the lesson?' }
 },

 {
  id: 'g10-driving', grade: 10, unit: 'Society · Road Safety', unitAr: 'الْمُجْتَمَع – السَّلَامَةُ الْمُرُورِيَّة', emoji: '🚗', minutes: 45,
  title: 'Reckless Driving', titleAr: 'الْقِيَادَةُ الْمُتَهَوِّرَة',
  objectives: [
   { ar: 'أَنْ يَقْرَأَ الطَّالِبُ الدَّرْسَ قِرَاءَةً صَحِيحَة', en: 'Read the lesson correctly' },
   { ar: 'أَنْ يَسْتَخْدِمَ الْمُفْرَدَاتِ الْجَدِيدَةَ فِي جُمَل', en: 'Use the new vocabulary in sentences' },
   { ar: 'أَنْ يُحَلِّلَ الْفِقْرَة', en: 'Analyse the paragraph' },
   { ar: 'أَنْ يَكْتُبَ فِقْرَةً عَنِ الْقِيَادَةِ الْمُتَهَوِّرَةِ وَأَسْبَابِهَا وَكَيْفِيَّةِ الْحَدِّ مِنْهَا', en: 'Write a paragraph about reckless driving, its causes and how to reduce it' }
  ],
  starter: { ar: 'مَاذَا تَعْرِفُ عَنِ الْقِيَادَةِ الْمُتَهَوِّرَة؟ مَا أَضْرَارُ التَّهَوُّرِ فِي الْقِيَادَة؟', en: 'What do you know about reckless driving? What harm does reckless driving cause?' },
  words: [
   { ar: 'التَّهَوُّر', en: 'Recklessness', emoji: '⚠️' }, { ar: 'رُخْصَة', en: 'Licence', emoji: '🪪' }, { ar: 'شُرْطِيُّ الْمُرُور', en: 'Traffic officer', emoji: '👮' }, { ar: 'عَلَامَاتُ الْإِرْشَاد', en: 'Guidance signs', emoji: '🚸' },
   { ar: 'حَادِث', en: 'Accident', emoji: '💥' }, { ar: 'مُنَبِّهُ السَّيَّارَة', en: 'Car horn', emoji: '📯' }, { ar: 'مُسْرِعَة', en: 'Speeding', emoji: '🏎️' }, { ar: 'يُخِيف', en: 'Scares', emoji: '😨' }, { ar: 'تَتَذَمَّر', en: 'Complains', emoji: '😤' }
  ],
  reading: { title: { ar: 'الْقِيَادَةُ الْمُتَهَوِّرَة', en: 'Reckless driving' }, kind: 'text', lines: [
   { ar: 'مُنَبِّهُ السَّيَّارَةِ الَّتِي خَلْفَ رَجَاء يُخِيفُهَا، وَيَجْعَلُهَا تَسِيرُ مُسْرِعَةً دُونَ تَفْكِير.', en: 'The horn of the car behind Raja scares her and makes her speed without thinking.' },
   { ar: 'ابْتَعَدَتْ رَجَاء وَأَخَذَتْ أَقْصَى الْيَمِين.', en: 'Raja moved away and took the far right.' },
   { ar: 'وَرَاحَتْ تَحُدُّ مِنْ سُرْعَةِ سَيَّارَتِهَا إِلَى أَنْ أَوْشَكَتْ عَلَى الْوُقُوف.', en: 'She slowed her car until she was about to stop.' },
   { ar: 'ثُمَّ بَدَأَتْ تَتَذَمَّرُ مِنْ ذَلِكَ الشَّابِّ الْمُتَهَوِّر، الَّذِي أَرْبَكَهَا وَكَادَ يُفْقِدُهَا السَّيْطَرَةَ عَلَى مِقْوَدِ سَيَّارَتِهَا.', en: 'Then she began to complain about that reckless young man, who confused her and almost made her lose control of her steering wheel.' },
   { ar: 'وَأَجْبَرَهَا عَلَى التَّوَقُّفِ جَانِبَ الطَّرِيق.', en: 'And he forced her to stop by the side of the road.' }
  ] },
  questions: [
   q('لِمَاذَا خَافَتْ رَجَاء؟', 'Why was Raja afraid?', ['بِسَبَبِ تَهَوُّرِ الشَّابّ', 'بِسَبَبِ ظَلَامِ اللَّيْل', 'بِسَبَبِ عُطْلٍ فِي السَّيَّارَة'], 0, 'The slide’s answer: because of the young man’s recklessness.'),
   q('كَيْفَ أَرْبَكَ الشَّابُّ الْمُتَهَوِّرُ رَجَاء؟', 'How did the reckless young man confuse Raja?', ['اسْتَخْدَمَ مُنَبِّهَ السَّيَّارَة', 'اسْتَخْدَمَ بَابَ السَّيَّارَة', 'اسْتَخْدَمَ زُجَاجَ السَّيَّارَة'], 0, 'He used his car horn (مُنَبِّه السَّيَّارَة).'),
   q('ضِدُّ «خَلْف» ...', 'The opposite of «خَلْف» (behind) is ...', ['أَمَام', 'يَمِين'], 0, 'أَمَام (in front) is the opposite of خَلْف.'),
   q('ضِدُّ «يَمِين» ...', 'The opposite of «يَمِين» (right) is ...', ['يَسَار', 'أَمَام'], 0, 'يَسَار (left).'),
   q('ضِدُّ «يُخِيف» ...', 'The opposite of «يُخِيف» (scares) is ...', ['يُطَمْئِن', 'يَصْرُخ'], 0, 'يُطَمْئِن (reassures).'),
   q('ضِدُّ «مُسْرِعَة» ...', 'The opposite of «مُسْرِعَة» (speeding) is ...', ['بَطِيئَة', 'قَرِيبَة'], 0, 'بَطِيئَة (slow).'),
   q('ضِدُّ «ابْتَعَدَتْ» ...', 'The opposite of «ابْتَعَدَتْ» (moved away) is ...', ['اقْتَرَبَتْ', 'نَسِيَتْ'], 0, 'اقْتَرَبَتْ (came closer).'),
   q('جَمْعُ «الشَّارِع» ...', 'The plural of «الشَّارِع» is ...', ['الشَّوَارِع', 'الشَّارِعَات'], 0, 'The broken plural is الشَّوَارِع.'),
   q('جَمْعُ «الطَّرِيق» ...', 'The plural of «الطَّرِيق» is ...', ['الطُّرُق', 'الطَّرِيقَات'], 0, 'The broken plural is الطُّرُق.'),
   q('جَمْعُ «الْأَزْمَة» ...', 'The plural of «الْأَزْمَة» is ...', ['الْأَزَمَات', 'الْأَزْمُون'], 0, 'The sound feminine plural is الْأَزَمَات.')
  ],
  pairs: { title: 'Match the word to its meaning', items: [['الْمُتَهَوِّر', 'Acts without thinking'], ['أَوْشَكَتْ', 'Came close to'], ['أَرْبَكَهَا', 'Confused her'], ['تَحُدُّ', 'Reduces / eases'], ['صَوَابُهَا', 'Her mind / her judgement'], ['مُرَوِّع', 'Terrifying']], direction: 'ar-en' },
  discuss: [
   { ar: 'مَا هِيَ قَوَانِينُ الْمُرُورِ الَّتِي يَجِبُ الِالْتِزَامُ بِهَا؟ وَلِمَاذَا؟', en: 'Which traffic laws must we follow, and why?' },
   { ar: 'مَا دَوْرِي لِلْحَدِّ مِنْ هَذِهِ الظَّاهِرَة؟', en: 'What is my role in reducing this problem?' },
   { ar: 'ابْتَكِرْ أَحْدَاثًا جَدِيدَةً لِلْقِصَّةِ وَاسْتَبْدِلْ نِهَايَتَهَا بِنِهَايَةٍ أُخْرَى.', en: 'Invent new events for the story and replace its ending (homework).' },
   { ar: 'أَضْرَارُ التَّهَوُّر: بَشَرِيَّة، مَادِّيَّة، صِحِّيَّة، نَفْسِيَّة، اجْتِمَاعِيَّة.', en: 'Harms of recklessness: human, material, health, psychological and social.' }
  ],
  identity: { ar: 'نُحَافِظُ عَلَى سَلَامَتِنَا وَسَلَامَةِ الْآخَرِين بِالْتِزَامِ قَوَانِينِ الْمُرُور.', en: 'We protect ourselves and others by obeying traffic laws.' },
  exit: { ar: 'سُؤَالُ التَّحَدِّي: هَلْ أَنْتَ مُوَافِقٌ عَلَى تَصَرُّفِ الشَّابّ؟ وَلِمَاذَا؟', en: 'Challenge question: do you agree with the young man’s behaviour? Why?' }
 }
];

/* Teacher presentations first, then the textbook lessons. Each carries a source label for the list. */
export const TEACHINGS = [
 ...TEACHER_PPT.map(t => ({ source: 'Teacher PPT', ...t })),
 ...[...TB_G12, ...TB_G3, ...TB_G4, ...TB_G5, ...TB_G7].map(t => ({ source: 'Textbook', ...t }))
];

export const teachingById = id => TEACHINGS.find(t => t.id === id);
export const teachingIds = TEACHINGS.map(t => t.id);
