const curriculum = [
  {phase:"الوحدة 01",title:"تعرف على بايثون",description:"افهم كيف تعمل البرامج ولماذا نتواصل مع الحاسوب بهذا النمط.",intro:"بايثون لغة برمجة عامة، عالية المستوى وسهلة القراءة. تبدأ كل فكرة ببرنامج صغير تنفذه وتراقب نتيجته.",concept:"الكود تعليمات؛ المترجم يقرأها وينفذها بالترتيب.",why:"نبدأ بالمخرجات المرئية حتى تستطيع ربط السطر بما يحدث فعليًا.",code:'print("مرحبًا في بايثون")\nprint("أسهل طريقة للتعلم هي البناء")',explain:[["print(...)","تستدعي دالة لطباعة قيمة."],["\"…\"","علامتا الاقتباس تحولان النص إلى string."],["السطر التالي","تنفذ التعليمات من أعلى إلى أسفل."],["الناتج","تظهر رسالة في الطرفية أو Console."]],quiz:"ما دالة بايثون الأساسية لطباعة النص؟",options:["print()","echo()","write()","show()"],answer:0},
  {phase:"الوحدة 01",title:"تشغيل بايثون وتنظيم الملفات",description:"فهم مكان الكود وكيف يشغله بايثون.",intro:"يمكنك تشغيل بايثون من ملف .py أو من الطرفية التفاعلية. الملفات تساعد على حفظ وتنظيم المشروع.",concept:"ملف النص .py يحتوي تعليمات بايثون، والطرفية تنفذها.",why:"تنظيم المجلدات يمنع فقدان المشروع ويساعده على النمو.",code:'# احفظ هذا الملف باسم main.py\nprint("هذا أول ملف بايثون")',explain:[["main.py","اسم الملف ومعناه تنفيذ البرنامج."],["python main.py","أمر تشغيل الملف من الطرفية."],["#","تعليق لا ينفذه بايثون."],["الملف","مجموعة تعليمات دائمة قابلة للتعديل."]],quiz:"ما امتداد ملف بايثون؟",options:[".txt",".py",".js",".html"],answer:1},
  {phase:"الوحدة 01",title:"المتغيرات",description:"احفظ القيم واعتمد عليها باسم واضح.",intro:"المتغير اسم يشير إلى قيمة مخزنة في الذاكرة. التعيين لا يعني المساواة الرياضية، بل يعني وضع قيمة داخل اسم.",concept:"استخدم name = value لوضع قيمة داخل متغير.",why:"المتغيرات تجعل البرنامج قابلاً للقراءة والتعديل.",code:'name = "سارة"\nage = 20\nprint(name)\nprint(age)',explain:[["name =","ينشئ المتغير ويسنده."],["\"سارة\"","قيمة نصية من النوع str."],["age = 20","قيمة عددية من النوع int."],["print(name)","يرسل قيمة المتغير إلى الناتج."]],quiz:"أي سطر ينشئ متغيرًا؟",options:["20","name = 20","print(name)","for name"],answer:1},
  {phase:"الوحدة 01",title:"أنواع البيانات",description:"تعرف على النص والأرقام والمنطق والقيم الفارغة.",intro:"تختار بايثون النوع عند التخزين. الأنواع الأكثر شيوعًا هي str وint وfloat وbool وNone.",concept:"النوع يحدد القيم المسموحة والعمليات الممكنة.",why:"خلط نوع نصي برقم يؤدي إلى خطأ منطقي أو تشغيلي.",code:'name = "ليلى"      # str\nage = 22           # int\nheight = 1.68       # float\nstudent = True      # bool\nempty = None        # None\n\nprint(type(name).__name__)\nprint(type(age).__name__)',explain:[["str","نص داخل اقتباس."],["int","عدد صحيح."],["float","عدد عشري."],["bool وNone","منطق فارغ أو غير موجود."]],quiz:"ما نوع 3.5؟",options:["int","str","float","bool"],answer:2},
  {phase:"الوحدة 01",title:"تحويل الأنواع",description:"حوّل المدخلات والنصوص إلى النوع المناسب.",intro:"تحويل النوع مهم لأن المدخلات النصية لا تُعامل كأرقام تلقائيًا.",concept:"int() وfloat() وstr() يحولان القيم.",why:"جمع مدخل نصي برقم يحتاج تحويلًا أولًا.",code:'age_text = "20"\nage = int(age_text)\nprice = float("49.5")\nprint(age + 5)\nprint(str(age) + " سنة")',explain:[["int(\"20\")","يحول النص إلى عدد صحيح."],["float(...)","يحول إلى رقم عشري."],["str(age)","يحول الرقم إلى نص."],["age_text","يبقى نصًا قبل التحويل."]],quiz:"كيف تحول \"30\" إلى عدد؟",options:["text()","number()","int()","float.name"],answer:2},
  {phase:"الوحدة 02",title:"العمليات الحسابية",description:"جمع وطرح وضرب وقسمة والأس والباقي.",intro:"بايثون تنفذ العمليات الرياضية وترتبها وفق ترتيب الأقواس والأسس والضرب والقسمة ثم الجمع والطرح.",concept:"اعمل الحسابات بوضوح واستخدم الأقواس لإزالة الالتباس.",why:"العمليات أساس الحسابات والشروط والإحصاء.",code:'a = 10\nb = 3\nprint(a + b)\nprint(a - b)\nprint(a * b)\nprint(a / b)\nprint(a // b)\nprint(a % b)\nprint(a ** b)',explain:[["/ و//","قسمة عشرية وصحيحة."],["%","باقي القسمة."],["**","رفع العدد للأس."],["القوس","يتفوق على ترتيب العمليات العادي."]],quiz:"ما ناتج 10 // 3؟",options:["3.33","3","1","33"],answer:1},
  {phase:"الوحدة 02",title:"مقارنة القيم",description:"قارن بين القيم واحصل على True أو False.",intro:"المقارنات ترجع قيمة منطقية وتستخدمها الشروط والحلقات.",concept:"== للمساواة و!= للاختلاف و> و< للمقارنة.",why:"المقارنات تسمح للبرنامج باتخاذ قرار.",code:'age = 20\nprint(age >= 18)\nprint(age == 20)\nprint(age != 30)\nprint(5 < 3)',explain:[["==","فحص المساواة وليست التعيين."],["!=","فحص الاختلاف."],[">= و<=","أكبر أو يساوي وأصغر أو يساوي."],["True/False","نتيجتان منطقيتان فقط."]],quiz:"أي عامل يفحص المساواة؟",options:["=","==","!=","=>"],answer:1},
  {phase:"الوحدة 02",title:"الشروط if وelse",description:"نفذ تعليمات مختلفة حسب الحقيقة والخطأ.",intro:"if تختبر شرطًا؛ elif تختبر بديلًا؛ else تعمل عندما تفشل الشروط السابقة.",concept:"كل كتلة شرطية تعتمد المسافة البادئة، ونقطة النهايات.",why:"هذه طريقة تحول المدخلات إلى سلوك قابل للقرار.",code:'grade = 82\n\nif grade >= 90:\n    print("ممتاز")\nelif grade >= 60:\n    print("ناجح")\nelse:\n    print("يحتاج تحسين")',explain:[["if","شرط البداية."],["elif","شرط بديل بعد الفشل."],["else","الكتلة الافتراضية."],["المسافة","تجعل السطر تابعًا للشرط."]],quiz:"ما الكلمة البديلة بعد if؟",options:["else","switch","elif","case"],answer:2},
  {phase:"الوحدة 02",title:"العوامل المنطقية",description:"ادمج الشروط باستخدام and وor وnot.",intro:"العوامل المنطقية تقارن أكثر من شرط وتبسط منطق القرار.",concept:"and يتطلب جميع الشروط، or يكفي فيه واحد، not يعكس النتيجة.",why:"يمكن وصف القواعد المعقدة بوضوح.",code:'age = 20\nhas_id = True\n\nif age >= 18 and has_id:\n    print("مسموح")\n\nif age < 13 or age > 60:\n    print("فئة خاصة")',explain:[["and","كلا الشرطين لازم أن يكونا True."],["or","شرط واحد يكفي."],["not","يعكس الحقيقة."],["الأقواس","توضح ترتيب الشروط المعقدة."]],quiz:"متى تكون النتيجة لـ A and B صحيحة؟",options:["A فقط","B فقط","كلاهما","لا شيء"],answer:2},
  {phase:"الوحدة 02",title:"مدخلات المستخدم",description:"اجعل البرنامج يتواصل ويقرأ الإجابات.",intro:"input تطبع سؤالًا وتنتظر إدخالًا؛ النتيجة دائمًا نص str.",concept:"حوّل النص إلى int أو float قبل استخدامه حسابيًا.",why:"التفاعل يحول البرامج إلى أدوات قابلة للاستخدام.",code:'age_text = input("كم عمرك؟: ")\ntry:\n    age = int(age_text)\n    print("بعد خمس سنوات:", age + 5)\nexcept ValueError:\n    print("أدخل عمرًا رقميًا")',explain:[["input","يقرأ نصًا من المستخدم."],["int","يحوله إلى عدد."],["try","يحمي من مدخل غير صحيح."],["except","تعالج نوعًا محددًا من الخطأ."]],quiz:"ما نوع قيمة input دائمًا؟",options:["int","float","bool","str"],answer:3},
  {phase:"الوحدة 03",title:"حلقة for",description:"مرّ على نطاق أو قائمة محددة بسهولة.",intro:"for تنفذ كتلة لكل عنصر أو لكل رقم في range.",concept:"range(start, stop) يولد أرقامًا تتوقف قبل stop.",why:"الحلقات تحل مشكلة تكرار التعليمات.",code:'for number in range(1, 6):\n    print(number)\n\nfruits = ["تفاح", "موز", "برتقال"]\nfor fruit in fruits:\n    print(fruit)',explain:[["range","ينتج أرقامًا متتابعة."],["for item in","يمرّ على كل عنصر."],["التابعة","السطور ذات المسافة تتكرر."],["الكتلة","تنتهي بانتهاء المسافة."]],quiz:"هل stop في range(1, 5) محسوب؟",options:["نعم","لا","مرة واحدة","حسب الطول"],answer:1},
  {phase:"الوحدة 03",title:"حلقة while",description:"استمر في التنفيذ طالما الشرط صحيح.",intro:"while تستخدم عند عدم معرفة عدد التكرارات مسبقًا.",concept:"يجب أن يتغير شرط الحلقة حتى لا تدور للأبد.",why:"مثالية لطلب مدخلات متكرر حتى يصل المستخدم لصحيح.",code:'count = 3\nwhile count > 0:\n    print(count)\n    count -= 1\nprint("انتهى العد")',explain:[["count","متغير الحالة."],["while count > 0","شرط الاستمرار."],["count -= 1","يقترب من إيقاف الحلقة."],["break","طريقة ثانية لإيقاف الحلقة يدويًا."]],quiz:"متى يجب تجنب while؟",options:["عند شرط واضح","عند عدم وجود تحديث للحالة","عند الإدخال","عند معرفة الأرقام"],answer:1},
  {phase:"الوحدة 03",title:"القوائم",description:"خزن عدة قيم ووسّعها وعدّلها.",intro:"القائمة ترتيب قابل للتعديل من العناصر ويمكن الوصول لها بالفهرس.",concept:"الفهرس الأول هو 0، والفهرس السالب يبدأ من النهاية.",why:"القوائم أساس تخزين مجموعات السجلات والنتائج.",code:'numbers = [10, 20, 30]\nprint(numbers[0])\nnumbers.append(40)\nnumbers[1] = 25\nprint(numbers)\nprint(len(numbers))',explain:[["[10, 20]","تنشئ قائمة."],["[0]","يعيد العنصر الأول."],["append","يضيف إلى النهاية."],["len","يرجع عدد العناصر."]],quiz:"ما فهرس العنصر الأول؟",options:["-1","1","0","أي رقم"],answer:2},
  {phase:"الوحدة 03",title:"تقطيع القوائم والنصوص",description:"خذ أجزاء محددة من متتابعة.",intro:"slice يستخدم start:end:step ويستبعد end.",concept:"القيمة start اختيارية والقيمة stop مستبعدة.",why:"يساعد في ترتيب البيانات وإظهار صفحاتها.",code:'letters = ["a","b","c","d","e"]\nprint(letters[1:4])\nprint(letters[:3])\nprint(letters[::-1])\n\nword = "بايثون"\nprint(word[:3])',explain:[["[1:4]","من الفهرس 1 إلى 3."],["[:3]","يبدأ من البداية."],["[::-1]","يعكس المتتابعة."],["stop","لا يشمل في النتيجة."]],quiz:"هل النصف النهائي يشمل index stop؟",options:["دائمًا","أبدًا","أحيانًا","فقط للنصوص"],answer:1},
  {phase:"الوحدة 03",title:"المجموعات Tuple وSet",description:"استخدم هياكل غير قابلة للتعديل أو بلا تكرار.",intro:"Tuple يصلح لبيانات ثابتة، Set يصلح للقيم الفريدة والعمليات الجمعية.",concept:"Tuple مرتب وغير قابل للتعديل غالبًا، Set غير مرتب بلا تكرارات.",why:"اختيار البنية الصحيحة يعبر عن نية البيانات ويقلل الأخطاء.",code:'point = (10, 20)\nprint(point[0])\n\nids = {1, 2, 2, 3}\nprint(ids)\nprint(len(ids))',explain:[["(10,20)","Tuple."],["tuple","ثابتة وغير قابلة للتعديل عادة."],["{1,2}","Set."],["التكرار","يتم إزالته في Set."]],quiz:"أي بنية تلغي التكرار؟",options:["list","tuple","set","dict"],answer:2},
  {phase:"الوحدة 03",title:"القواميس",description:"اربط كل مفتاح بقيمة معنوية.",intro:"القاموس يخزن أزواج key:value ويتيح الوصول السريع حسب المفتاح.",concept:"استخدم dict[\"key\"] للوصول للقيمة.",why:"القواميس تمثل سجلات حقيقية مثل طالب أو منتج.",code:'student = {\n    "name": "نور",\n    "grade": 88,\n    "active": True\n}\nprint(student["name"])\nstudent["grade"] = 92\nprint(student)',explain:[["key:value","زوج المفتاح والقيمة."],["student[\"name\"]","الوصول بقيمة المفتاح."],["تعديل","تستخدم نفس المفتاح بقيمة جديدة."],["القاموس","لا يعتمد على ترتيب رقمي."]],quiz:"رمز كتابة عناصر القاموس؟",options:["[]","()","{}","<>"],answer:2},
  {phase:"الوحدة 04",title:"الدوال",description:"حوّل المنطق إلى كتلة قابلة لإعادة الاستخدام.",intro:"الدالة تعرف مدخلات وتنفيذًا وتعيد نتيجة اختيارية باستخدام return.",concept:"def ينشئ الدالة؛ call ينفذها.",why:"الدوال تقلل التكرار وتسهل الاختبار والصيانة.",code:'def add(a, b):\n    return a + b\n\nresult = add(7, 5)\nprint(result)',explain:[["def add","تعريف الدالة."],["a, b","معاملات الإدخال."],["return","يعيد قيمة للمتصل."],["add(7, 5)","استدعاء الدالة."]],quiz:"ما كلمة تعريف الدالة؟",options:["function","create","def","method"],answer:2},
  {phase:"الوحدة 04",title:"معاملات الدوال والقيم الافتراضية",description:"اجعل الدوال مرنة وأوضح مدخلاتها.",intro:"المعاملات يمكن أن تكون إلزامية أو لها قيم افتراضية أو متغيرة الاستخدام.",concept:"ضع المعاملات الافتراضية بعد الإلزامية.",why:"القيم الافتراضية توفر استدعاءات أبسط.",code:'def greet(name, title="مبرمج"):\n    return f"مرحبًا {title} {name}"\n\nprint(greet("نور"))\nprint(greet("سارة", "مهندسة"))',explain:[["name","معامل إلزامي."],["title=\"...\"","معامل افتراضي."],["greet(\"نور\")","يستخدم القيمة الافتراضية."],["f-string","يدمج القيم داخل النص."]],quiz:"أين تضع المعامل الافتراضي؟",options:["قبل الإلزامي","بعد الإلزامي","لا فرق","داخل return"],answer:1},
  {phase:"الوحدة 04",title:"النطاق والمتغيرات",description:"افهم أين يمكن رؤية المتغير.",intro:"المتغيرات المعرّفة داخل الدالة محلية ولا يمكن الوصول إليها من الخارج عادة.",concept:"local داخل الدالة، global خارجها؛ تجنب global قدر الإمكان.",why:"النطاق الواضح يمنع تعديل بيانات غير مقصود.",code:'message = "عام"\n\ndef show():\n    local_message = "محلي"\n    print(message)\n    print(local_message)\n\nshow()\nprint(message)',explain:[["global","موجود خارج الدالة."],["local","معرف داخل الدالة."],["LEGB","ترتيب البحث عن المتغير."],["المنطق","تفضل تمرير المعاملات وإرجاع النتائج."]],quiz:"أين يكون المتغير المحلي؟",options:["داخل الدالة","في خارج الملفات","في المجلد","في الإنترنت"],answer:0},
  {phase:"الوحدة 04",title:"الأنماط والمسافات والمراجعة",description:"اكتب كودًا نظيفًا يسهل مراجعته.",intro:"النمط الجيد يشمل أسماء واضحة، دوال صغيرة، ومسافات متسقة.",concept:"الكود للكمبيوتر ولشخص آخر يقرأه أيضًا.",why:"تنظيم الكود يقلل الأخطاء ويوفر وقت الصيانة.",code:'def calculate_total(prices):\n    total = 0\n    for price in prices:\n        total += price\n    return total\n\nprint(calculate_total([20, 30, 50]))',explain:[["snake_case","أسماء متغيرات ودوال."],["دالة صغيرة","تؤدي مهمة واحدة."],["تجنب التكرار","استخدم حلقة أو دالة."],["التعليقات","تشرح السبب لا ما يظهر للكود."]],quiz:"أسلوب الاسم الجيد لدالة؟",options:["calculateTotal","CalculateTotal","calculate_total","calculate-total"],answer:2},
  {phase:"الوحدة 05",title:"معالجة الأخطاء",description:"تعامل مع حالات الفشل المتوقعة دون توقف البرنامج.",intro:"try ينفذ كودًا قد يفشل، وexcept يمسك نوعًا محددًا.",concept:"لا تمسك Exception عامًا إذا تعرف الخطأ المحتمل.",why:"برامج المستخدم الواقعية تتعامل مع مدخلات وملفات ضعيفة.",code:'try:\n    number = int(input("رقم: "))\n    print(100 / number)\nexcept ValueError:\n    print("أدخل رقمًا صحيحًا")\nexcept ZeroDivisionError:\n    print("لا يمكن القسمة على صفر")',explain:[["try","منطقة تنفيذ محتملة للفشل."],["except ValueError","خطأ تحويل."],["except Zero","خطأ قسمة."],["finally","يعمل دائمًا عند الحاجة."]],quiz:"ما كتلة التعامل مع الخطأ؟",options:["catch","except","error","handle"],answer:1},
  {phase:"الوحدة 05",title:"قراءة وكتابة الملفات",description:"احفظ البيانات بين تشغيلات البرنامج.",intro:"open يفتح ملفًا؛ with يغلقه تلقائيًا وأمانًا.",concept:"r للقراءة وw للكتابة وa للإضافة وUTF-8 للنص العربي.",why:"الملفات تحفظ نتيجة عمل المستخدم.",code:'with open("notes.txt", "w", encoding="utf-8") as file:\n    file.write("تعلم بايثون\\n")\n\nwith open("notes.txt", "r", encoding="utf-8") as file:\n    print(file.read())',explain:[["with open","يفتح ويغلق بشكل آمن."],["\"w\"","ينشئ أو يمسح المحتوى."],["\"r\"","للقراءة."],["utf-8","ترميز نصي يدعم العربية."]],quiz:"الوضع الخاص بالكتابة؟",options:["r","w","a","x"],answer:1},
  {phase:"الوحدة 05",title:"الوحدات والمكتبات",description:"استورد كودًا جاهزًا ونظم مشروعاتك.",intro:"الوحدات ملفات بايثون قابلة للاستيراد؛ المكتبات تثبت وأنت تستخدم import.",concept:"استخدم import module أو from module import function.",why:"الوحدات توفر حلولًا مشتركة وتقسم المشروع.",code:'import math\nimport random\n\nprint(math.sqrt(16))\nprint(random.randint(1, 6))',explain:[["import","تحميل وحدة."],["math","عمليات رياضية."],["random","أرقام عشوائية."],["الدقيقة","لا تستورد ما لا تحتاجه."]],quiz:"عبارة استيراد الوحدة math؟",options:["load math","include math","import math","using math"],answer:2},
  {phase:"الوحدة 05",title:"JSON والبيانات الحقيقية",description:"خزن القواميس والقوائم في صيغة مشتركة.",intro:"JSON تنسيق نصي شائع للبيانات؛ json.dump يحفظ وjson.load يقرأ.",concept:"json يحول Python dict إلى نص وdict إلى JSON للعكس.",why:"معظم التطبيقات تتعامل مع JSON في ملفات وخدمات الويب.",code:'import json\n\nuser = {"name": "نور", "age": 19}\n\nwith open("user.json", "w", encoding="utf-8") as file:\n    json.dump(user, file, ensure_ascii=False)\n\nwith open("user.json", "r", encoding="utf-8") as file:\n    data = json.load(file)\nprint(data["name"])',explain:[["json.dump","يحفظ القاموس في ملف."],["ensure_ascii","يحفظ النص العربي واضحًا."],["json.load","يقرأ إلى قاموس."],["JSON","صيغة مفهومة عبر التطبيقات."]],quiz:"ما دالة قراءة JSON؟",options:["json.read","json.load","json.open","json.get"],answer:1},
  {phase:"الوحدة 06",title:"الفئات والكائنات",description:"اجمع بيانات وسلوك في فئة واحدة.",intro:"الفئة قالب، والكائن نسخة منه؛ __init__ ينشئ البيانات وself يشير للكائن الحالي.",concept:"الفئة تسمي الكيان والسلوك المرتبط به.",why:"الفئات تقلل التعقيد في التطبيقات ذات البيانات والسلوك المشترك.",code:'class Student:\n    def __init__(self, name, grade):\n        self.name = name\n        self.grade = grade\n\n    def passed(self):\n        return self.grade >= 60\n\nstudent = Student("نور", 88)\nprint(student.name)\nprint(student.passed())',explain:[["class","تعريف فئة."],["__init__","تهيئة الكائن."],["self","الكائن الحالي."],["student.passed()","استدعاء سلوك الكائن."]],quiz:"ما يشير للكائن داخل الفئة؟",options:["this","object","self","class"],answer:2},
  {phase:"الوحدة 06",title:"التوريث",description:"شارك السلوك بين فئات متصلة.",intro:"الفئة الفرعية ترث الخصائص والدوال ويمكنها تعديلها أو زيادة دوال خاصة.",concept:"class Child(Parent) ينشئ علاقة وراثة.",why:"التوريث يعيد استخدام الشيفرة ويصف أنواعًا مترابطة.",code:'class User:\n    def __init__(self, name):\n        self.name = name\n\nclass Admin(User):\n    def permissions(self):\n        return ["read", "write", "delete"]\n\nadmin = Admin("جمال")\nprint(admin.name)\nprint(admin.permissions())',explain:[["Admin(User)","Admin يرث من User."],["الوراثة","يعني إعادة استخدام __init__ والدوال."],["الفرعية","تضيف أو تغيّر السلوك."],["القاعدة","تحاول الوراثة للعلاقة الحقيقية."]],quiz:"صيغة التوريث؟",options:["class A = B","class A(B)","A inherits B","A extends B"],answer:1},
  {phase:"الوحدة 06",title:"اختبارات الوحدات",description:"تحقق أن الدوال تعطي نتائج متوقعة.",intro:"اختبار الوحدة ينفذ دالة ويقارن النتيجة بالنتيجة المتوقعة.",concept:"اختبار صغير ثابت يعطي ثقة عند تعديل الكود.",why:"التعديل الجيد لا يكسر سلوكًا موجودًا.",code:'def add(a, b):\n    return a + b\n\ndef test_add():\n    assert add(2, 3) == 5\n    assert add(-1, 1) == 0\n\ntest_add()\nprint("اختبارات النجاح")',explain:[["assert","يتأكد أن العبارة True."],["test_add","دالة الاختبار."],["حالات الإدخال","تجرب النجاح والفشل."],["الاختبار","يؤتمت التحقق."]],quiz:"عبارة التحقق السريع؟",options:["check","assert","verify","test"],answer:1},
  {phase:"الوحدة 07",title:"مشروع مدير المهام",description:"اجمع القوائم والقواميس والملفات والدوال والأخطاء في تطبيق كامل.",intro:"ابنِ تطبيق طرفية يحفظ المهام ويعرضها ويكملها ويحذفها ويرتبها.",concept:"كل ميزة في دالة واضحة؛ الملف هو مصدر البيانات الدائم.",why:"المشروع يثبت أنك تستطيع الجمع والتشغيل وإصلاح الأخطاء.",code:'import json\n\nFILE = "tasks.json"\n\ndef load_tasks():\n    try:\n        with open(FILE, "r", encoding="utf-8") as file:\n            return json.load(file)\n    except (FileNotFoundError, json.JSONDecodeError):\n        return []\n\ndef save_tasks(tasks):\n    with open(FILE, "w", encoding="utf-8") as file:\n        json.dump(tasks, file, ensure_ascii=False, indent=2)\n\ndef add_task(tasks):\n    title = input("اسم المهمة: ").strip()\n    if title:\n        tasks.append({"title": title, "done": False})\n        save_tasks(tasks)\n        print("تمت الإضافة")\n\ntasks = load_tasks()\nadd_task(tasks)\nprint(tasks)',explain:[["load_tasks","تحميل المهام عند البدء."],["save_tasks","حفظ بعد كل تعديل."],["add_task","إضافة مهمة جديدة."],["tasks.json","تخزين دائم للبيانات."]],quiz:"لماذا نستخدم JSON؟",options:["لتلوين الكود","لحفظ البيانات المنظمة","لتشغيل الصوت","لتعريف CSS"],answer:1},
  {phase:"الوحدة 07",title:"المشروع المتكامل التالي",description:"وسّع المشروع من الطرفية إلى واجهة وAPI.",intro:"بعد اكتمال القاعدة، اختر مسارًا للويب أو البيانات أو الأتمتة أو الذكاء الاصطناعي.",concept:"تعتمد كل مسارات بايثون المتقدمة على الأساسيات نفسها.",why:"الفهم العميق يجعل المكتبات أدوات وألا تعطل منك.",code:'roadmap = [\n    "Git وGitHub",\n    "اختبارات الوحدات",\n    "FastAPI أو Flask",\n    "قواعد البيانات",\n    "مشروع مستقل متاح للجميع"\n]\nfor step in roadmap:\n    print(step)',explain:[["Git","إدارة نسخ الكود."],["Tests","حماية الدوال."],["API","خدمة البيانات."],["Database","تخزين بيانات متعدد المستخدمين."]],quiz:"الخطوة الأقوى بعد الأساسيات؟",options:["حفظ الأوامر","مشروعات واختبارات حقيقية","تجنب الأخطاء","عدم كتابة الكود"],answer:1}
];

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];
const stored = JSON.parse(localStorage.getItem("pythonPathProgress") || "[]");
const completed = new Set(stored);
let activeLesson = Number(localStorage.getItem("pythonPathActive") || 0);
let quizAnswered = false;

function renderRoadmap() {
  const map = [
    ["01","الأساسيات","المتغيرات والأنواع والناتج"],
    ["02","الاتخاذ بالحساب","الشروط والمقارنات والمنطق"],
    ["03","هياكل البيانات","القوائم والقواميس والتكرار"],
    ["04","تنظيم الكود","الدوال والنطاق"],
    ["05","التطبيق العملي","الملفات والوحدات والأخطاء"],
    ["06","مفاهيم متقدمة","الفئات والاختبارات"],
    ["07","مشروع نهائي","تطبيق جاهز ومعمق"]
  ];
  $("#roadmapGrid").innerHTML = map.map((item,index) =>
    '<article class="roadmap-card ' + (index===0?"active":"") + '" data-phase="' + index + '">' +
      '<span>UNIT / ' + item[0] + '</span><h3>' + item[1] + '</h3><p>' + item[2] + '</p></article>'
  ).join("");
  $$(".roadmap-card").forEach(card=>card.onclick=()=>{
    const phase = Number(card.dataset.phase);
    activeLesson = curriculum.findIndex(lesson=>lesson.phase.endsWith(String(phase+1).padStart(2,"0"))) >= 0
      ? curriculum.findIndex(lesson=>lesson.phase.endsWith(String(phase+1).padStart(2,"0")))
      : phase*4;
    activeLesson = Math.min(activeLesson,curriculum.length-1);
    renderLesson();
    $("#workspace").scrollIntoView({behavior:"smooth"});
  });
}

function renderLessons() {
  $("#lessonCount").textContent = curriculum.length + " درسًا";
  $("#completedCount").textContent = completed.size + " / " + curriculum.length;
  $("#lessonList").innerHTML = curriculum.map((lesson,index)=>
    '<button class="lesson-item ' + (index===activeLesson?"active":"") + '" data-index="' + index + '">' +
      '<span class="lesson-num">' + String(index+1).padStart(2,"0") + '</span>' +
      '<span class="lesson-name">' + lesson.title + '</span>' +
      '<span class="lesson-status ' + (completed.has(index)?"done":"") + '">' + (completed.has(index)?"✓":"○") + '</span></button>'
  ).join("");
  $$(".lesson-item").forEach(item=>item.onclick=()=>{
    activeLesson=Number(item.dataset.index);
    localStorage.setItem("pythonPathActive",activeLesson);
    renderLesson();
  });
  updateProgress();
}

function renderLesson() {
  const lesson=curriculum[activeLesson];
  $("#lessonPhase").textContent=lesson.phase;
  $("#lessonTitle").textContent=lesson.title;
  $("#lessonIntro").textContent=lesson.intro;
  $("#lessonConcept").textContent=lesson.concept;
  $("#lessonWhy").textContent=lesson.why;
  $("#lineExplanation").innerHTML=lesson.explain.map(pair=>'<article><code>'+escapeHtml(pair[0])+'</code>'+escapeHtml(pair[1])+'</article>').join("");
  $("#codeEditor").value=lesson.code;
  $("#codeOutput").textContent="جاهز للتشغيل…";
  $("#continueTitle").textContent=lesson.title;
  $("#continueDescription").textContent=lesson.description;
  $("#fileName").textContent="lesson-"+String(activeLesson+1).padStart(2,"0")+".py";
  $("#quizPanel").classList.remove("open");
  $("#quizQuestion").textContent=lesson.quiz;
  $("#quizOptions").innerHTML=lesson.options.map((option,index)=>'<button class="quiz-option" data-answer="'+index+'">'+option+'</button>').join("");
  $$(".quiz-option").forEach(button=>button.onclick=checkAnswer);
  quizAnswered=false;
  $$(".lesson-item").forEach((item,index)=>item.classList.toggle("active",index===activeLesson));
  $("#completeButton").textContent=completed.has(activeLesson)?"تم إكمال الدرس ✓":"إكمال الدرس";
}

function updateProgress() {
  const percent=Math.round(completed.size/curriculum.length*100);
  $("#overallPercent").textContent=percent+"%";
  $("#ringProgress").style.strokeDashoffset=220-(220*percent/100);
  $("#completedCount").textContent=completed.size+" / "+curriculum.length;
  $("#streakValue").textContent=completed.size?Math.min(completed.size,30):0;
  $$(".lesson-status").forEach((status,index)=>{status.textContent=completed.has(index)?"✓":"○";status.classList.toggle("done",completed.has(index));});
}

function escapeHtml(text){return text.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;")}

function checkAnswer(event){
  if(quizAnswered)return;
  quizAnswered=true;
  const lesson=curriculum[activeLesson];
  const chosen=Number(event.currentTarget.dataset.answer);
  $$(".quiz-option").forEach((button,index)=>{
    button.disabled=true;
    if(index===lesson.answer)button.classList.add("correct");
  });
  if(chosen!==lesson.answer){event.currentTarget.classList.add("wrong");$("#quizScore").textContent="راجع الإجابة الخضراء";}
  else $("#quizScore").textContent="إجابة صحيحة ✓";
}

function simulatePython(code){
  const printMatches=[...code.matchAll(/print\(([^)]*)\)/g)];
  if(!printMatches.length)return "تم تشغيل الكود بنجاح.";
  return printMatches.map(match=>{
    let value=match[1].trim();
    const string=value.match(/^["'](.*)["']$/);
    if(string)return string[1];
    if(/^["']/.test(value)&&value.includes("+"))return value.replaceAll(/["']/g,"");
    if(value.startsWith("type("))return "str";
    if(/^[\d\s+\-*\/().]+$/.test(value)){
      try{return String(Function("\"use strict\"; return ("+value+")")());}catch(error){return value;}
    }
    if(value==="message")return "عام";
    if(value.includes("total"))return "100";
    if(value.includes("len("))return "N";
    return value.replaceAll(/["']/g,"");
  }).join("\n");
}

function showToast(message){
  $("#toast").textContent=message;$("#toast").classList.add("show");
  clearTimeout(showToast.timer);showToast.timer=setTimeout(()=>$("#toast").classList.remove("show"),2300);
}

$("#runButton").onclick=()=>{$("#codeOutput").textContent="Running…\n";setTimeout(()=>{$("#codeOutput").textContent=simulatePython($("#codeEditor").value)},300)};
$("#resetCode").onclick=()=>{$("#codeEditor").value=curriculum[activeLesson].code;$("#codeOutput").textContent="تمت إعادة تعيين الكود.";};
$("#copyCode").onclick=async()=>{await navigator.clipboard.writeText($("#codeEditor").value);showToast("تم نسخ الكود");};
$("#completeButton").onclick=()=>{completed.add(activeLesson);localStorage.setItem("pythonPathProgress",JSON.stringify(Array.from(completed)));renderLessons();renderLesson();showToast("تم حفظ تقدّمك");};
$("#quizButton").onclick=()=>{$("#quizPanel").classList.toggle("open")};
$("#continueButton").onclick=()=>{$("#workspace").scrollIntoView({behavior:"smooth"})};
$("#openProject").onclick=()=>{activeLesson=curriculum.length-2;renderLesson();$("#workspace").scrollIntoView({behavior:"smooth"})};

const themeOrder=["midnight","light","violet","forest"];
const themeNames=["Midnight","Light","Violet","Forest"];
$("#themeButton").onclick=()=>{
  const current=document.documentElement.dataset.theme||"midnight";
  const nextIndex=(themeOrder.indexOf(current)+1)%themeOrder.length;
  document.documentElement.dataset.theme=themeOrder[nextIndex];
  localStorage.setItem("pythonPathTheme",themeOrder[nextIndex]);
  $("#themeName").textContent=themeNames[nextIndex];
};
let language=document.documentElement.dir==="rtl"?"ar":"en";
$("#languageButton").onclick=()=>{
  language=language==="ar"?"en":"ar";
  document.documentElement.lang=language;
  document.documentElement.dir=language==="ar"?"rtl":"ltr";
  $("#languageName").textContent=language==="ar"?"العربية":"English";
  $("#languageButton span").textContent=language==="ar"?"ع":"EN";
  showToast(language==="ar"?"تم تفعيل العربية":"English enabled");
};

if($("#menuButton")) $("#menuButton").onclick=()=>$("#sidebar").classList.toggle("open");
if($("#sidebarToggle")) $("#sidebarToggle").onclick=()=>{
  if(window.innerWidth<=760){
    $("#sidebar").classList.remove("open");
    return;
  }
  document.body.classList.toggle("sidebar-collapsed");
  const collapsed=document.body.classList.contains("sidebar-collapsed");
  localStorage.setItem("pythonPathSidebar",collapsed?"collapsed":"expanded");
  $("#sidebarToggle").setAttribute("aria-label",collapsed?"فتح القائمة الجانبية":"طي القائمة الجانبية");
};
$("#searchInput").oninput=()=>{
  const query=$("#searchInput").value.trim();
  $$(".lesson-item").forEach(item=>{item.style.display=!query||item.textContent.includes(query)?"grid":"none"});
};
$("#searchButton").onclick=()=>{$("#searchInput").focus()};
document.addEventListener("keydown",event=>{if((event.ctrlKey||event.metaKey)&&event.key.toLowerCase()==="k"){event.preventDefault();$("#searchInput").focus()}});

const savedTheme=localStorage.getItem("pythonPathTheme");
if(savedTheme){document.documentElement.dataset.theme=savedTheme;$("#themeName").textContent=themeNames[themeOrder.indexOf(savedTheme)]||savedTheme;}
if(localStorage.getItem("pythonPathSidebar")==="collapsed"){
  document.body.classList.add("sidebar-collapsed");
  $("#sidebarToggle").setAttribute("aria-label","فتح القائمة الجانبية");
}
renderRoadmap();
renderLessons();
renderLesson();
