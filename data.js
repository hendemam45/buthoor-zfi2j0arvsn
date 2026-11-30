// بيانات بُلبُل: كلمات وعبارات التطبيق.
// الصيغة: [فصحى, مصري, خليجي, English, أيقونة]  (الأيقونة: a:حيوان، s:شكل، n:عدد، c:لون، o:ضدان، أو رمز)
const CATS=[
{id:'sounds',ar:'أصوات الحيوانات',en:'Animal sounds',color:'#d9824b',w:[
['مواء','مياو','مياو','Meow','a:cat'],['نباح','هو هو','هاو هاو','Woof','a:dog'],['خوار','موو','موو','Moo','a:cow'],['ثغاء','ماع','ماع','Baa','a:sheep'],['صهيل','هيهيهي','هيهيهي','Neigh','a:horse'],['زئير','غررر','غررر','Roar','a:lion'],['صياح','كوكوكو','كوكوكو','Cock-a-doodle-doo','a:rooster'],['بطبطة','بط بط','بط بط','Quack','a:duck']]},
{id:'animals',ar:'الحيوانات',en:'Animals',color:'#5f8a4d',w:[
['أرنب','أرنب','أرنب','Rabbit','a:rabbit'],['فيل','فيل','فيل','Elephant','a:elephant'],['سمكة','سمكة','سمجة','Fish','a:fish'],['عصفور','عصفورة','طير','Bird','a:bird'],['جمل','جمل','جمل','Camel','a:camel'],['زرافة','زرافة','زرافة','Giraffe','a:giraffe'],['سلحفاة','سلحفاة','سلحفاة','Turtle','a:turtle'],['نحلة','نحلة','نحلة','Bee','a:bee']]},
{id:'fruits',ar:'الفواكه',en:'Fruits',color:'#c7746a',w:[
['تفاحة','تفاحة','تفاحة','Apple','🍎'],['موزة','موزة','موزة','Banana','🍌'],['برتقالة','برتقانة','برتقالة','Orange','🍊'],['عنب','عنب','عنب','Grapes','🍇'],['فراولة','فراولة','فراولة','Strawberry','🍓'],['بطيخ','بطيخ','بطيخ','Watermelon','🍉'],['مانجو','مانجا','مانجو','Mango','🥭'],['ليمون','ليمون','ليمون','Lemon','🍋']]},
{id:'veg',ar:'الخضروات',en:'Vegetables',color:'#4a8c80',w:[
['طماطم','طماطم','طماطم','Tomato','🍅'],['خيار','خيار','خيار','Cucumber','🥒'],['جزر','جزر','جزر','Carrot','🥕'],['بطاطس','بطاطس','بطاطا','Potato','🥔'],['بصل','بصل','بصل','Onion','🧅'],['ذرة','درة','ذرة','Corn','🌽'],['فلفل','فلفل','فلفل','Pepper','🌶️'],['خس','خس','خس','Lettuce','🥬']]},
{id:'body',ar:'أعضاء الجسم',en:'Body parts',color:'#c9a043',w:[
['يد','إيد','يد','Hand','✋'],['رجل','رجل','رجل','Leg','🦵'],['عين','عين','عين','Eye','👁️'],['أنف','مناخير','خشم','Nose','👃'],['فم','بق','فم','Mouth','👄'],['أذن','ودن','أذن','Ear','👂'],['قدم','قدم','قدم','Foot','🦶'],['سنّ','سنّة','سن','Tooth','🦷']]},
{id:'clothes',ar:'الملابس',en:'Clothes',color:'#8a7aa6',w:[
['قميص','قميص','قميص','Shirt','👕'],['بنطلون','بنطلون','بنطلون','Trousers','👖'],['حذاء','جزمة','حذاء','Shoe','👟'],['جورب','شراب','جراب','Sock','🧦'],['قبعة','طاقية','قبعة','Cap','🧢'],['معطف','جاكت','جاكيت','Coat','🧥'],['حقيبة','شنطة','شنطة','Bag','🎒'],['وشاح','شال','شال','Scarf','🧣']]},
{id:'house',ar:'البيت',en:'Home',color:'#b57a4c',w:[
['باب','باب','باب','Door','🚪'],['نافذة','شباك','شباك','Window','🪟'],['سرير','سرير','سرير','Bed','🛏️'],['كرسي','كرسي','كرسي','Chair','🪑'],['مصباح','لمبة','لمبة','Lamp','💡'],['مفتاح','مفتاح','مفتاح','Key','🔑'],['ساعة','ساعة','ساعة','Clock','🕰️'],['مكنسة','مقشة','مكنسة','Broom','🧹']]},
{id:'vehicles',ar:'المركبات',en:'Vehicles',color:'#6aa6b8',w:[
['سيارة','عربية','سيارة','Car','🚗'],['حافلة','أتوبيس','باص','Bus','🚌'],['قطار','قطر','قطار','Train','🚆'],['طائرة','طيارة','طيارة','Plane','✈️'],['دراجة','عجلة','دراجة','Bicycle','🚲'],['سفينة','مركب','سفينة','Ship','🚢'],['شاحنة','عربية نقل','شاحنة','Truck','🚚'],['مروحية','هليكوبتر','هيلكوبتر','Helicopter','🚁']]},
{id:'colors',ar:'الألوان',en:'Colors',color:'#d9824b',w:[
['أحمر','أحمر','أحمر','Red','c:#e53935'],['أزرق','أزرق','أزرق','Blue','c:#1e88e5'],['أخضر','أخضر','أخضر','Green','c:#43a047'],['أصفر','أصفر','أصفر','Yellow','c:#fdd835'],['برتقالي','برتقاني','برتقالي','Orange (color)','c:#fb8c00'],['وردي','وردي','وردي','Pink','c:#f48fb1'],['أبيض','أبيض','أبيض','White','c:#ffffff'],['أسود','أسود','أسود','Black','c:#212121']]},
{id:'actions',ar:'الأفعال',en:'Actions',color:'#5f8a4d',w:[
['يأكل','بياكل','ياكل','Eats','🍽️'],['يشرب','بيشرب','يشرب','Drinks','🥤'],['ينام','بينام','ينام','Sleeps','x:sleeping'],['يرسم','بيرسم','يرسم','Draws','🖍️'],['يغسل','بيغسل','يغسل','Washes','🧼'],['يفتح','بيفتح','يفتح','Opens','🔓'],['يغلق','بيقفل','يسكّر','Closes','🔒'],['يقرأ','بيقرا','يقرأ','Reads','📖']]},
{id:'food',ar:'الطعام والشراب',en:'Food and drink',color:'#c7746a',w:[
['خبز','عيش','خبز','Bread','🍞'],['ماء','مية','موية','Water','💧'],['حليب','لبن','حليب','Milk','🥛'],['عصير','عصير','عصير','Juice','🧃'],['أرز','رز','رز','Rice','🍚'],['بيضة','بيضة','بيضة','Egg','🥚'],['جبن','جبنة','جبن','Cheese','🧀'],['عسل','عسل','عسل','Honey','🍯']]},
{id:'nature',ar:'الطبيعة',en:'Nature',color:'#4a8c80',w:[
['شمس','شمس','شمس','Sun','☀️'],['قمر','قمر','قمر','Moon','🌙'],['غيمة','سحابة','سحابة','Cloud','☁️'],['مطر','مطر','مطر','Rain','🌧️'],['شجرة','شجرة','شجرة','Tree','🌳'],['زهرة','وردة','وردة','Flower','🌸'],['جبل','جبل','جبل','Mountain','⛰️'],['بحر','بحر','بحر','Sea','🌊']]},
{id:'shapes',ar:'الأشكال',en:'Shapes',color:'#c9a043',w:[
['دائرة','دايرة','دائرة','Circle','s:circle'],['مربع','مربع','مربع','Square','s:square'],['مثلث','مثلث','مثلث','Triangle','s:triangle'],['مستطيل','مستطيل','مستطيل','Rectangle','s:rect'],['قلب','قلب','قلب','Heart','s:heart'],['معيّن','معيّن','معيّن','Diamond','s:diamond'],['هلال','هلال','هلال','Crescent','s:moon'],['بيضاوي','بيضاوي','بيضاوي','Oval','s:oval']]},
{id:'numbers',ar:'الأعداد',en:'Numbers',color:'#8a7aa6',w:[
['واحد','واحد','واحد','One','n:1'],['اثنان','اتنين','ثنتين','Two','n:2'],['ثلاثة','تلاتة','ثلاثة','Three','n:3'],['أربعة','أربعة','أربعة','Four','n:4'],['خمسة','خمسة','خمسة','Five','n:5'],['ستة','ستة','ستة','Six','n:6'],['سبعة','سبعة','سبعة','Seven','n:7'],['ثمانية','تمانية','ثمانية','Eight','n:8']]},
{id:'opp',ar:'الأضداد',en:'Opposites',color:'#b57a4c',w:[
['كبير وصغير','كبير وصغير','كبير وصغير','Big and small','o:big'],['طويل وقصير','طويل وقصير','طويل وقصير','Long and short','o:long'],['فوق وتحت','فوق وتحت','فوق وتحت','Up and down','o:up'],['ممتلئ وفارغ','مليان وفاضي','ممتلئ وفارغ','Full and empty','o:full'],['مفتوح ومغلق','مفتوح ومقفول','مفتوح ومسكّر','Open and closed','o:open'],['قريب وبعيد','قريب وبعيد','قريب وبعيد','Near and far','o:near']]}
];
const LETTERS=[['أ','أرنب','Rabbit','a:rabbit'],['ب','بطة','Duck','a:duck'],['ت','تفاحة','Apple','🍎'],['ث','ثعلب','Fox','a:fox'],['ج','جمل','Camel','a:camel'],['ح','حصان','Horse','a:horse'],['خ','خروف','Sheep','a:sheep'],['د','دجاجة','Hen','🐔'],['ذ','ذرة','Corn','🌽'],['ر','ريشة','Feather','🪶'],['ز','زرافة','Giraffe','a:giraffe'],['س','سمكة','Fish','a:fish'],['ش','شمس','Sun','☀️'],['ص','صورة','Picture','🖼️'],['ض','ضفدع','Frog','a:frog'],['ط','طائرة','Plane','✈️'],['ظ','ظرف','Envelope','✉️'],['ع','عصفور','Sparrow','a:bird'],['غ','غيمة','Cloud','☁️'],['ف','فيل','Elephant','a:elephant'],['ق','قمر','Moon','🌙'],['ك','كلب','Dog','a:dog'],['ل','ليمون','Lemon','🍋'],['م','موز','Banana','🍌'],['ن','نحلة','Bee','a:bee'],['ه','هلال','Crescent','s:moon'],['و','وردة','Flower','🌸'],['ي','يد','Hand','✋']];
const PHRASES=[
['أريد ماء','عايز مية','أبغى موية','I want water','طلب'],
['أريد لعبة','عايز لعبة','أبغى لعبة','I want a toy','طلب'],
['أنا جائع','أنا جعان','أنا جوعان','I am hungry','شعور'],
['الباب مفتوح','الباب مفتوح','الباب مفتوح','The door is open','وصف'],
['القطة تنام','القطة نايمة','القطة نايمة','The cat is sleeping','جملة'],
['الشمس ساطعة','الشمس طالعة','الشمس طالعة','The sun is shining','وصف'],
['الكلب يجري','الكلب بيجري','الكلب يركض','The dog is running','جملة'],
['الحليب بارد','اللبن ساقع','الحليب بارد','The milk is cold','وصف'],
['التفاحة حمراء','التفاحة حمرا','التفاحة حمرا','The apple is red','وصف'],
['الكرة كبيرة','الكورة كبيرة','الكورة كبيرة','The ball is big','وصف'],
['أريد كوب ماء','عايز كوباية مية','أبغى كوب موية','I want a glass of water','طلب'],
['القبعة على رأسي','الطاقية على راسي','القبعة على راسي','The cap is on my head','وصف'],
['الطفل يأكل التفاحة','الطفل بياكل التفاحة','الطفل ياكل التفاحة','The child is eating the apple','جملة'],
['السيارة سريعة جدًا','العربية سريعة خالص','السيارة سريعة مرة','The car is very fast','وصف'],
['القمر ينير الليل','القمر بينوّر الليل','القمر ينوّر الليل','The moon lights up the night','جملة'],
['المطر ينزل الآن','المطر بينزل دلوقتي','المطر ينزل الحين','The rain is falling now','جملة'],
['أفتح الباب بلطف','بفتح الباب بلطف','أفتح الباب بهدوء','I open the door gently','جملة'],
['أنا أحب القطة','أنا بحب القطة','أنا أحب القطة','I love the cat','شعور'],
['الشجرة كبيرة جدًا','الشجرة كبيرة خالص','الشجرة كبيرة مرة','The tree is very big','وصف'],
['الحذاء جديد تمامًا','الجزمة جديدة خالص','الحذاء جديد مرة','The shoe is brand new','وصف'],
['أريد أن آكل الآن','عايز آكل دلوقتي','أبغى آكل الحين','I want to eat now','طلب'],
['أشرب العصير كل صباح','بشرب العصير كل صباح','أشرب العصير كل صباح','I drink juice every morning','جملة'],
['أذهب إلى البيت الآن','بروح البيت دلوقتي','أروح البيت الحين','I go home now','جملة'],
['أفتح النافذة في الصباح','بفتح الشباك في الصبح','أفتح الشباك في الصباح','I open the window in the morning','جملة'],
['أضع الحقيبة على الكرسي','بحط الشنطة على الكرسي','أحط الشنطة على الكرسي','I put the bag on the chair','جملة'],
['هل نلعب بالبالون معًا؟','نلعب بالبالونة مع بعض؟','نلعب بالبالون مع بعض؟','Shall we play with the balloon?','سؤال'],
['أشم الزهرة في الحديقة','بشم الوردة في الجنينة','أشم الوردة في الحديقة','I smell the flower in the garden','جملة'],
['أسمع صوت العصفور الجميل','بسمع صوت العصفورة الحلو','أسمع صوت العصفور الحلو','I hear the pretty song of the bird','جملة'],
['أرى السمكة في الماء','بشوف السمكة في المية','أشوف السمكة في الماء','I see the fish in the water','جملة'],
['أحب اللعب مع ماما','بحب اللعب مع ماما','أحب اللعب مع أمي','I love playing with my mother','شعور'],
];
// صورة مستقلة لكل عبارة (من مكتبة الصور)
const PH_PIC=['water', 'ball', 'fork', 'door_open', 'sleepbed', 'sun', 'dog', 'milk', 'apple', 'bigball', 'cup', 'cap', 'eats', 'car', 'moon', 'rain', 'opens', 'kitten', 'tree', 'shoe', 'rice', 'juice', 'house', 'window', 'bag', 'balloon', 'flower', 'bird', 'fish', 'heart'];
const RHYMES=[["النحلة الصغيرة", ["طارت النحلة في الصباح", "تبحث عن زهرة بعطر فوّاح", "قالت: زز زز", "أنا نحلة مجتهدة"], "The Little Bee", ["The bee flew out in the morning", "Looking for a flower with a sweet scent", "She said: bzz bzz", "I am a hard-working bee"]], ["القطار", ["قطارنا يسير تشو تشو", "والعجلات تدور دو دو", "يصل إلى المحطة", "ويقف بهدوء"], "The Train", ["Our train goes choo choo", "The wheels go round and round", "It reaches the station", "And stops quietly"]], ["غسل اليدين", ["أغسل يدي بالماء والصابون", "وأعدّ واحدًا واثنين وثلاثة", "ثم أجففهما بالمنشفة", "وأضحك سعيدًا"], "Washing Hands", ["I wash my hands with water and soap", "I count one, two, three", "Then I dry them with a towel", "And laugh happily"]], ["المطر", ["نزل المطر تق تق تق", "على النافذة والطريق", "أخذتُ مظلتي وخرجت", "أسمع الصوت وأبتسم"], "The Rain", ["The rain falls tap tap tap", "On the window and the road", "I took my umbrella and went out", "I hear the sound and smile"]], ["الأرانب", ["أرنب صغير يقفز عاليًا", "وأرنب آخر يجري إلى الأمام", "قفزة، قفزتان، ثلاث قفزات", "وننام جميعًا"], "The Rabbits", ["A little rabbit jumps up high", "Another rabbit runs ahead", "One jump, two jumps, three jumps", "And we all go to sleep"]]];
const PLAN=[["الأسبوع ١", "أصوات الحيوانات: خمس دقائق يوميًا. كرّروا الصوت بحماس.", ["sounds"], "Week 1", "Animal sounds: five minutes a day. Repeat each sound with energy."], ["الأسبوع ٢", "الحيوانات والفواكه: ثلاث كلمات جديدة يوميًا.", ["animals", "fruits"], "Week 2", "Animals and fruits: three new words a day."], ["الأسبوع ٣", "أعضاء الجسم والبيت والأفعال، مع نشيد واحد.", ["body", "house", "actions"], "Week 3", "Body parts, home and actions, with one rhyme."], ["الأسبوع ٤", "الطعام والملابس، ثم عبارات الطلب والتحية من كلمتين.", ["food", "clothes", "two"], "Week 4", "Food and clothes, then two-word requests and greetings."], ["الأسبوع ٥", "المركبات والطبيعة، ثم الأسئلة: ما هذا؟ أين؟ من؟", ["vehicles", "nature"], "Week 5", "Vehicles and nature, then questions: What is this? Where? Who?"], ["الأسبوع ٦", "الألوان والأشكال، ثم جمل قصيرة: الفاعل ثم الفعل.", ["colors", "shapes"], "Week 6", "Colors and shapes, then short sentences: subject, then verb."], ["الأسبوع ٧", "الأعداد والأضداد.", ["numbers", "opp"], "Week 7", "Numbers and opposites."], ["الأسبوع ٨", "مراجعة وتقرير للطبيب.", [], "Week 8", "Review and a report for the doctor."]];
const TIPS=[["كيف نبدأ؟", "عشر دقائق يوميًا في وقت هادئ. اجلسوا بجانب الطفل.", "How do we start?", "Ten minutes a day at a quiet time. Sit next to the child."], ["لا تضغطوا", "لا تطلبوا الكلمة أكثر من مرتين. إن لم يتكلم فقولوها أنتم وانتقلوا.", "Do not pressure", "Do not ask for a word more than twice. If the child does not speak, say it yourself and move on."], ["أنتم من يقدّر النطق", "اختاروا «نطقها جيدًا» أو «مرة أخرى». أنتم أدق من التعرّف الآلي على صوت الطفل.", "You judge the pronunciation", "Choose \"Said it well\" or \"Again\". You are more accurate than automatic recognition of a child's voice."], ["اللعب أولًا", "اجعلوا الصوت لعبة: السيارة تقول بيب بيب، والقطة تقول مياو.", "Play first", "Make sounds a game: the car says \"beep beep\" and the cat says \"meow\"."], ["وسّعوا كلامه", "إذا قال «ماء» قولوا «تريد ماء». أضيفوا كلمة واحدة فقط.", "Build on what the child says", "If the child says \"water\", say \"you want water\". Add only one word."], ["الشاشة وحدها لا تكفي", "التطبيق يدعم وقتكم مع الطفل. لا تتركوا الطفل وحده معه، وحدّدوا الوقت.", "A screen alone is not enough", "The app supports your time with the child. Do not leave the child alone with it, and limit the time."], ["اللهجة", "اختاروا اللهجة التي تتكلمون بها في البيت لتسمعوا الكلمات بها. الكتابة الرئيسة بالفصحى المبسطة.", "Dialect", "Choose the dialect you speak at home to hear the words in it. The main written text is simple Standard Arabic."]];
const FLAGS=[["لا ينطق كلمات بعد عمر ١٨ شهرًا", "No words by 18 months"], ["لا يجمع كلمتين بعد عمر سنتين", "No two-word phrases by age 2"], ["تراجعت مهاراته في الكلام بعد أن كانت موجودة", "Speech skills the child had before have gone backward"], ["لا يلتفت عند سماع اسمه", "Does not turn when their name is called"], ["لا يتجاوب مع الكلام أو الإشارة", "Does not respond to speech or gestures"], ["كلامه غير مفهوم لمن حوله بعد عمر ٣ سنوات", "Speech is hard for others to understand after age 3"]];

// ===== اسم التطبيق: يتغير من هنا فقط (ثم شغّل rename.py لملف manifest) =====
const APP={ar:'بذور الكلام',en:'Buthoor Al-Kalam',key:'buthoor'};

// ===== وحدات إضافية =====
// خطوات الأصوات: كلمات تبدأ بمجموعة صوتية واحدة، من الأسهل إلى الأصعب
CATS.push(
{id:'ss1',ar:'أصوات الشفتين: ب م',en:'Lip sounds: b m',color:'#c7746a',lvl:4,w:[
['بالون','بالون','بالون','Balloon','🎈'],['بيت','بيت','بيت','House','🏠'],['بقرة','بقرة','بقرة','Cow','🐄'],['بسكويت','بسكوت','بسكوت','Biscuit','🍪'],['مقص','مقص','مقص','Scissors','✂️'],['مظلة','شمسية','مظلة','Umbrella','☂️'],['ميكروفون','ميكروفون','ميكروفون','Microphone','🎤'],['مثلجات','آيس كريم','آيس كريم','Ice cream','🍦']]},
{id:'ss2',ar:'أصوات طرف اللسان: ت د ن',en:'Tongue-tip sounds: t d n',color:'#4f8f95',lvl:4,w:[
['تاج','تاج','تاج','Crown','👑'],['تلفاز','تليفزيون','تلفزيون','Television','📺'],['تمساح','تمساح','تمساح','Crocodile','🐊'],['دب','دب','دب','Bear','🐻'],['دجاجة','فرخة','دجاجة','Hen','🐔'],['دلو','جردل','دلو','Bucket','🪣'],['نمر','نمر','نمر','Tiger','🐅'],['نظارة','نضارة','نظارة','Glasses','👓']]},
{id:'ss3',ar:'أصوات الحلق: ك ق',en:'Back sounds: k q',color:'#8a7aa6',lvl:4,w:[
['كرة','كورة','كرة','Ball','⚽'],['كلب','كلب','كلب','Dog','🐕'],['كوب','كوباية','كاس','Cup','☕'],['كعكة','كيك','كيك','Cake','🍰'],['قرد','قرد','قرد','Monkey','🐒'],['قطة','قطة','بزونة','Cat','🐈'],['قلعة','قلعة','قلعة','Castle','🏰'],['قارب','مركب','قارب','Boat','⛵']]},
{id:'ss4',ar:'أصوات الصفير: س ش ز',en:'Whistle sounds: s sh z',color:'#c9a043',lvl:4,w:[
['سلّم','سلم','سلم','Ladder','🪜'],['سماعة','سماعة','سماعة','Headphones','🎧'],['سرطان','كابوريا','سرطان','Crab','🦀'],['سنجاب','سنجاب','سنجاب','Squirrel','🐿️'],['شوكة','شوكة','شوكة','Fork','🍴'],['شمعة','شمعة','شمعة','Candle','🕯️'],['شاي','شاي','شاهي','Tea','🍵'],['زيتون','زيتون','زيتون','Olives','🫒']]},
{id:'two',ar:'كلمتان معًا',en:'Two words together',color:'#ef8a45',lvl:5,w:[
['ماء بارد','مية ساقعة','ماي بارد','Cold water','🧊'],['افتح الباب','افتح الباب','افتح الباب','Open the door','x:door_open'],['كرة كبيرة','كورة كبيرة','كرة كبيرة','Big ball','🏀'],['تفاحة حمراء','تفاحة حمرا','تفاحة حمراء','Red apple','🍏'],['سيارة سريعة','عربية سريعة','سيارة سريعة','Fast car','🏎️'],['قطة صغيرة','قطة صغيرة','بزونة صغيرة','Small cat','🐱'],['أريد خبزًا','عايز عيش','أبغى خبز','I want bread','🍞'],['اشرب الحليب','اشرب اللبن','اشرب الحليب','Drink the milk','🥛'],['اغسل يديك','اغسل إيديك','اغسل يديك','Wash your hands','🧼'],['البس الحذاء','البس الجزمة','البس الحذاء','Put on your shoes','👟'],['أغلق الباب','اقفل الباب','سكّر الباب','Close the door','🚪'],['الطائرة تطير','الطيارة بتطير','الطيارة تطير','The plane flies','✈️'],['السمكة تسبح','السمكة بتعوم','السمكة تسبح','The fish swims','🐠'],['الشمس ساطعة','الشمس طالعة','الشمس طالعة','The sun is bright','🌞'],['أقرأ كتابًا','باقرا كتاب','أقرأ كتاب','I read a book','📚'],['أنام في السرير','أنام في السرير','أنام في السرير','I sleep in bed','x:sleepbed']]}
);
const LVL={sounds:1,animals:1,fruits:2,veg:2,body:2,clothes:2,house:2,vehicles:2,colors:2,actions:2,food:2,nature:2,shapes:2,numbers:2,opp:2};
CATS.forEach(c=>{c.lvl=c.lvl||LVL[c.id]||2});
// تمارين الفم: قبل خطوات الأصوات وأثناءها. بإشراف الوالد، والمضغ والشرب تحت الملاحظة
const MOTOR=[
{id:'m1',ar:'نفخ الريشة',en:'Blow the feather',icon:'🪶',sec:30,s:['خذ نفسًا هادئًا من الأنف.','انفخ الريشة ببطء لتبقى في الهواء.','كرّر خمس مرات.'],e:['Breathe in calmly through the nose.','Blow slowly to keep the feather in the air.','Repeat five times.']},
{id:'m2',ar:'فقاعات الصابون',en:'Soap bubbles',icon:'🫧',sec:40,s:['ضمّ الشفتين حول عصا الفقاعات.','انفخ ببطء لتصنع فقاعة كبيرة.','عُدّ كم فقاعة صنعت.'],e:['Close your lips around the bubble wand.','Blow slowly to make a big bubble.','Count your bubbles.']},
{id:'m3',ar:'ابتسامة وقبلة',en:'Smile and kiss',icon:'😁',sec:30,s:['ابتسم ابتسامة واسعة وعدّ إلى ثلاثة.','ضمّ الشفتين كأنك ترسل قبلة.','بدّل بين الاثنين خمس مرات.'],e:['Smile wide and count to three.','Round your lips as if sending a kiss.','Switch between the two five times.']},
{id:'m4',ar:'ملء الخدين',en:'Puff the cheeks',icon:'🎈',sec:30,s:['املأ خديك بالهواء.','أبقِ الشفتين مغلقتين ثلاث ثوانٍ.','أخرج الهواء ببطء.'],e:['Fill your cheeks with air.','Keep your lips closed for three seconds.','Let the air out slowly.']},
{id:'m5',ar:'اللسان إلى الأعلى والأسفل',en:'Tongue up and down',icon:'👅',sec:30,s:['افتح الفم قليلًا.','ارفع طرف اللسان نحو الأنف ثم اخفضه نحو الذقن.','كرّر خمس مرات ببطء.'],e:['Open your mouth a little.','Lift the tongue tip toward the nose, then lower it toward the chin.','Repeat five times slowly.']},
{id:'m6',ar:'اللسان يمينًا ويسارًا',en:'Tongue side to side',icon:'↔️',sec:30,s:['أخرج طرف اللسان قليلًا.','حرّكه إلى زاوية الفم اليمنى ثم اليسرى.','كرّر خمس مرات.'],e:['Stick the tongue tip out a little.','Move it to the right corner of the mouth, then the left.','Repeat five times.']},
{id:'m7',ar:'الشرب بالشفّاطة',en:'Sip with a straw',icon:'🥤',sec:40,s:['اجلس بظهر مستقيم.','أغلق الشفتين حول الشفّاطة.','اشرب رشفات صغيرة. الوالد بجانبك.'],e:['Sit with a straight back.','Close your lips around the straw.','Take small sips. A parent stays beside you.']},
{id:'m8',ar:'المضغ بفم مغلق',en:'Chew with a closed mouth',icon:'🍞',sec:40,s:['يعطي الوالد قطعة خبز طرية صغيرة.','امضغ ببطء وشفتاك مغلقتان.','ابتلع ثم افتح الفم ليرى الوالد أنه فارغ.'],e:['A parent gives a small soft piece of bread.','Chew slowly with your lips closed.','Swallow, then open your mouth to show it is empty.']}
];
// المسار: أهداف واضحة لكل مستوى
const LEVELS=[
{n:1,ar:'استمع وقلّد',en:'Listen and imitate',goal:['يقلّد الطفل خمسة أصوات حيوانات.','ينظر إلى الوجه ويستمع.'],goalE:['The child imitates five animal sounds.','Looks at the face and listens.'],cats:['sounds','animals'],age:'١–٣'},
{n:2,ar:'كلماتي الأولى',en:'My first words',goal:['يقول خمسين كلمة بمعناها.','يسمّي الصور والأشياء القريبة.'],goalE:['Says fifty words with meaning.','Names pictures and nearby objects.'],cats:['fruits','veg','body','clothes','house','vehicles','colors','actions','food','nature','shapes','numbers','opp'],age:'٢–٤'},
{n:3,ar:'تمارين الفم',en:'Mouth exercises',goal:['يتحكم الطفل في الشفتين واللسان والنفس.','يمارس تمرينًا واحدًا يوميًا.'],goalE:['Controls lips, tongue and breath.','Does one exercise a day.'],motor:true,age:'٣–٦'},
{n:4,ar:'خطوات الأصوات',en:'Sound steps',goal:['ينطق الصوت في أول الكلمة.','يتقدم من الأسهل إلى الأصعب.'],goalE:['Says the sound at the start of a word.','Moves from easier to harder.'],cats:['ss1','ss2','ss3','ss4'],age:'٣–٦'},
{n:5,ar:'كلمتان معًا',en:'Two words together',goal:['يضم كلمتين في عبارة.','يستعمل عبارة من كلمتين في الطلب.'],goalE:['Joins two words in a phrase.','Uses a two-word phrase to ask for things.'],cats:['two'],age:'٢–٤'},
{n:6,ar:'جمل قصيرة',en:'Short sentences',goal:['يقول جملة من ثلاث كلمات.','يجيب عن أين وما ومن.'],goalE:['Says a three-word sentence.','Answers where, what and who.'],phr:true,age:'٣–٦'}
];
