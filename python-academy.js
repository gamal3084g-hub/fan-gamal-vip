const lessons = [
  {
    title: "تعرف على بايثون",
    duration: "12 دقيقة",
    intro: "بايثون لغة سهلة القراءة تُستخدم في البرمجة الكلية، علم البيانات، الذكاء الاصطناعي، والأتمتة.",
    concept: "البرنامج مجموعة تعليمات تُنفّذ بالترتيب من أعلى إلى أسفل.",
    why: "نبدأ بـ print لأنها تعطيك نتيجة مرئية فورًا وتوضح أن الكود يعمل.",
    steps: ["اكتب الكود داخل المحرر.", "ضع النص بين علامتي اقتباس.", "شغّل السطر لترى الناتج.", "غيّر النص وشغّل الكود مرة أخرى."],
    exercise: "اطبع اسمك ومدينتك وحلمك في ثلاثة أسطر منفصلة.",
    code: 'print("مرحبًا بك في عالم بايثون!")\nprint("سنتعلم الكثير معًا 🐍")',
    quiz: "ما الدالة المستخدمة لطباعة نص على الشاشة?",
    options: ["print()", "echo()", "input()", "write()"],
    answer: 0
  },
  {
    title: "المتغيرات وأنواع البيانات",
    duration: "18 دقيقة",
    intro: "المتغيرات تحفظ القيم. بايثون يحدّد نوعها تلقائيًا وفق القيمة المخزّنة.",
    concept: "الاسم قبل = هو المتغير والقيمة بعده هي ما يحفظه المتغير.",
    why: "تستخدم المتغيرات لتخزين البيانات وإعادة استخدامها دون تكرارها.",
    steps: ["اختر اسمًا واضحًا.", "ضع علامة =.", "ضع القيمة على اليمين.", "اطبع المتغير من دون وضع اسمه داخل اقتباس."],
    exercise: "أنشئ متغيرًا لاسمك وعمر عال ودرجة عال، ثم اطبعهم.",
    code: 'name = "ليلى"\nage = 22\nheight = 1.68\nis_student = True\n\nprint(name, age, height, is_student)',
    quiz: "أي رمز يُستخدم لتخزين نص؟",
    options: ["True", '"نص"', "42", "[]"],
    answer: 1
  },
  {
    title: "عمليات الحساب والمقارنة",
    duration: "20 دقيقة",
    intro: "تنفّذ بايثون العمليات الرياضية والمقارنات لترتّب القيم واتخاذ القرارات.",
    concept: "+ للجمع، - للطرح، * للضرب، / للقسمة العشرية، // للقسمة الصحيحة، % للباقي، و** للأس.",
    why: "العمليات تحوّل القيم إلى نتائج مفيدة، والمقارنات تعطي True أو False.",
    steps: ["افهم نوع كل قيمة.", "اتبع ترتيب الأقواس والأسس ثم الضرب والقسمة.", "قارن بعلامات مثل > و==.", "احفظ النتيجة في متغير عند الحاجة لاحقًا."],
    exercise: "احسب مساحة مستطيل من الطول والعرض وتحقق هل المساحة أكبر من 100.",
    code: 'a = 10\nb = 3\nprint(a + b)\nprint(a * b)\nprint(a > b)',
    quiz: "ما ناتج التعبير 7 // 2؟",
    options: ["3.5", "3", "1", "14"],
    answer: 1
  },
  {
    title: "الشروط واتخاذ القرار",
    duration: "24 دقيقة",
    intro: "عبارات if وelse تسمح لتنفيذ أجزاء مختلفة من الكود بناءً على شروط حقيقية.",
    concept: "if ينفّذ كتلة إذا كان الشرط True، وelif يختبر شرطًا آخر، وelse ينفّذ إذا فشلت الشروط السابقة.",
    why: "البرامج الواقعية تحتاج اتخاذ قرارات مثل قبول درجة أو رفض مدخل.",
    steps: ["اكتب الشرط بعد if.", "ضع نقطتين في نهاية السطر.", "اضبط المسافات البادئة للكتلة.", "رتّب الشروط من الأكثر تحديدًا إلى الأقل."],
    exercise: "أدخل درجة من 0 إلى 100 واطبع: ممتاز، جيد، مقبول، أو يحتاج تحسين.",
    code: 'score = 82\n\nif score >= 90:\n    print("ممتاز")\nelif score >= 60:\n    print("ناجح")\nelse:\n    print("حاول مرة أخرى")',
    quiz: "أي كلمة تبدأ الشرط البديل بعد if؟",
    options: ["else if", "elseif", "elif", "switch"],
    answer: 2
  },
  {
    title: "الحلقات التكرارية",
    duration: "26 دقيقة",
    intro: "الحلقات تنفّذ مجموعة تعليمات عدة مرات بدل تكرار الكود يدويًا.",
    concept: "for مناسبة عند المرور على مجموعة أو عدد معروف؛ while تستمر طالما الشرط True.",
    why: "الحلقات تختصر عشرات الأسطر وتسمح بمعالجة كميات غير معروفة.",
    steps: ["حدّد التعليمات المطلوب تكرارها.", "اختر for للمدى أو while للشرط.", "تأكد أن while يتغيّر نحو الإيقاف.", "راقب المسافات البادئة."],
    exercise: "اطبع الأرقام الزوجية من 2 إلى 20، ثم اطبع مجموعها.",
    code: 'for number in range(1, 6):\n    print(number)\n\ncount = 3\nwhile count > 0:\n    print("باقي:", count)\n    count -= 1',
    quiz: "أي حلقة مناسبة عند معرفة عدد التكرارات مسبقًا؟",
    options: ["while", "for", "if", "def"],
    answer: 1
  },
  {
    title: "القوائم والمجموعات",
    duration: "25 دقيقة",
    intro: "القوائم تخزن عدة قيم في ترتيب واحد ويمكن تعديلها وإجراء عمليات عليها بسهولة.",
    concept: "القائمة قابلة للتعديل، ويبدأ فهرسها من الصفر.",
    why: "القوائم تصلح لأسماء ودرجات ومنتجات والبيانات التي يتغير عددها.",
    steps: ["ضع العناصر بين [] مفصولة بفواصل.", "الوصول للعنصر يستخدم الرقم.", "append يضيف عنصرًا للنهاية.", "len يرجع عدد العناصر."],
    exercise: "أنشئ قائمة درجات، أضف درجة، احذف الأسوأ، ثم اطبع المتوسط.",
    code: 'numbers = [10, 20, 30, 40]\nprint(numbers[0])\nnumbers.append(50)\nprint(numbers)',
    quiz: "ما فهرس العنصر الأول في قائمة بايثون؟",
    options: ["1", "-1", "0", "أي فهرس"],
    answer: 2
  },
  {
    title: "القواميس",
    duration: "22 دقيقة",
    intro: "القاموس يربط مفاتيح بأحجام مختلفة ويستخدم للوصول السريع للبيانات المعنوية.",
    concept: "كل عنصر يتكون من key ومقابلته value.",
    why: "القواميس مناسبة للبيانات ذات العلاقات: طالب ودرجاته، أو منتج وسعره.",
    steps: ["استخدم أقواسًا {}.", "افصل المفتاح عن القيمة بعلامة :.", "افصل العناصر بفواصل.", "الوصول يكون student['name']."],
    exercise: "أنشئ قاموسًا لمنتج وسعره ومخزونه، ثم عدّل المخزون وأضف خصمًا.",
    code: 'student = {\n    "name": "أحمد",\n    "age": 19,\n    "level": "مبتدئ"\n}\nprint(student["name"])',
    quiz: "بأي رموز تُكتب عناصر القاموس؟",
    options: ["()", "[]", "{}", "<>"],
    answer: 2
  },
  {
    title: "الدوال",
    duration: "28 دقيقة",
    intro: "الدالة حزمة تعليمات قابلة لإعادة الاستخدام وتحسّن تنظيم البرنامج.",
    concept: "def يعرف الدالة، والأقواس تستقبل المعاملات، وreturn يعيد النتيجة.",
    why: "الدوال تقلل التكرار وتقسم البرنامج إلى أجزاء سهلة الفهم والاختبار.",
    steps: ["اختر اسم فعل واضح.", "عرّف المعاملات المطلوبة.", "نفّذ المنطق داخل الدالة.", "استخدم return للقيمة لا print للمنطق الداخلي."],
    exercise: "أنشئ دالة تحسب فواتير الخصم ودالة تصنف مستوى الطالب.",
    code: 'def add(a, b):\n    return a + b\n\nresult = add(7, 5)\nprint("النتيجة:", result)',
    quiz: "أي كلمة تنشئ دالة في بايثون؟",
    options: ["function", "func", "def", "create"],
    answer: 2
  },
  {
    title: "المعاملات والوحدات",
    duration: "19 دقيقة",
    intro: "الوحدات تزودك بأدوات جاهزة، مثل الرياضيات والتواريخ والأرقام العشوائية.",
    concept: "الوحدة ملف كود جاهز. import module يجعلها متاحة.",
    why: "الوحدات تمنع إعادة اختراع حلول مشتركة وتحافظ على التنظيم.",
    steps: ["حدد الميزة المطلوبة.", "استورد الوحدة في بداية الملف.", "استخدم الوحدة والجزء بنقطة.", "اقرأ المعاملات في الوثائق."],
    exercise: "أنشئ رقمًا عشوائيًا بين 1 و6 واحسب الجذر التربيعي لعدد.",
    code: 'import math\nimport random\n\nprint(math.sqrt(16))\nprint(random.randint(1, 10))',
    quiz: "ما عبارة استيراد وحدة باسم math؟",
    options: ["import math", "load math", "include math", "using math"],
    answer: 0
  },
  {
    title: "التعامل مع الملفات",
    duration: "24 دقيقة",
    intro: "يمكن لبايثون قراءة وكتابة الملفات النصية بأمان باستخدام عبارات السياق.",
    concept: "r للقراءة، w للكتابة الجديدة، وa للإضافة. encoding='utf-8' يحافظ على العربية.",
    why: "الملفات تتيح بقاء البيانات بعد إغلاق البرنامج.",
    steps: ["افتح الملف داخل with.", "اختر الوضع الصحيح.", "نفذ القراءة أو الكتابة.", "مع with يغلق الملف تلقائيًا."],
    exercise: "اكتب ثلاث مهام في ملف ثم اقرأه وأظهر المهام المرقمة.",
    code: 'with open("notes.txt", "w", encoding="utf-8") as file:\n    file.write("تعلم بايثون ممتع!")\n\nwith open("notes.txt", "r", encoding="utf-8") as file:\n    print(file.read())',
    quiz: "ما وضع فتح ملف للكتابة؟",
    options: ['"r"', '"w"', '"d"', '"x"'],
    answer: 1
  },
  {
    title: "معالجة الأخطاء",
    duration: "23 دقيقة",
    intro: "try وexcept تجعل برنامجك يتعامل مع الأخطاء المتوقعة بدل توقفه فجأة.",
    concept: "try يحتوي الكود الذي قد يفشل، وexcept يمسك نوعًا محددًا من الخطأ.",
    why: "مدخلات المستخدم والملفات قد تفشل؛ البرامج الجيدة تتوقع ذلك.",
    steps: ["ضع الكود الخطير في try.", "أضف except لنوع الخطأ.", "أظهر رسالة مفيدة.", "لا تستخدم except واسعًا للإخفاء."],
    exercise: "اجعل الحاسبة لا تتوقف عند إدخال نص أو القسمة على صفر.",
    code: 'try:\n    number = int(input("ادخل رقمًا: "))\n    print(100 / number)\nexcept ValueError:\n    print("هذا ليس رقمًا صحيحًا")\nexcept ZeroDivisionError:\n    print("لا يمكن القسمة على صفر")',
    quiz: "ما كتلة الكود التي تمسك الخطأ؟",
    options: ["try", "except", "catch", "error"],
    answer: 1
  },
  {
    title: "السلاسل النصية",
    duration: "20 دقيقة",
    intro: "النصوص متسلسلات من الأحرف؛ بايثون توفر أدوات للبحث والتقطيع والتنظيف.",
    concept: "كل حرف له موقع يبدأ من الصفر. f-string تدمج القيم داخل النص بسهولة.",
    why: "الأسماء والرسائل والمدخلات تعتمد على النصوص؛ فهمها يمنع أغلب أخطاء الإدخال.",
    steps: ["اعرف طول النص بـ len.", "اقطع جزءًا بـ text[start:end].", "نظف المسافات بـ strip.", "ادمج القيم بـ f\"{متغير}\"."],
    exercise: "استقبل اسمًا ونظفه، واعكسه، ثم اطبع الترحيب بالاسم المنسق.",
    code: 'name = "  ahmed  ".strip().title()\nmessage = f"مرحبًا يا {name}! طول اسمك {len(name)}."\nprint(message)\nprint(name[::-1])',
    quiz: "ما الصيغة الصحيحة لدمج متغير داخل نص؟",
    options: ["name + f", "f\"مرحبًا {name}\"", "text:name", "print(name) فقط"],
    answer: 1
  },
  {
    title: "مدخلات المستخدم والتحويل",
    duration: "18 دقيقة",
    intro: "input يقرأ إدخال المستخدم، وتحويل الأنواع يجعل القيم جاهزة للحساب.",
    concept: "input ترجع نصًا str دائمًا، حتى لو كتب المستخدم رقمًا.",
    why: "الحسابات تحتاج int أو float، وليس النص نفسه.",
    steps: ["اعرض سؤالًا داخل input.", "احفظ القيمة في متغير.", "حوّل النص بـ int أو float.", "تحقق من نجاح التحويل بtry/except."],
    exercise: "اطلب العمر وحوّله إلى رقم، ثم احسب العمر بعد عشر سنوات.",
    code: 'age_text = input("كم عمرك؟: ")\ntry:\n    age = int(age_text)\n    print("عمرك بعد عشر سنوات:", age + 10)\nexcept ValueError:\n    print("اكتب عمرًا رقميًا")',
    quiz: "ما نوع القيمة التي ترجعها input؟",
    options: ["int", "float", "str", "bool"],
    answer: 2
  },
  {
    title: "Tuple وSet",
    duration: "20 دقيقة",
    intro: "tuple يحفظ مجموعة مرتبة ثابتة، وset يحفظ قيمًا فريدة بلا تكرار.",
    concept: "Tuple لا يتغير عادةً، وSet مناسب لإيجاد القيم المشتركة والفريدة.",
    why: "اختيار بنية البيانات الصحيحة يقلل الأخطاء ويعبر عن نية الكود.",
    steps: ["استخدم tuple للإقران الثابت.", "استخدم set للقيم الفريدة.", "حوّل القائمة إلى set لإزالة التكرار.", "رتب set بعد التحويل إذا احتجت ترتيبًا."],
    exercise: "امزج درجتين متكررتين وحولها إلى set ثم اطبع الدرجة الأعلى.",
    code: 'grades = [90, 85, 90, 70, 85]\nunique = set(grades)\nprint(sorted(unique))\nprint(max(unique))',
    quiz: "أي بنية تلغي القيم المكررة؟",
    options: ["tuple", "set", "str", "None"],
    answer: 1
  },
  {
    title: "البرمجة كائنية التوجه",
    duration: "32 دقيقة",
    intro: "الفئة تصف قالبًا للكائنات؛ الكائن نسخة محددة من هذه الفئة.",
    concept: "class يعرّف الشكل والسلوك، و__init__ ينشئ القيم، وself يشير للكائن الحالي.",
    why: "الفئات تجمع البيانات والدوال المرتبطة بها مثل طالب أو حساب بنكي.",
    steps: ["اختر اسمًا للفئة يبدأ بحرف كبير.", "أنشئ __init__ ونقاط البيانات.", "أضف دوالًا لسلوك الكائن.", "أنشئ الكائن باستدعاء اسم الفئة."],
    exercise: "أنشئ فئة BankAccount بها رصيد وإيداع وسحب وطباعة الرصيد.",
    code: 'class Student:\n    def __init__(self, name, grade):\n        self.name = name\n        self.grade = grade\n\n    def result(self):\n        return "ناجح" if self.grade >= 60 else "راسب"\n\nstudent = Student("نور", 88)\nprint(student.name, student.result())',
    quiz: "ما المعامل الذي يشير للكائن الحالي داخل الفئة؟",
    options: ["this", "object", "self", "class"],
    answer: 2
  },
  {
    title: "مشروعك الكامل: مدير المهام",
    duration: "75 دقيقة",
    intro: "ابنِ تطبيقًا طرفيًا يحفظ المهام ويعرضها ويعلّمها مكتملة ويحذفها.",
    concept: "المشروع يربط القوائم والقواميس والدوال والملفات والحلقات والأخطاء في تطبيق واحد.",
    why: "تُحوّل المفاهيم إلى نظام حقيقي تشغّله وتضيف إليه ميزات؛ هذا هو هدف التعلّم.",
    steps: ["أنشئ قائمة مهام فارغة.", "حمّل المهام من tasks.json عند فتح البرنامج.", "أضف دالة add_task لقبول عنوان جديد.", "أضف دوالًا للعرض والإكمال والحذف.", "احفظ القائمة في ملف بعد كل تعديل.", "اعرض قائمة وأمسك اختيارات المستخدم غير المعروفة."],
    exercise: "نفذ المشروع على جهازك، ثم أضف ميزة تعديل المهمة وتاريخ التسليم.",
    code: 'import json\n\nFILE = "tasks.json"\n\ndef load_tasks():\n    try:\n        with open(FILE, "r", encoding="utf-8") as file:\n            return json.load(file)\n    except (FileNotFoundError, json.JSONDecodeError):\n        return []\n\ndef save_tasks(tasks):\n    with open(FILE, "w", encoding="utf-8") as file:\n        json.dump(tasks, file, ensure_ascii=False, indent=2)\n\ndef add_task(tasks):\n    title = input("اسم المهمة: ").strip()\n    if title:\n        tasks.append({"title": title, "done": False})\n        save_tasks(tasks)\n        print("تمت إضافة المهمة")\n\ndef show_tasks(tasks):\n    if not tasks:\n        print("لا توجد مهام بعد")\n        return\n    for index, task in enumerate(tasks, 1):\n        status = "✓" if task["done"] else "○"\n        print(f"{index}. {status} {task[\"title\"]}")\n\ntasks = load_tasks()\nwhile True:\n    print("\\n1 إضافة | 2 عرض | 0 خروج")\n    choice = input("اختيارك: ").strip()\n    if choice == "1":\n        add_task(tasks)\n    elif choice == "2":\n        show_tasks(tasks)\n    elif choice == "0":\n        break\n    else:\n        print("اختيار غير معروف")',
    quiz: "لماذا نفصل الإضافة والحفظ والعرض في دوال؟",
    options: ["الكود يصبح أسهل للفهم والتعديل", "لمنع تشغيل البرنامج", "لإلغاء المتغيرات", "لاستبدال بايثون بلغة أخرى"],
    answer: 0
  }
];

const saved = JSON.parse(localStorage.getItem("pythonAcademyProgress") || "[]");
const completed = new Set(saved);
let activeLesson = completed.size && completed.size < lessons.length ? 0 : 0;

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

function renderLessons() {
  const list = $("#lessonList");
  list.innerHTML = lessons.map((lesson, index) => `
    <button class="lesson-item ${index === activeLesson ? "active" : ""}" data-index="${index}">
      <span class="lesson-num">${String(index + 1).padStart(2, "0")}</span>
      <span class="lesson-name">${lesson.title}</span>
      <span class="lesson-status ${completed.has(index) ? "done" : ""}">${completed.has(index) ? "✓" : "○"}</span>
    </button>
  `).join("");
  $$(".lesson-item").forEach(item => item.addEventListener("click", () => {
    activeLesson = Number(item.dataset.index);
    renderLesson();
  }));
  updateProgress();
}

function renderLesson() {
  const lesson = lessons[activeLesson];
  $("#lessonTitle").textContent = lesson.title;
  $("#lessonMeta").textContent = `الدرس ${activeLesson + 1} من ${lessons.length} · ${lesson.duration}`;
  $("#lessonIntro").textContent = lesson.intro;
  if ($("#lessonConcept")) $("#lessonConcept").textContent = lesson.concept || lesson.intro;
  if ($("#lessonWhy")) $("#lessonWhy").textContent = lesson.why || "هذا المفهوم يساعدك على بناء كود منظم وواضح.";
  if ($("#lessonSteps")) $("#lessonSteps").innerHTML = (lesson.steps || ["اقرأ المثال.", "عدّل السطر المهم.", "شغّل الكود.", "فسّر النتيجة لنفسك."]).map(step => `<li>${step}</li>`).join("");
  if ($("#lessonExercise")) $("#lessonExercise").textContent = lesson.exercise || "غيّر القيم في المثال وشغّل الكود ثلاث مرات مختلفة.";
  $("#codeEditor").value = lesson.code;
  $("#consoleOutput").textContent = "جاهز للتشغيل…";
  $("#quizCard").classList.remove("open");
  $("#quizTitle").textContent = lesson.quiz;
  $("#quizOptions").innerHTML = lesson.options.map((option, i) =>
    `<button class="quiz-option" data-answer="${i}">${option}</button>`
  ).join("");
  $$(".lesson-item").forEach((item, i) => item.classList.toggle("active", i === activeLesson));
  $$(".quiz-option").forEach(button => button.addEventListener("click", chooseAnswer));
  $("#completeButton").textContent = completed.has(activeLesson) ? "الدرس مكتمل ✓" : "إكمال الدرس";
  $("#completeButton").disabled = completed.has(activeLesson);
  $("#lessonHint").textContent = "غيّر الكود في المحرر ثم شغّله.";
}

function updateProgress() {
  const percent = Math.round((completed.size / lessons.length) * 100);
  $("#progressFill").style.width = `${percent}%`;
  $("#progressValue").textContent = `${percent}%`;
  $$(".lesson-status").forEach((status, i) => {
    status.textContent = completed.has(i) ? "✓" : "○";
    status.classList.toggle("done", completed.has(i));
  });
  $$(".lesson-item").forEach((item, i) => item.classList.toggle("complete", completed.has(i)));
}

function chooseAnswer(event) {
  const lesson = lessons[activeLesson];
  const chosen = Number(event.currentTarget.dataset.answer);
  $$(".quiz-option").forEach((button, i) => {
    button.disabled = true;
    if (i === lesson.answer) button.classList.add("correct");
  });
  if (chosen !== lesson.answer) event.currentTarget.classList.add("wrong");
  if (chosen === lesson.answer) {
    showToast("إجابة ممتازة! أكمل الدرس الآن.");
  } else {
    showToast("قريبًا! راجع الإجابة الخضراء.");
  }
}

function simulatePython(code) {
  const printMatches = [...code.matchAll(/print\(([^)]*)\)/g)];
  if (!printMatches.length) return "تم تشغيل الكود بنجاح.";
  return printMatches.map(match => {
    let value = match[1].trim();
    if (/^["'][\s\S]*["']$/.test(value)) return value.slice(1, -1);
    const student = code.match(/name\s*=\s*["']([^"']+)["']/);
    const age = code.match(/age\s*=\s*(\d+)/);
    if (value.includes("name") && value.includes("age")) return `${student?.[1] || "ليلى"} ${age?.[1] || "22"} ${code.includes("True") ? "True" : ""}`;
    if (/^[\d\s+\-*\/().]+$/.test(value)) {
      try { return String(Function(`"use strict"; return (${value})`)()); } catch { return value; }
    }
    return value.replace(/["']/g, "");
  }).join("\n");
}

function showToast(message) {
  $("#toast").textContent = message;
  $("#toast").classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => $("#toast").classList.remove("show"), 2600);
}

$("#runButton").addEventListener("click", () => {
  $("#consoleOutput").textContent = "Running...\n";
  setTimeout(() => {
    $("#consoleOutput").textContent = simulatePython($("#codeEditor").value);
  }, 350);
});

$("#copyButton").addEventListener("click", async () => {
  await navigator.clipboard.writeText($("#codeEditor").value);
  showToast("تم نسخ الكود.");
});

$("#resetButton").addEventListener("click", () => {
  $("#codeEditor").value = lessons[activeLesson].code;
  $("#consoleOutput").textContent = "تمت إعادة تعيين الكود.";
});

$("#completeButton").addEventListener("click", () => {
  completed.add(activeLesson);
  localStorage.setItem("pythonAcademyProgress", JSON.stringify([...completed]));
  renderLessons();
  renderLesson();
  showToast("تمت إضافة الدرس إلى تقدّمك.");
  $("#quizCard").classList.add("open");
});

$("#quizButton").addEventListener("click", () => $("#quizCard").classList.toggle("open"));

$("#themeToggle").addEventListener("click", () => {
  const themes = ["paper", "dark", "ink", "rose", "blue"];
  const names = ["البشرة الورقية", "المظلم", "الحبر", "الوردي", "الأزرق"];
  const current = document.documentElement.dataset.theme || "paper";
  const nextIndex = (themes.indexOf(current) + 1) % themes.length;
  const next = themes[nextIndex];
  if (next === "paper") document.documentElement.removeAttribute("data-theme");
  else document.documentElement.dataset.theme = next;
  localStorage.setItem("pythonTheme", next);
  $("#themeToggle").setAttribute("aria-label", `التصميم الحالي: ${names[nextIndex]}. تغيير الشكل`);
  showToast(`تم تفعيل هوية ${names[nextIndex]}.`);
});

const languageTranslations = {
  ar: {
    brand: "مِرْسم بايثون",
    tagline: "تعلم يصنعه الفهم",
    learn: "ابدأ التعلم",
    paths: "استكشف المسارات",
    eyebrow: "تعلم البرمجة من الصفر",
    title: "افهم بايثون من جذوره",
    desc: "ليس حفظًا لسطور الكود. رحلة مترابطة تشرح المعنى، وتُريك الأثر، وتطلب منك أن تطبق كل فكرة حتى تصبح قادرًا على بناء مشروعك بالكامل.",
    choose: "اختر مسارك التعليمي",
    course: "رحلة بايثون الكاملة",
    courseDesc: "اقرأ الشرح، عدّل الكود، شغّل النتيجة، واختبر معلوماتك في كل درس.",
    resources: "مصادر تساعدك على الاستمرار",
    faq: "كل ما تحتاجه للبدء",
    rights: "الحقوق والشروط",
    start: "ابدأ الرحلة",
    footer: "تعلم البرمجة بوضوح"
  },
  en: {
    brand: "Python Atelier",
    tagline: "Learning built by understanding",
    learn: "Start learning",
    paths: "Explore paths",
    eyebrow: "Learn programming from zero",
    title: "Understand Python from its roots",
    desc: "This is not about memorizing lines of code. It is a connected journey that explains meaning, shows results, and asks you to practice every idea until you can build your own complete project.",
    choose: "Choose your learning path",
    course: "The complete Python journey",
    courseDesc: "Read the explanation, edit the code, run the result, and test your understanding in every lesson.",
    resources: "Resources that help you continue",
    faq: "Everything you need to begin",
    rights: "Rights and terms",
    start: "Start the journey",
    footer: "Learn programming with clarity"
  }
};

let languageMode = localStorage.getItem("pythonLanguage") || "ar";

function setLanguage(mode) {
  languageMode = mode;
  localStorage.setItem("pythonLanguage", mode);
  const ar = languageTranslations.ar;
  const en = languageTranslations.en;
  const combine = (a, b) => mode === "both" ? `${a} | ${b}` : mode === "en" ? b : a;
  document.documentElement.lang = mode === "en" ? "en" : "ar";
  document.documentElement.dir = mode === "en" ? "ltr" : "rtl";
  const brand = document.querySelector(".brand > span:last-child");
  if (brand) brand.firstChild.nodeValue = combine(ar.brand, en.brand);
  const tagline = document.querySelector(".brand small");
  if (tagline) tagline.textContent = combine(ar.tagline, en.tagline);
  const heroTitle = document.querySelector(".hero h1");
  if (heroTitle) heroTitle.innerHTML = mode === "both"
    ? `${ar.title} <span class="gradient-text">${en.title}</span>`
    : `${combine(ar.title, en.title)}${mode === "en" ? "" : ""}`;
  const heroDesc = document.querySelector(".hero-desc");
  if (heroDesc) heroDesc.textContent = combine(ar.desc, en.desc);
  const eyebrow = document.querySelector(".hero .eyebrow");
  if (eyebrow) eyebrow.lastChild.textContent = combine(ar.eyebrow, en.eyebrow);
  const actionButtons = document.querySelectorAll(".hero-actions .btn");
  if (actionButtons[0]) actionButtons[0].firstChild.textContent = combine(ar.learn, en.learn) + " ";
  if (actionButtons[1]) actionButtons[1].textContent = combine(ar.paths, en.paths);
  document.querySelectorAll(".section-head h2").forEach((heading) => {
    const text = heading.textContent;
    if (text.includes("مسارك") || text.includes("learning")) heading.textContent = combine(ar.choose, en.choose);
    if (text.includes("بايثون الكاملة") || text.includes("Python journey")) heading.textContent = combine(ar.course, en.course);
    if (text.includes("مصادر") || text.includes("Resources")) heading.textContent = combine(ar.resources, en.resources);
  });
  const ctaTitle = document.querySelector(".cta h2");
  if (ctaTitle) ctaTitle.textContent = mode === "both" ? "جاهز لبناء مشروعك؟ | Ready to build?" : mode === "en" ? "Ready to build your first project?" : "جاهز لبناء مشروعك؟";
  const ctaLink = document.querySelector(".cta .btn");
  if (ctaLink) ctaLink.textContent = combine(ar.start, en.start);
  $("#languageToggle").textContent = mode === "ar" ? "ع" : mode === "en" ? "EN" : "ع/EN";
  $("#languageToggle").setAttribute("aria-label", mode === "ar" ? "التبديل إلى الإنجليزية" : mode === "en" ? "التبديل إلى لغتين" : "التبديل إلى العربية");
}

$("#languageToggle").addEventListener("click", () => {
  const modes = ["ar", "en", "both"];
  languageMode = modes[(modes.indexOf(languageMode) + 1) % modes.length];
  setLanguage(languageMode);
  showToast(languageMode === "both" ? "تم تفعيل العربية والإنجليزية." : languageMode === "en" ? "English is now active." : "تم تفعيل العربية.");
});

$("#menuToggle").addEventListener("click", () => $("#navLinks").classList.toggle("open"));

$$(".faq-button").forEach(button => button.addEventListener("click", () => {
  button.closest(".faq-item").classList.toggle("open");
}));

$$(".path-card").forEach(card => card.addEventListener("click", () => {
  document.querySelector("#course").scrollIntoView({ behavior: "smooth" });
}));

$("#searchButton").addEventListener("click", () => {
  const query = prompt("ابحث عن درس:");
  if (!query) return;
  const index = lessons.findIndex(lesson => lesson.title.includes(query.trim()));
  if (index >= 0) {
    activeLesson = index;
    renderLesson();
    document.querySelector("#course").scrollIntoView({ behavior: "smooth" });
  } else showToast("لم نجد درسًا بهذا الاسم.");
});

const savedTheme = localStorage.getItem("pythonTheme");
if (savedTheme) document.documentElement.dataset.theme = savedTheme;
setLanguage(languageMode);
renderLessons();
renderLesson();
