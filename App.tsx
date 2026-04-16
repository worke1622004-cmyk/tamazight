
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import AlphabetView from './components/AlphabetView';
import VocabularyView from './components/VocabularyView';
import TranslatorView from './components/TranslatorView';
import ImageStudio from './components/ImageStudio';
import ConversationsView from './components/ConversationsView';
import AdminView from './components/AdminView';
import { ViewState } from './types';

const FeatureCard = ({ title, icon, desc, view, color, onClick }: any) => (
  <div 
    onClick={() => onClick(view)}
    className="glass-card p-8 rounded-[2.5rem] text-center cursor-pointer transition-all duration-500 hover:-translate-y-4 hover:shadow-[0_30px_60px_rgba(0,0,0,0.1)] tilt-card group"
  >
    <div className={`w-20 h-20 mx-auto rounded-3xl flex items-center justify-center text-4xl mb-6 shadow-xl transform group-hover:rotate-6 transition-transform duration-500 ${color}`}>
      {icon}
    </div>
    <h3 className="text-xl font-extrabold text-gray-800 mb-3">{title}</h3>
    <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
  </div>
);

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>('home');
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [showInstallBanner, setShowInstallBanner] = useState(false);

  useEffect(() => {
    const handleBeforeInstall = (e: any) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setShowInstallBanner(true);
    };
    window.addEventListener('beforeinstallprompt', handleBeforeInstall);
    return () => window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
  }, []);

  const handleInstallClick = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') setShowInstallBanner(false);
    setDeferredPrompt(null);
  };

  const renderContent = () => {
    switch (currentView) {
      case 'home':
        return (
          <div className="animate-in fade-in slide-in-from-bottom-8 duration-1000">
            {showInstallBanner && (
              <div className="mb-12 p-8 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-[3rem] shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6 transform hover:scale-[1.01] transition-transform">
                <div className="flex items-center gap-6">
                  <div className="bg-white/30 p-5 rounded-[2rem] text-4xl float-animation">📱</div>
                  <div>
                    <h4 className="font-black text-2xl text-emerald-950">ثبّت التطبيق المجسم</h4>
                    <p className="text-emerald-900 font-medium">تجربة كاملة ثلاثية الأبعاد على شاشتك الرئيسية.</p>
                  </div>
                </div>
                <button 
                  onClick={handleInstallClick}
                  className="bg-emerald-900 text-white px-10 py-4 rounded-[2rem] font-black shadow-2xl btn-3d"
                >
                  تثبيت الآن
                </button>
              </div>
            )}

            <section className="text-center py-20 mb-12">
              <div className="inline-block px-6 py-2 bg-emerald-100 text-emerald-700 rounded-full font-black text-sm mb-8 shadow-inner">
                ⵣ تجربة تعلم مستقبلية
              </div>
              <h2 className="text-6xl md:text-8xl font-black text-emerald-900 mb-8 leading-tight drop-shadow-sm">
                مستقبل اللغة <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-500 via-emerald-600 to-emerald-800">الأمازيغية</span>
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-12 font-medium leading-relaxed px-4">
                انطلق في رحلة تعليمية فريدة تمزج بين عراقة التراث الأمازيغي وأحدث تقنيات التصميم ثلاثي الأبعاد والذكاء الاصطناعي.
              </p>
              <div className="flex flex-wrap justify-center gap-6">
                <button 
                  onClick={() => setCurrentView('alphabet')}
                  className="px-10 py-5 bg-emerald-600 text-white rounded-[2rem] font-black text-xl btn-3d flex items-center gap-3"
                  style={{ '--btn-shadow': '#065f46' } as React.CSSProperties}
                >
                  ابدأ الرحلة 🚀
                </button>
                <button 
                  onClick={() => setCurrentView('translator')}
                  className="px-10 py-5 bg-white text-emerald-800 rounded-[2rem] font-black text-xl shadow-xl hover:shadow-2xl transition-all"
                >
                  المترجم الذكي 🤖
                </button>
              </div>
            </section>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-24">
              <FeatureCard 
                title="محادثات حية" 
                icon="💬" 
                desc="حوارات تفاعلية بصوت بشري مدعوم بالذكاء الاصطناعي." 
                view="conversations"
                color="bg-blue-100 text-blue-600"
                onClick={setCurrentView}
              />
              <FeatureCard 
                title="أبجدية 3D" 
                icon="ⵣ" 
                desc="اكتشف حروف التيفيناغ من خلال واجهة بصرية عميقة." 
                view="alphabet"
                color="bg-emerald-100 text-emerald-600"
                onClick={setCurrentView}
              />
              <FeatureCard 
                title="مترجم المستقبل" 
                icon="🤖" 
                desc="ترجمة فورية للأمازيغية بدقة متناهية." 
                view="translator"
                color="bg-purple-100 text-purple-600"
                onClick={setCurrentView}
              />
              <FeatureCard 
                title="استوديو الصور" 
                icon="🎨" 
                desc="أضف رموز التيفيناغ لصورك بلمسة فنية إبداعية." 
                view="image-studio"
                color="bg-pink-100 text-pink-600"
                onClick={setCurrentView}
              />
            </div>

            <section className="bg-emerald-900 rounded-[4rem] p-16 text-white relative overflow-hidden flex flex-col md:flex-row items-center gap-12 shadow-[0_50px_100px_rgba(0,0,0,0.2)]">
              <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-800 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2"></div>
              <div className="relative z-10 flex-grow text-right">
                <h2 className="text-4xl font-black mb-6">اللغة التي تنبض بالحياة</h2>
                <p className="text-emerald-100 text-lg leading-relaxed mb-10 max-w-2xl">
                  تطبيق أوال ليس مجرد أداة للتعلم، بل هو تجربة بصرية وثقافية تعيد تعريف كيفية تعاملنا مع اللغات القديمة في العصر الرقمي.
                </p>
                <button 
                  onClick={() => setCurrentView('vocabulary')}
                  className="bg-yellow-400 text-emerald-950 px-10 py-4 rounded-[2rem] font-black text-lg btn-3d"
                  style={{ '--btn-shadow': '#d97706' } as React.CSSProperties}
                >
                  استعرض المفردات المجسمة
                </button>
              </div>
              <div className="text-[15rem] font-serif select-none opacity-20 transform rotate-12 float-animation">
                ⵣ
              </div>
            </section>
          </div>
        );
      case 'alphabet': return <AlphabetView />;
      case 'vocabulary': return <VocabularyView />;
      case 'conversations': return <ConversationsView />;
      case 'translator': return <TranslatorView />;
      case 'image-studio': return <ImageStudio />;
      case 'admin': return <AdminView />;
      default: return <div>View not found</div>;
    }
  };

  return (
    <Layout currentView={currentView} onViewChange={setCurrentView}>
      {renderContent()}
    </Layout>
  );
};

export default App;
