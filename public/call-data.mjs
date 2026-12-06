/* Shared by the server (prompts) and the browser (call screen): the places you can "call" and the friends who answer. */

export const CALL_SCENES = [
 { id: 'cafe', title: 'Café', emoji: '☕', goal: 'order a drink and a snack at a café', sky: ['#ffd6a5', '#ffb3c1'], mood: 'sunrise',
   open: { ar: 'مَرْحَبًا! أَهْلًا بِكَ فِي المَقْهَى. مَاذَا تُرِيدُ؟', tr: 'Marḥaban! Ahlan bika fi l-maqha. Mādhā turīd?', en: 'Hello! Welcome to the café. What would you like?' },
   hints: [{ ar: 'أُرِيدُ عَصِير بُرْتُقَال', tr: 'Urīdu ʿaṣīr burtuqāl', en: 'I want orange juice' }, { ar: 'مِنْ فَضْلِكَ', tr: 'Min faḍlika', en: 'Please' }] },
 { id: 'souq', title: 'Souq', emoji: '🧺', goal: 'buy fruit and gifts at a busy market and ask how much things cost', sky: ['#ffe29a', '#ff9d6c'], mood: 'market',
   open: { ar: 'أَهْلًا وَسَهْلًا! عِنْدِي تُفَّاح وَمَوْز. مَاذَا تُرِيدُ؟', tr: 'Ahlan wa sahlan! ʿIndī tuffāḥ wa mawz. Mādhā turīd?', en: 'Welcome! I have apples and bananas. What do you want?' },
   hints: [{ ar: 'بِكَمْ هَذَا؟', tr: 'Bikam hādhā?', en: 'How much is this?' }, { ar: 'أُرِيدُ تُفَّاحَة', tr: 'Urīdu tuffāḥa', en: 'I want an apple' }] },
 { id: 'school', title: 'School', emoji: '🏫', goal: 'talk about school subjects, friends and the school day', sky: ['#bde0fe', '#a2d2ff'], mood: 'day',
   open: { ar: 'صَبَاحُ الخَيْرِ! مَا اسْمُكَ؟ فِي أَيِّ صَفٍّ أَنْتَ؟', tr: 'Ṣabāḥ al-khayr! Mā ismuka? Fī ayyi ṣaffin anta?', en: 'Good morning! What is your name? Which class are you in?' },
   hints: [{ ar: 'اسْمِي ...', tr: 'Ismī ...', en: 'My name is ...' }, { ar: 'أَنَا فِي الصَّفِّ الخَامِسِ', tr: 'Anā fī ṣ-ṣaffi l-khāmis', en: 'I am in fifth grade' }] },
 { id: 'home', title: 'Family home', emoji: '🏡', goal: 'meet a friend’s family, talk about family members and food at home', sky: ['#cdb4db', '#ffc8dd'], mood: 'evening',
   open: { ar: 'أَهْلًا بِكَ فِي بَيْتِنَا! هَذِهِ أُمِّي وَهَذَا أَبِي.', tr: 'Ahlan bika fī baytinā! Hādhihi ummī wa hādhā abī.', en: 'Welcome to our home! This is my mother and this is my father.' },
   hints: [{ ar: 'تَشَرَّفْنَا', tr: 'Tasharrafnā', en: 'Nice to meet you' }, { ar: 'عِنْدِي أَخٌ', tr: 'ʿIndī akh', en: 'I have a brother' }] },
 { id: 'beach', title: 'Beach day', emoji: '🏖️', goal: 'talk about the sea, the weather, colors and games on a beach day', sky: ['#a8e6ff', '#fdf0c7'], mood: 'beach',
   open: { ar: 'مَا أَجْمَلَ البَحْرَ اليَوْمَ! هَلْ تُحِبُّ السِّبَاحَةَ؟', tr: 'Mā ajmala l-baḥra l-yawm! Hal tuḥibbu s-sibāḥa?', en: 'How beautiful the sea is today! Do you like swimming?' },
   hints: [{ ar: 'نَعَمْ، أُحِبُّ السِّبَاحَةَ', tr: 'Naʿam, uḥibbu s-sibāḥa', en: 'Yes, I like swimming' }, { ar: 'الجَوُّ حَارٌّ', tr: 'Al-jawwu ḥārr', en: 'The weather is hot' }] },
 { id: 'zoo', title: 'Animal park', emoji: '🦒', goal: 'name animals, say what they eat and what colors they are', sky: ['#c7f9cc', '#80ed99'], mood: 'garden',
   open: { ar: 'انْظُرْ! هَذَا جَمَلٌ كَبِيرٌ. أَيُّ حَيَوَانٍ تُحِبُّ؟', tr: 'Unẓur! Hādhā jamalun kabīr. Ayyu ḥayawānin tuḥibb?', en: 'Look! This is a big camel. Which animal do you like?' },
   hints: [{ ar: 'أُحِبُّ الزَّرَافَةَ', tr: 'Uḥibbu z-zarāfa', en: 'I like the giraffe' }, { ar: 'مَا هَذَا؟', tr: 'Mā hādhā?', en: 'What is this?' }] },
 { id: 'camp', title: 'Desert camp', emoji: '⛺', goal: 'talk around a campfire about the stars, the night, food and stories', sky: ['#1b1740', '#4b2e83'], mood: 'night',
   open: { ar: 'مَسَاءُ الخَيْرِ! انْظُرْ إِلَى النُّجُومِ. كَمْ نَجْمَةً تَرَى؟', tr: 'Masāʾ al-khayr! Unẓur ilā n-nujūm. Kam najmatan tarā?', en: 'Good evening! Look at the stars. How many stars do you see?' },
   hints: [{ ar: 'أَرَى نُجُومًا كَثِيرَةً', tr: 'Arā nujūman kathīra', en: 'I see many stars' }, { ar: 'اللَّيْلُ جَمِيلٌ', tr: 'Al-laylu jamīl', en: 'The night is beautiful' }] },
 { id: 'space', title: 'Space trip', emoji: '🚀', goal: 'count planets, say numbers and colors, and describe a rocket trip', sky: ['#0b0b2b', '#2d1b69'], mood: 'space',
   open: { ar: 'مَرْحَبًا يَا رَائِدَ الفَضَاءِ! إِلَى أَيْنَ نَذْهَبُ اليَوْمَ؟', tr: 'Marḥaban yā rāʾida l-faḍāʾ! Ilā ayna nadhhabu l-yawm?', en: 'Hello, astronaut! Where do we go today?' },
   hints: [{ ar: 'نَذْهَبُ إِلَى القَمَرِ', tr: 'Nadhhabu ilā l-qamar', en: 'We go to the moon' }, { ar: 'مَا هَذَا الكَوْكَبُ؟', tr: 'Mā hādhā l-kawkab?', en: 'What is this planet?' }] }
];

export const CALL_CHARACTERS = [
 { id: 'noor', name: 'Noor', kind: 'fox', role: 'Warm and encouraging', style: 'cheerful, curious and encouraging, loves to celebrate small wins' },
 { id: 'owl', name: 'Layla', kind: 'owl', role: 'Calm and clear', style: 'calm, wise and patient, explains things gently and clearly' },
 { id: 'camel', name: 'Jamal', kind: 'camel', role: 'Funny and relaxed', style: 'laid-back, funny and relaxed, makes gentle jokes and never rushes' },
 { id: 'falcon', name: 'Saqr', kind: 'falcon', role: 'Fast and competitive', style: 'energetic, quick and a little competitive, turns practice into friendly challenges' },
 { id: 'hoopoe', name: 'Hudhud', kind: 'hoopoe', role: 'Chatty and cheerful', style: 'chatty and cheerful, always shares a fun fact and loves asking questions' }
];

export const sceneById = id => CALL_SCENES.find(scene => scene.id === id) || CALL_SCENES[0];
export const characterById = id => CALL_CHARACTERS.find(c => c.id === id) || CALL_CHARACTERS[0];
