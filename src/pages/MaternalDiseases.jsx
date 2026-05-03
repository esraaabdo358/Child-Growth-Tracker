import React from 'react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import { FiAlertCircle, FiInfo, FiHeart, FiActivity } from 'react-icons/fi';

const MaternalDiseases = () => {
  const diseases = [
    {
      title: "سكري الحمل (Gestational Diabetes Mellitus)",
      effect: "زيادة وزن الجنين (عملقة الجنين - Macrosomia)، انخفاض سكر الدم لدى الطفل بعد الولادة مباشرة (Neonatal Hypoglycemia)، وزيادة خطر الإصابة بالسمنة والسكري من النوع الثاني لاحقاً في الحياة.",
      advice: "مراقبة مستويات السكر بانتظام، اتباع نظام غذائي صحي، ومتابعة نمو الجنين بالموجات فوق الصوتية كل 4 أسابيع.",
      color: "bg-blue-50 text-blue-700 border-blue-200",
      refs: [
        { label: "WHO Diagnostic Criteria for GDM, 2013", url: "https://www.who.int/publications/i/item/WHO-NMH-MND-13.2" },
        { label: "ACOG Practice Bulletin No. 190 – Gestational Diabetes, 2018", url: "https://www.acog.org/clinical/clinical-guidance/practice-bulletin/articles/2018/02/gestational-diabetes-mellitus" }
      ]
    },
    {
      title: "ارتفاع ضغط الدم وتسمم الحمل (Preeclampsia)",
      effect: "قصور في نمو الجنين داخل الرحم (IUGR – Intrauterine Growth Restriction)، الولادة المبكرة، وانخفاض الوزن عند الولادة بسبب قلة تدفق الدم للمشيمة.",
      advice: "المتابعة الدورية لقياس ضغط الدم، الراحة التامة، وفي الحالات الشديدة قد يتطلب الأمر ولادة مبكرة لحماية الأم والجنين.",
      color: "bg-red-50 text-red-700 border-red-200",
      refs: [
        { label: "ACOG – Hypertension in Pregnancy, Task Force Report, 2013", url: "https://www.acog.org/clinical/clinical-guidance/task-force-and-work-group-reports/hypertension-in-pregnancy" },
        { label: "WHO Recommendations for Prevention and Treatment of Preeclampsia, 2011", url: "https://www.who.int/publications/i/item/9789241548335" }
      ]
    },
    {
      title: "اضطرابات الغدة الدرقية (Thyroid Disorders)",
      effect: "قصور الغدة الدرقية غير المعالج قد يؤدي إلى تأخر في التطور المعرفي والعصبي للطفل (Neurodevelopmental Delay)، وانخفاض الوزن عند الولادة. فرط النشاط قد يسبب تسارع نبضات قلب الجنين وضعف النمو.",
      advice: "إجراء تحاليل TSH وT4 بانتظام، وتعديل جرعات الأدوية (مثل Levothyroxine) تحت إشراف طبي دقيق طوال فترة الحمل.",
      color: "bg-purple-50 text-purple-700 border-purple-200",
      refs: [
        { label: "American Thyroid Association – Guidelines for Thyroid Disease During Pregnancy, 2017", url: "https://www.liebertpub.com/doi/10.1089/thy.2016.0457" },
        { label: "Endocrine Society Clinical Practice Guidelines – Management of Thyroid Dysfunction During Pregnancy, 2012", url: "https://academic.oup.com/jcem/article/97/8/2543/2823038" }
      ]
    },
    {
      title: "عدوى الحمل (TORCH Infections)",
      effect: "مثل داء المقوسات (Toxoplasmosis) والحصبة الألمانية (Rubella) والفيروس المضخم للخلايا (CMV). قد تسبب تشوهات خلقية، فقدان السمع، مشاكل في الإبصار، وتأخر في النمو الجسدي والذهني.",
      advice: "الالتزام بالتطعيمات قبل الحمل (خاصة MMR)، غسل اليدين جيداً، طهي اللحوم جيداً، وتجنب الاحتكاك بالقطط الضالة تجنباً للتوكسوبلازما.",
      color: "bg-orange-50 text-orange-700 border-orange-200",
      refs: [
        { label: "CDC – Reproductive Health: Pregnancy Complications (TORCH), 2023", url: "https://www.cdc.gov/pregnancy/infections.html" },
        { label: "Remington & Klein – Infectious Diseases of the Fetus and Newborn Infant, 8th Ed.", url: "https://www.sciencedirect.com/book/9780323240215" }
      ]
    },
    {
      title: "فقر الدم الشديد (Severe Iron-Deficiency Anaemia)",
      effect: "الولادة المبكرة (Preterm Birth)، انخفاض وزن الطفل عند الولادة (Low Birth Weight)، ونقص مخزون الحديد لدى الطفل مما قد يؤثر على تطوره الحركي والذهني في الأشهر الأولى.",
      advice: "تناول مكملات الحديد (30–60 mg/day) وحمض الفوليك (400 mcg/day) بانتظام، والاعتماد على تغذية غنية بالحديد (لحوم، بقوليات، خضراوات ورقية).",
      color: "bg-green-50 text-green-700 border-green-200",
      refs: [
        { label: "WHO – Iron Deficiency Anaemia: Assessment, Prevention and Control, 2001", url: "https://www.who.int/publications/i/item/9241489456" },
        { label: "WHO – Daily Iron and Folic Acid Supplementation during Pregnancy, 2012", url: "https://www.who.int/publications/i/item/9789241501996" }
      ]
    }
  ];

  return (
    <div dir="rtl" className="flex h-screen bg-[#f8f9fa] font-sans text-gray-800">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-x-hidden overflow-y-auto p-6 md:p-10">
          <div className="max-w-4xl mx-auto">
            <div className="mb-10 text-center md:text-right">
              <h1 className="text-3xl md:text-4xl font-black text-gray-900 mb-4 tracking-tight flex items-center justify-center md:justify-start gap-3">
                <FiActivity className="text-[#6063ee]" />
                تأثير أمراض الأم أثناء الحمل
              </h1>
              <p className="text-gray-500 text-lg leading-relaxed max-w-2xl">
                دليل طبي شامل يوضح كيف يمكن للأمراض التي تصيب الأم أثناء فترة الحمل أن تؤثر على نمو وتطور الطفل، مع أهم النصائح الطبية للوقاية والمتابعة.
              </p>
            </div>

              <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 mb-8">
              <div className="flex items-start gap-4 mb-8 bg-indigo-50 p-6 rounded-2xl border border-indigo-100">
                <FiInfo className="text-3xl text-indigo-600 shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-indigo-900 mb-2 text-lg">مرجع طبي (Medical Reference)</h3>
                  <p className="text-indigo-800 leading-relaxed text-sm">
                    المعلومات الواردة في هذه الصفحة مستندة إلى إرشادات منظمة الصحة العالمية (WHO)، الكلية الأمريكية لأطباء التوليد وأمراض النساء (ACOG)، الجمعية الأمريكية للغدة الدرقية (ATA)، والمركز الأمريكي لمكافحة الأمراض (CDC).
                    هذه المعلومات للتوعية فقط، ويجب دائماً استشارة الطبيب المعالج للحصول على التشخيص الدقيق والعلاج المناسب.
                  </p>
                </div>
              </div>

              <div className="space-y-6">
                {diseases.map((disease, idx) => (
                  <div key={idx} className={`p-6 rounded-2xl border ${disease.color} transition-all hover:shadow-md`}>
                    <h2 className="text-xl font-bold mb-3 flex items-center gap-2">
                      <FiAlertCircle /> {disease.title}
                    </h2>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="bg-white/60 p-4 rounded-xl">
                        <h4 className="font-bold text-sm mb-2 opacity-80">تأثير المرض على الطفل:</h4>
                        <p className="text-sm leading-relaxed">{disease.effect}</p>
                      </div>
                      <div className="bg-white/60 p-4 rounded-xl">
                        <h4 className="font-bold text-sm mb-2 opacity-80 flex items-center gap-1">
                          <FiHeart /> نصائح للمتابعة:
                        </h4>
                        <p className="text-sm leading-relaxed">{disease.advice}</p>
                      </div>
                    </div>
                    {/* References */}
                    {disease.refs && (
                      <div className="mt-4 pt-4 border-t border-current/20">
                        <p className="text-xs font-bold opacity-70 mb-2 flex items-center gap-1">
                          <FiInfo className="text-xs" /> المراجع العلمية:
                        </p>
                        <ul className="space-y-1.5">
                          {disease.refs.map((ref, rIdx) => (
                            <li key={rIdx} className="text-xs flex items-start gap-1.5 opacity-75">
                              <span className="shrink-0">📄</span>
                              <span className="leading-relaxed">{ref.label}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
            
            <p className="text-center text-gray-400 text-sm mt-8">
              تم إعداد هذه المادة كمرجع علمي لبرنامج Children Growth 🩺
            </p>
          </div>
        </main>
      </div>
    </div>
  );
};

export default MaternalDiseases;
