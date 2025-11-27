import React, { useState } from 'react';
import { 
  Users, 
  Calendar, 
  Newspaper, 
  Menu, 
  X, 
  UserCircle,
  ShieldCheck,
  HeartPulse, 
  GitFork, 
  Award, 
  LogOut,
  ChevronLeft,
  MapPin,
  Sparkles, 
  PenTool,
  Loader2,
  ArrowRight
} from 'lucide-react';

// --- مفتاح API ---
const apiKey = "AIzaSyC59yzlKhl1AmVvMJVjlI2kQGtRIdDGo6c"; 

// --- بيانات تجريبية ---
const MOCK_NEWS = [
  { id: 1, title: 'اجتماع مجلس العشيرة الدوري', date: '2025-11-25', content: 'سيتم عقد الاجتماع الشهري في ديوان العشيرة لمناقشة الترتيبات القادمة.', type: 'عام', image: 'https://placehold.co/600x400/064e3b/fbbf24?text=General+Meeting' },
  { id: 2, title: 'إنا لله وإنا إليه راجعون', date: '2025-11-24', content: 'انتقل إلى رحمة الله الحاج (أبو فلان)، الصلاة غداً بعد الظهر.', type: 'عزاء', image: null },
];

const MOCK_HONOR_ROLL = [
  { id: 1, name: 'د. أحمد المحمد', title: 'دكتوراه في الهندسة', image: 'https://placehold.co/150x150/064e3b/fbbf24?text=Dr+Ahmed' },
  { id: 2, name: 'المهندسة سارة', title: 'تفوق دراسي - الأولى', image: 'https://placehold.co/150x150/064e3b/fbbf24?text=Eng+Sara' },
  { id: 3, name: 'الكابتن علي', title: 'ميدالية ذهبية', image: 'https://placehold.co/150x150/064e3b/fbbf24?text=Capt+Ali' },
];

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [userRole, setUserRole] = useState('visitor'); 
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navigate = (page) => {
    setCurrentPage(page);
    setIsMenuOpen(false);
    window.scrollTo(0, 0);
  };

  // 1. القائمة العلوية (Navbar) - التوزيع المتوازن
  const Navbar = () => (
    <nav className="bg-emerald-950/95 backdrop-blur-md text-white shadow-2xl sticky top-0 z-50 border-b border-amber-500/20">
      <div className="max-w-7xl mx-auto px-3 relative">
        <div className="flex justify-between items-center h-20 md:h-13 transition-all duration-300">
          
          {/* --- اليمين: الشعار --- */}
          <div className="flex-shrink-0 flex items-center cursor-pointer py-2" onClick={() => navigate('home')}>
            <img 
              src="/images/logo.png" 
              alt="عشيرة السادة آل غازي" 
              className="h-20 md:h-28 w-auto object-contain hover:scale-105 transition duration-300 brightness-200 contrast-125 drop-shadow-[0_0_15px_rgba(251,191,36,0.3)]" 
            />
          </div>

          {/* --- المنتصف: الروابط والأزرار (عائمة في الوسط) --- */}
          <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 items-center gap-8 text-sm font-medium">
            <button onClick={() => navigate('home')} className={`hover:text-amber-300 transition tracking-wide ${currentPage === 'home' ? 'text-amber-400 font-bold' : 'text-emerald-100/70'}`}>الرئيسية</button>
            <button onClick={() => navigate('ai-scribe')} className={`flex items-center gap-1 hover:text-amber-300 transition tracking-wide ${currentPage === 'ai-scribe' ? 'text-amber-400 font-bold' : 'text-emerald-100/70'}`}>
               <Sparkles size={16} className="text-amber-500" /> الكاتب الذكي
            </button>
            
            {(userRole === 'member' || userRole === 'admin') && (
              <>
                <button onClick={() => navigate('blood-bank')} className="hover:text-amber-300 transition text-emerald-100/70">بنك الدم</button>
                <button onClick={() => navigate('family-tree')} className="hover:text-amber-300 transition text-emerald-100/70">شجرة العائلة</button>
              </>
            )}
            
            <button onClick={() => navigate('about')} className={`hover:text-amber-300 transition tracking-wide ${currentPage === 'about' ? 'text-amber-400 font-bold' : 'text-emerald-100/70'}`}>عن العشيرة</button>
          </div>

          {/* --- اليسار: تسجيل الدخول والقائمة --- */}
          <div className="flex items-center gap-4">
            {/* زر الدخول (للكمبيوتر) */}
            <div className="hidden md:flex items-center">
              {userRole === 'visitor' ? (
                <button 
                  onClick={() => navigate('login')} 
                  className="bg-gradient-to-r from-[#c5a059] to-[#eab308] hover:from-[#d4af66] hover:to-[#facc15] text-emerald-950 px-6 py-2.5 rounded-full transition shadow-lg shadow-amber-900/40 flex items-center gap-2 font-bold text-sm tracking-wider"
                >
                  <UserCircle size={20} /> تسجيل دخول
                </button>
              ) : (
                <button onClick={() => setUserRole('visitor')} className="text-emerald-200 hover:text-red-400 flex items-center gap-1 border border-emerald-800 px-4 py-1.5 rounded-lg bg-emerald-900/50 text-sm">
                  <LogOut size={16} /> خروج
                </button>
              )}
            </div>

            {/* زر القائمة (للموبايل) */}
            <button className="md:hidden text-amber-400 p-1" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X size={32} /> : <Menu size={32} />}
            </button>
          </div>

        </div>
      </div>

      {/* قائمة الموبايل المنسدلة */}
      {isMenuOpen && (
        <div className="md:hidden bg-emerald-950 border-t border-emerald-900 animate-fade-in">
          <div className="flex flex-col p-4 gap-3">
            <button onClick={() => navigate('home')} className="text-right p-3 hover:bg-emerald-900 rounded-lg text-emerald-100 border-r-2 border-amber-500">الرئيسية</button>
            <button onClick={() => navigate('ai-scribe')} className="text-right p-3 hover:bg-emerald-900 rounded-lg text-emerald-100 flex items-center gap-2"><Sparkles size={16} className="text-amber-500"/> كاتب العشيرة</button>
            <button onClick={() => navigate('blood-bank')} className="text-right p-3 hover:bg-emerald-900 rounded-lg text-emerald-100">بنك الدم</button>
            <button onClick={() => navigate('family-tree')} className="text-right p-3 hover:bg-emerald-900 rounded-lg text-emerald-100">شجرة العائلة</button>
            {userRole === 'visitor' ? (
              <button onClick={() => navigate('login')} className="bg-[#c5a059] text-emerald-950 font-bold p-3 rounded-lg mt-4 text-center">تسجيل الدخول</button>
            ) : (
              <button onClick={() => setUserRole('visitor')} className="bg-emerald-900 text-red-400 p-3 rounded-lg mt-4 text-center">تسجيل خروج</button>
            )}
          </div>
        </div>
      )}
    </nav>
  );

  // --- وظائف Gemini API ---
  const callGeminiAPI = async (prompt, retries = 3) => {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`;
    
    // تم تحديث التعليمات هنا لضمان الاختصار
    const systemInstruction = `
      أنت "كاتب العشيرة"، خبير لغوي وشاعر بليغ متخصص في صياغة النصوص الرسمية والاجتماعية للقبائل العربية.
      مهمتك هي أخذ تفاصيل بسيطة من المستخدم وصياغتها في نص احترافي، مهذب، وبليغ جداً.
      اجعل النص منسقاً وجاهزاً للنسخ والنشر. من غير اطالة.
    `;

    const payload = {
      contents: [{ parts: [{ text: prompt }] }],
      systemInstruction: { parts: [{ text: systemInstruction }] }
    };

    for (let i = 0; i < retries; i++) {
      try {
        const response = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        if (!response.ok) throw new Error(`HTTP error`);
        const data = await response.json();
        return data.candidates?.[0]?.content?.parts?.[0]?.text || "عذراً، حاول مرة أخرى.";
      } catch (error) {
        if (i === retries - 1) return "حدث خطأ في الاتصال.";
        await new Promise(res => setTimeout(res, 1000 * Math.pow(2, i)));
      }
    }
  };

  // 2. صفحة كاتب العشيرة
  const AIScribePage = () => {
    const [inputText, setInputText] = useState('');
    const [generatedText, setGeneratedText] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [eventType, setEventType] = useState('دعوة زواج');

    const handleGenerate = async () => {
      if (!inputText.trim()) return;
      setIsLoading(true);
      const prompt = `النوع: ${eventType}\nالتفاصيل: ${inputText}\nقم بصياغة رسالة كاملة.`;
      const result = await callGeminiAPI(prompt);
      setGeneratedText(result);
      setIsLoading(false);
    };

    return (
      <div className="max-w-4xl mx-auto px-4 py-16 animate-fade-in min-h-screen">
        <div className="text-center mb-12">
          <div className="bg-emerald-900/50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 text-amber-500 border border-emerald-800 shadow-lg shadow-black/20">
            <Sparkles size={40} />
          </div>
          <h2 className="text-4xl font-bold text-emerald-50 mb-4">الكاتــب الذكـــي</h2>
          <p className="text-emerald-200/60 max-w-2xl mx-auto">
            صياغة بليغة للنصـوص بلمسة زر مدعومة بالذكاء الاصطناعي.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-emerald-900/40 backdrop-blur-md p-8 rounded-3xl shadow-xl border border-emerald-800/50">
            <h3 className="font-bold text-xl text-emerald-100 mb-6 flex items-center gap-2">
              <PenTool size={20} className="text-amber-500" /> تفاصيل المنشور
            </h3>
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-emerald-200/70 mb-2">نوع المنشور</label>
                <div className="flex gap-2 flex-wrap">
                  {['دعوة زواج', 'تعزية ونعي', 'اجتماع عام', 'تهنئة'].map((type) => (
                    <button 
                      key={type}
                      onClick={() => setEventType(type)}
                      className={`px-4 py-2 rounded-full text-sm transition border ${eventType === type ? 'bg-amber-500 text-emerald-950 border-amber-500 font-bold' : 'bg-emerald-950/50 text-emerald-300 border-emerald-800 hover:border-amber-500/50'}`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-emerald-200/70 mb-2">التفاصيل</label>
                <textarea 
                  className="w-full p-4 rounded-xl bg-emerald-950/50 border border-emerald-800/50 focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/50 outline-none h-32 resize-none text-emerald-100 placeholder-emerald-700"
                  placeholder="أدخل التفاصيل هنا (الأسماء، المكان، الزمان)..."
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                ></textarea>
              </div>
              <button 
                onClick={handleGenerate}
                disabled={isLoading || !inputText}
                className="w-full bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 disabled:opacity-50 text-emerald-950 py-4 rounded-xl font-bold transition flex items-center justify-center gap-2 shadow-lg"
              >
                {isLoading ? <><Loader2 className="animate-spin"/> جاري الكتابة...</> : <><Sparkles size={18}/> صياغة النص</>}
              </button>
            </div>
          </div>
          <div className="bg-emerald-950/30 p-8 rounded-3xl shadow-inner border border-emerald-900/50 relative">
            <h3 className="font-bold text-xl text-emerald-100 mb-6">النص المقترح</h3>
            {generatedText ? (
              <div className="prose prose-invert max-w-none">
                <div className="whitespace-pre-line text-emerald-100 leading-loose font-medium bg-emerald-900/50 p-6 rounded-xl border border-emerald-800/50 shadow-sm">
                  {generatedText}
                </div>
                <div className="mt-6 flex gap-3">
                  <button onClick={() => navigator.clipboard.writeText(generatedText)} className="flex-1 bg-emerald-800 hover:bg-emerald-700 text-emerald-100 py-3 rounded-lg font-bold transition shadow text-sm border border-emerald-700">
                    نسخ النص
                  </button>
                  <button onClick={() => setGeneratedText('')} className="px-4 py-3 border border-emerald-800 rounded-lg text-emerald-400 hover:bg-emerald-900/50 transition text-sm">
                    مسح
                  </button>
                </div>
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-emerald-600/50 text-center pb-10">
                <Sparkles size={48} className="mb-4 opacity-20" />
                <p>النص سيظهر هنا بأسلوب يليق بكم.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  // 3. الصفحة الرئيسية
  const HomePage = () => (
    <div className="animate-fade-in bg-emerald-950 min-h-screen">
      <div className="relative py-24 px-4 text-center overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-gradient-to-b from-emerald-900 to-emerald-950 opacity-50"></div>
        <div className="absolute top-[-50%] left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-amber-500/10 rounded-full blur-[120px]"></div>
        <div className="relative z-10 max-w-4xl mx-auto mt-8">
          <h2 className="text-4xl md:text-7xl font-bold mb-8 text-white tracking-tight drop-shadow-lg">
            مرحباً بك في <span className="text-[#c5a059]">ديواننا الرقمي</span>
          </h2>
          <p className="text-emerald-100/60 text-lg md:text-xl mb-12 font-light leading-relaxed max-w-2xl mx-auto">
            منصة جامعة لأبناء العشيرة.. حيث نوثق تاريخنا العريق، ونعزز تواصلنا لمستقبل أكثر إشراقاً.
          </p>
          <div className="flex flex-wrap justify-center gap-6">
             <button onClick={() => navigate('news')} className="bg-transparent hover:bg-emerald-900/50 text-[#c5a059] px-10 py-4 rounded-full transition border border-[#c5a059]/30 font-medium">
                تصفح الأخبار
              </button>
            {userRole === 'visitor' && (
              <button onClick={() => navigate('ai-scribe')} className="bg-[#c5a059] hover:bg-[#d4af66] text-emerald-950 font-bold px-10 py-4 rounded-full transition shadow-lg shadow-amber-500/10 border border-amber-400/20 flex items-center gap-2">
              <Sparkles size={20}/> جرب الكاتب الذكي
              </button>

             
              
            )}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 -mt-10 relative z-20 pb-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          
            <ServiceCard icon={<Newspaper size={24} />} title="أخبار ومناسبات" onClick={() => navigate('news')} />
            <ServiceCard icon={<GitFork size={24} />} title="شجرة العائلة" onClick={() => navigate('family-tree')} />
            <ServiceCard icon={<HeartPulse size={24} />} title="بنك الدم" onClick={() => navigate('blood-bank')} />
            <ServiceCard icon={<Award size={24} />} title="لوحة المتميزين" onClick={() => navigate('honor-roll')} />
          
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h3 className="text-2xl font-bold text-white border-r-4 border-[#c5a059] pr-4">أحدث المستجدات</h3>
            <p className="text-emerald-200/50 mt-2 text-sm mr-5">ما يحدث في العشيرة حالياً</p>
          </div>
          <button onClick={() => navigate('news')} className="text-[#c5a059] hover:text-amber-300 text-sm font-bold flex items-center gap-2 transition">
            الأرشيف <ChevronLeft size={16} />
          </button>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          {MOCK_NEWS.map(news => (
            <div key={news.id} className="bg-emerald-900/40 backdrop-blur-sm rounded-3xl border border-emerald-800/50 overflow-hidden hover:border-[#c5a059]/40 transition duration-500 group">
              {news.image && (
                <div className="h-64 overflow-hidden relative">
                  <img src={news.image} alt={news.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-700 opacity-90 group-hover:opacity-100" />
                  <div className="absolute inset-0 bg-gradient-to-t from-emerald-950 via-transparent to-transparent opacity-90"></div>
                </div>
              )}
              <div className="p-8 relative">
                <div className="flex justify-between items-start mb-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${news.type === 'عزاء' ? 'bg-black text-emerald-100 border border-emerald-700' : 'bg-[#c5a059]/10 text-[#c5a059] border border-[#c5a059]/20'}`}>{news.type}</span>
                  <span className="text-emerald-300/60 text-xs flex items-center gap-1"><Calendar size={12}/> {news.date}</span>
                </div>
                <h4 className="font-bold text-2xl text-emerald-50 mb-3 group-hover:text-[#c5a059] transition">{news.title}</h4>
                <p className="text-emerald-200/60 text-sm leading-relaxed">{news.content}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // مكون البطاقة
  const ServiceCard = ({ icon, title, onClick }) => (
    <div onClick={onClick} className="bg-emerald-900/40 backdrop-blur-md p-8 rounded-3xl shadow-xl shadow-black/20 cursor-pointer hover:-translate-y-2 transition duration-300 border border-emerald-800/50 group hover:border-[#c5a059]/30 flex flex-col items-center text-center gap-4">
      <div className="bg-emerald-800/50 text-[#c5a059] p-4 rounded-2xl group-hover:bg-[#c5a059] group-hover:text-emerald-950 transition duration-300">
        {icon}
      </div>
      <h3 className="font-bold text-emerald-100 text-base group-hover:text-white transition">{title}</h3>
    </div>
  );

  // صفحات أخرى
  const BloodBankPage = () => (
    <div className="max-w-4xl mx-auto px-4 py-20 animate-fade-in text-white">
      <div className="text-center mb-12">
        <div className="bg-emerald-900/50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 text-red-500 border border-emerald-800 shadow-lg">
          <HeartPulse size={40} />
        </div>
        <h2 className="text-4xl font-bold text-white mb-2">بنك الدم</h2>
        <p className="text-emerald-200/60">لإنقاذ حياة.. تبرع</p>
      </div>
      <div className="bg-emerald-900/30 border border-emerald-800 rounded-3xl p-10 text-center">
         <h3 className="text-xl font-bold text-[#c5a059] mb-4">محتوى خاص بالأعضاء</h3>
         <button onClick={() => navigate('login')} className="bg-[#c5a059] text-emerald-950 px-8 py-3 rounded-full font-bold hover:bg-[#d4af66] transition">تسجيل الدخول</button>
      </div>
    </div>
  );

  const HonorRollPage = () => (
    <div className="max-w-6xl mx-auto px-4 py-20 animate-fade-in">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-white flex items-center justify-center gap-3">
          <Award className="text-[#c5a059]" size={40} />
          لوحة المتميزين
        </h2>
        <div className="h-1 w-24 bg-[#c5a059] mx-auto mt-6 rounded-full opacity-50"></div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {MOCK_HONOR_ROLL.map(person => (
          <div key={person.id} className="bg-emerald-900/40 backdrop-blur-sm rounded-3xl p-8 shadow-lg border border-emerald-800/50 flex flex-col items-center text-center hover:border-[#c5a059]/40 transition duration-300 group">
            <div className="w-28 h-28 rounded-full p-1 border-2 border-[#c5a059] mb-6 relative">
              <img src={person.image} alt={person.name} className="w-full h-full rounded-full object-cover grayscale group-hover:grayscale-0 transition duration-500" />
            </div>
            <h3 className="font-bold text-xl text-white mb-1">{person.name}</h3>
            <span className="text-[#c5a059] text-sm font-medium mt-2">{person.title}</span>
          </div>
        ))}
      </div>
    </div>
  );

  const LoginPage = () => (
    <div className="min-h-[80vh] flex items-center justify-center px-4 animate-fade-in">
      <div className="bg-emerald-900/80 backdrop-blur-md w-full max-w-md p-10 rounded-3xl shadow-2xl border border-emerald-800 text-center">
        <UserCircle size={70} className="mx-auto text-[#c5a059] mb-6" />
        <h2 className="text-3xl font-bold text-white mb-2">تسجيل الدخول</h2>
        <p className="text-emerald-200/50 text-sm mb-10">يرجى اختيار نوع الحساب</p>
        <div className="space-y-4">
          <button onClick={() => { setUserRole('member'); navigate('home'); }} className="w-full bg-[#c5a059] text-emerald-950 py-4 rounded-xl font-bold hover:bg-[#d4af66] transition flex items-center justify-center gap-3">
            <Users size={20} /> دخول كـ (عضو عشيرة)
          </button>
          <button onClick={() => { setUserRole('admin'); navigate('home'); }} className="w-full bg-transparent text-emerald-100 border border-emerald-700 py-4 rounded-xl font-bold hover:bg-emerald-800/50 transition flex items-center justify-center gap-3">
            <ShieldCheck size={20} /> دخول كـ (مدير النظام)
          </button>
          <button onClick={() => navigate('home')} className="text-emerald-400/70 hover:text-emerald-300 text-sm mt-4 font-medium">
            إلغاء
          </button>
        </div>
      </div>
    </div>
  );

  const renderPage = () => {
    switch(currentPage) {
      case 'home': return <HomePage />;
      case 'ai-scribe': return <AIScribePage />;
      case 'blood-bank': return <BloodBankPage />;
      case 'honor-roll': return <HonorRollPage />;
      case 'login': return <LoginPage />;
      case 'family-tree': return <div className="text-center py-32 text-white"><GitFork size={64} className="mx-auto text-[#c5a059] mb-6"/><h2 className="text-3xl font-bold">شجرة العائلة</h2><p className="text-emerald-200/50 mt-2">جاري العمل...</p></div>;
      case 'news': return <div className="text-center py-32 text-white"><Newspaper size={64} className="mx-auto text-[#c5a059] mb-6"/><h2 className="text-3xl font-bold">الأخبار</h2><p className="text-emerald-200/50 mt-2">قريباً...</p></div>;
      case 'about': return <div className="text-center py-32 text-white"><MapPin size={64} className="mx-auto text-[#c5a059] mb-6"/><h2 className="text-3xl font-bold">تاريخ العشيرة</h2><p className="text-emerald-200/50 mt-2">صفحة التعريف...</p></div>;
      default: return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen bg-emerald-950 font-sans text-emerald-50" dir="rtl">
      <Navbar />
      <main>
        {renderPage()}
      </main>
      <footer className="bg-emerald-950 text-emerald-500/60 py-12 mt-auto border-t border-emerald-900">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <div className="flex justify-center mb-8 opacity-60 hover:opacity-100 transition duration-500">
             <img src="/images/logo.png" alt="Logo" className="h-20 w-auto brightness-200 grayscale hover:grayscale-0 transition duration-500" />
          </div>
          <p className="mb-8 text-sm leading-7 max-w-md mx-auto">منصة رقمية لتوثيق الحاضر واستشراف المستقبل.</p>
          <p className="text-xs text-emerald-800 border-t border-emerald-900 pt-8">© 2025 بوابة العشيرة الرقمية.</p>
        </div>
      </footer>
    </div>
  );
}