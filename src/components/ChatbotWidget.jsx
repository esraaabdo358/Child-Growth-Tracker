import React, { useState, useRef, useEffect } from 'react';
import { FiX, FiSend } from 'react-icons/fi';

const normalizeArabic = (text) => {
  return text
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/[ًٌٍَُِّْ]/g, '') // remove diacritics
    .toLowerCase();
};

const ChatbotWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: "مرحباً! أنا الطبيب الذكي لمساعدتك في استشارات طفلك. كيف يمكنني مساعدتك اليوم؟", sender: "bot" }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen, isTyping]);

  const getBotResponse = (text) => {
    const t = normalizeArabic(text);
    
    const responses = {
      greeting: [
        "أهلاً بك! أنا المساعد الطبي الذكي. يمكنني إفادتك في مواضيع مثل: التسنين، التغذية، التطعيمات، المغص، النوم، والصفراء. كيف يمكنني المساعدة؟",
        "مرحباً! أنا هنا للإجابة على استفساراتك حول صحة طفلك. اسألني عن أي أعراض أو نصائح للرعاية."
      ],
      fever: [
        "إذا كانت حرارة الطفل مرتفعة (أكثر من 38 درجة)، يُنصح بعمل كمادات باردة بماء فاتر والتوجه لأقرب طبيب أو مستشفى فوراً إذا استمرت لأكثر من 24 ساعة.",
        "الحرارة المرتفعة عند الأطفال تتطلب تدخلاً سريعاً. استخدمي خافض للحرارة مناسب لعمره (مثل الباراسيتامول) واستشيري الطبيب لتحديد سبب العدوى (فيروسية أو بكتيرية)."
      ],
      weight: [
        "وزن الطفل يتأثر بعوامل كثيرة منها الوراثة ونوع الرضاعة. تأكد من إدخال القياسات بانتظام في التطبيق لنقوم بتحليل المنحنى الخاص به بدقة.",
        "الرضع يكتسبون الوزن بسرعة في الأشهر الأولى. إذا كان المنحنى طبيعياً والطفل نشيط، فلا داعي للقلق من النحافة أو السمنة المفرطة، لكن استمري بالمتابعة."
      ],
      vaccine: [
        "التطعيمات درع الأمان لطفلك! يمكنك متابعة جدول تطعيمات طفلك والتنبيهات الخاصة بها من صفحة (الإعدادات) وتأكيد أخذها من تفاصيل الطفل.",
        "تأخير التطعيمات قد يعرض طفلك لأمراض خطيرة مثل شلل الأطفال أو الحصبة. يرجى الالتزام بالجدول الوطني ومراجعة التطبيق لمعرفة مواعيدها."
      ],
      colic: [
        "مغص الرضع (المغص المعوي) يبلغ ذروته في الأسبوع السادس ويتحسن تدريجياً. جربي تدليك بطنه بلطف بزيت الزيتون الدافئ وعمل تمارين الدراجة لقدميه.",
        "البكاء المستمر وقت المساء غالباً بسبب المغص. تأكدي من تجشؤ الطفل (التكريعة) وسط وبعد الرضاعة، ويمكن استشارة الصيدلي عن قطرات مضادة للغازات."
      ],
      food: [
        "يُنصح ببدء إدخال الطعام الصلب عند إتمام 6 أشهر. ابدئي بوجبات مهروسة (كوسة، جزر، بطاطا، أو تفاح مسلوق) وجربي كل صنف لـ 3 أيام منفردة لاختبار الحساسية.",
        "قبل عمر السنة، يمنع منعاً باتاً إعطاء الطفل: العسل الأبيض، حليب الأبقار الطازج، الملح، أو السكر المضاف."
      ],
      sleep: [
        "نوم الرضع يكون متقطعاً لاحتياجهم للرضاعة. مع بلوغ 4-6 أشهر يبدأ الطفل في النوم لفترات أطول ليلاً. حاولي تهيئة بيئة نوم هادئة وإضاءة خافتة.",
        "الروتين هو الحل! اجعلي هناك روتيناً يومياً قبل النوم (حمام دافئ، تدليك، إطفاء الشاشات، ورضعة مشبعة)."
      ],
      diarrhea: [
        "الإسهال يعرض الرضيع للجفاف بسرعة. استمري في الرضاعة بكثافة، وأعطيه محلول معالجة الجفاف بعد كل مرة إسهال، وإذا لاحظتِ جفاف في شفتيه أو قلة في التبول راجعي المستشفى.",
        "إذا صاحب الإسهال قيء أو ارتفاع في الحرارة أو دم في البراز، فهذه علامات خطر تستدعي زيارة طبيب الأطفال فوراً."
      ],
      teething: [
        "التسنين يبدأ عادة بين 4 إلى 8 أشهر. قد يصاحبه ألم في اللثة، زيادة اللعاب (الريالة)، ومزاج متقلب. يمكنك إعطاؤه عضاضة مبردة في الثلاجة لتخفيف الألم.",
        "الحرارة العالية جداً أو الإسهال الشديد ليسا من أعراض التسنين الطبيعية، بل هما علامة لعدوى مصاحبة. استخدمي مسكن ألم خفيف عند اللزوم بعد استشارة الطبيب."
      ],
      jaundice: [
        "الصفراء الفسيولوجية تظهر في اليوم الثاني أو الثالث وتختفي خلال أسبوعين. علاجها الأساسي هو زيادة عدد الرضعات لسرعة إخراج البيليروبين عبر البراز.",
        "إذا لاحظتِ اصفراراً شديداً يمتد لبطن الطفل أو قدميه، أو كان خمولاً ولا يرضع جيداً، يجب عمل تحليل صفراء (Bilirubin) فوراً."
      ],
      umbilical: [
        "يجب الحفاظ على السرة نظيفة وجافة دائماً. رشي عليها كحول طبي (70%) مع كل غيار حفاضة، ولا تغطيها بالحفاضة لتهويتها. تسقط عادة خلال أسبوعين.",
        "إذا لاحظتِ احمراراً شديداً حول السرة، أو نزيفاً مستمراً، أو إفرازات ذات رائحة كريهة، فهذا قد يعني التهاباً بكتيرياً ويجب زيارة الطبيب."
      ],
      vitamins: [
        "منظمة الصحة العالمية توصي بإعطاء فيتامين د (Vitamin D) نقط بجرعة 400 وحدة دولية يومياً من اليوم الأول للولادة لدعم نمو العظام.",
        "إذا كان طفلك يرضع طبيعياً، قد يحتاج إلى مكملات الحديد بعد عمر 4-6 أشهر حسب توصية الطبيب المتابع، لأن مخزون الحديد يقل لديه."
      ],
      rash: [
        "الطفح الجلدي الشائع في منطقة الحفاض علاجه هو التغيير المستمر، تهوية المنطقة، واستخدام كريم عازل يحتوي على زنك أوكسيد (Zinc Oxide).",
        "إذا كان الطفح الجلدي منتشراً في الجسم كله ومصحوباً بحرارة، فقد يكون مرضاً فيروسياً مثل الحصبة أو الروزيولا، ويجب فحصه عند الطبيب."
      ],
      motor: [
        "تطور الحركة: الطفل يصلب رأسه حول 3-4 شهور، يجلس مسنوداً في الشهر الخامس، ويجلس بمفرده في الشهر السادس أو السابع.",
        "كل طفل يختلف عن غيره في الزحف والمشي. بعض الأطفال يمشون في عمر 10 شهور والبعض يتأخر لعمر سنة ونصف. إذا تأخر في الجلوس لعمر 9 شهور يجب استشارة الطبيب."
      ],
      default: [
        "سؤال مهم. بصفتي مساعداً ذكياً، لا يمكنني تقديم تشخيص نهائي. أنا مبرمج للإفادة في: (التغذية، التطعيمات، التسنين، المغص، الصفراء، النوم). يرجى زيارة طبيب لمعاينة الحالة.",
        "لا تتوفر لدي معلومات طبية دقيقة حول هذه الحالة المحددة. حفاظاً على صحة طفلك، يُفضل التوجه لأقرب عيادة أطفال لتوقيع الكشف الطبي السليم."
      ]
    };

    const randomPick = (arr) => arr[Math.floor(Math.random() * arr.length)];

    if (t.includes("سلام") || t.includes("مرحبا") || t.includes("اهلا") || t.includes("مين")) return randomPick(responses.greeting);
    if (t.includes("حراره") || t.includes("سخونه") || t.includes("حمى") || t.includes("دافي")) return randomPick(responses.fever);
    if (t.includes("وزن") || t.includes("نحيف") || t.includes("ضعيف") || t.includes("تخن") || t.includes("سمنه")) return randomPick(responses.weight);
    if (t.includes("تطعيم") || t.includes("لقاح") || t.includes("حقنه") || t.includes("تطعيمات")) return randomPick(responses.vaccine);
    if (t.includes("مغص") || t.includes("يبكي") || t.includes("عياط") || t.includes("بطن") || t.includes("غازات")) return randomPick(responses.colic);
    if (t.includes("اكل") || t.includes("طعام") || t.includes("ياكل") || t.includes("وجبات") || t.includes("غذا") || t.includes("صلب")) return randomPick(responses.food);
    if (t.includes("نوم") || t.includes("بينام") || t.includes("يسهر") || t.includes("ينام") || t.includes("صاحي")) return randomPick(responses.sleep);
    if (t.includes("اسهال") || t.includes("حمام") || t.includes("ترجيع") || t.includes("قيء") || t.includes("جفاف")) return randomPick(responses.diarrhea);
    if (t.includes("سنان") || t.includes("اسنان") || t.includes("تسنين") || t.includes("لثه") || t.includes("يعض") || t.includes("رياله")) return randomPick(responses.teething);
    if (t.includes("صفرا") || t.includes("اصفر") || t.includes("يرقان") || t.includes("صفراء")) return randomPick(responses.jaundice);
    if (t.includes("سره") || t.includes("سرة") || t.includes("كحول") || t.includes("حبل سري")) return randomPick(responses.umbilical);
    if (t.includes("فيتامين") || t.includes("حديد") || t.includes("كالسيوم") || t.includes("نقط")) return randomPick(responses.vitamins);
    if (t.includes("حبوب") || t.includes("طفح") || t.includes("حساسيه") || t.includes("احمرار") || t.includes("حفاض")) return randomPick(responses.rash);
    if (t.includes("يمشي") || t.includes("يحبي") || t.includes("زحف") || t.includes("يجلس") || t.includes("حركه") || t.includes("يمسك")) return randomPick(responses.motor);
    
    return randomPick(responses.default);
  };

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = { text: input, sender: "user" };
    setMessages(prev => [...prev, userMessage]);
    const currentInput = input;
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const botResponse = getBotResponse(currentInput);
      setIsTyping(false);
      setMessages(prev => [...prev, { text: botResponse, sender: "bot" }]);
    }, 1200 + Math.random() * 800); // Faster, more realistic delay
  };

  return (
    <div className="fixed bottom-6 left-6 z-50 flex flex-col items-start" dir="rtl">
      {isOpen && (
        <div className="bg-white w-80 sm:w-96 rounded-[2rem] shadow-[0_15px_40px_-10px_rgba(0,0,0,0.2)] border border-gray-100 mb-4 flex flex-col overflow-hidden transition-all duration-300 transform origin-bottom-left">
          <div className="bg-gradient-to-r from-[#6063ee] to-[#764ba2] p-4 flex items-center justify-between text-white shadow-md">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/30">
                <span className="text-2xl drop-shadow-md">👨‍⚕️</span>
              </div>
              <div>
                <h3 className="font-bold text-lg leading-tight">الطبيب الذكي</h3>
                <p className="text-xs text-indigo-100 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></span> متصل الآن
                </p>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="hover:bg-white/20 p-2 rounded-full transition-colors backdrop-blur-sm">
              <FiX className="text-xl" />
            </button>
          </div>

          <div className="flex-1 h-80 overflow-y-auto p-4 space-y-4 bg-slate-50 scroll-smooth">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-3.5 rounded-2xl text-sm leading-relaxed shadow-sm transition-all ${
                  msg.sender === 'user' 
                    ? 'bg-gradient-to-br from-[#6063ee] to-[#5052d0] text-white rounded-bl-sm' 
                    : 'bg-white text-gray-800 border border-gray-100 rounded-br-sm'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white border border-gray-100 px-4 py-3 rounded-2xl rounded-br-sm shadow-sm flex items-center gap-1.5">
                  <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                  <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                  <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <form onSubmit={handleSend} className="p-3 bg-white border-t border-gray-100 flex gap-2">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="اكتب سؤالك للطبيب..." 
              className="flex-1 px-4 py-3 bg-gray-50 rounded-xl outline-none focus:ring-2 focus:ring-[#6063ee] focus:bg-white transition-all text-sm border border-transparent focus:border-[#6063ee]"
            />
            <button type="submit" disabled={!input.trim()} className="bg-[#6063ee] hover:bg-[#5052d0] disabled:bg-gray-300 text-white w-12 h-12 rounded-xl flex items-center justify-center transition-colors shadow-md">
              <FiSend className="text-lg" />
            </button>
          </form>
        </div>
      )}

      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-16 h-16 bg-white rounded-full shadow-[0_10px_30px_rgba(96,99,238,0.5)] hover:scale-105 transition-all flex items-center justify-center relative border-2 border-[#6063ee]/20 hover:border-[#6063ee] group"
      >
        <span className="text-4xl leading-none pt-1 group-hover:scale-110 transition-transform">👨‍⚕️</span>
        {!isOpen && <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 border-2 border-white rounded-full animate-ping opacity-75"></span>}
        {!isOpen && <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 border-2 border-white rounded-full"></span>}
      </button>
    </div>
  );
};

export default ChatbotWidget;
