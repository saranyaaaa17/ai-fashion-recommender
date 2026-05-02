import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { Toaster, toast } from 'sonner';
import { Sparkles, History, Heart, RefreshCcw, Menu, X, ArrowDownRight, MoveRight, Star, Quote } from 'lucide-react';
import { useFashionStore } from './store/useFashionStore';
import { SearchForm } from './components/SearchForm';
import { OutfitCard } from './components/OutfitCard';
import { ThemeToggle } from './components/ThemeToggle';
import { getSmartRecommendations } from './utils/recommender';
import HalideLanding from './components/HalideLanding';
import type { Outfit } from './types';
import { outfitData } from './data/outfits';

function App() {
  const [showLanding, setShowLanding] = useState(true);
  const [results, setResults] = useState<Outfit[]>([]);
  const [visibleCount, setVisibleCount] = useState(6);
  const [isLoading, setIsLoading] = useState(false);
  const [view, setView] = useState<'search' | 'favorites' | 'journal'>('search');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { isDarkMode, addRecentSearch, recentSearches, favorites } = useFashionStore();

  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 500], [0, 150]);
  const heroOpacity = useTransform(scrollY, [0, 400], [1, 0]);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const handleSearch = async (query: string) => {
    setIsLoading(true);
    setResults([]);
    setVisibleCount(6);
    addRecentSearch(query);
    
    await new Promise((resolve) => setTimeout(resolve, 2000));
    
    const recommendations = getSmartRecommendations(query);
    setResults(recommendations);
    setIsLoading(false);
    setView('search');
    toast.success('Collection Curated Successfully');

    setTimeout(() => {
        document.getElementById('results-section')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const loadMore = () => {
    setVisibleCount(prev => prev + 6);
    toast.info('Expanding collection...');
  };

  const favoriteOutfits = outfitData.filter((o) => favorites.includes(o.id));

  return (
    <div className="min-h-screen bg-silk dark:bg-[#0a0a0a] text-onyx dark:text-white transition-colors duration-700 font-sans selection:bg-accent/30">
      <Toaster position="bottom-right" richColors theme={isDarkMode ? 'dark' : 'light'} />
      
      <AnimatePresence>
        {showLanding && (
          <motion.div
            key="landing"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.1, filter: 'blur(10px)' }}
            transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <HalideLanding onStart={() => setShowLanding(false)} />
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* OVERLAY GRAIN */}
      <div className="fixed inset-0 pointer-events-none z-[100] opacity-[0.03] bg-noise"></div>

      {/* NAVIGATION */}
      <nav className="fixed top-0 w-full z-[90] h-24 flex items-center px-8 md:px-16 justify-between transition-all duration-500 bg-silk/80 dark:bg-black/80 backdrop-blur-md border-b border-onyx/5 dark:border-white/5">
        <div className="flex items-center gap-4 group cursor-pointer" onClick={() => setView('search')}>
            <div className="w-10 h-10 bg-onyx dark:bg-accent rounded-full flex items-center justify-center text-white transition-transform group-hover:rotate-12">
              <Sparkles size={20} />
            </div>
            <span className="font-serif text-2xl font-bold tracking-tighter hidden sm:block">SOLSTICE</span>
        </div>

        <div className="flex items-center gap-8 lg:gap-12">
          <div className="hidden md:flex items-center gap-8 lg:gap-12">
            <button 
                onClick={() => setView('search')}
                className={`text-[10px] font-bold tracking-super-wide uppercase relative transition-colors ${view === 'search' ? 'text-accent' : 'text-gray-400 hover:text-onyx dark:hover:text-white'}`}
            >
              Collection
              {view === 'search' && <motion.div layoutId="nav-dot" className="absolute -bottom-2 left-1/2 w-1 h-1 bg-accent rounded-full" />}
            </button>
            <button 
                onClick={() => setView('journal')}
                className={`text-[10px] font-bold tracking-super-wide uppercase relative transition-colors ${view === 'journal' ? 'text-accent' : 'text-gray-400 hover:text-onyx dark:hover:text-white'}`}
            >
              Journal
              {view === 'journal' && <motion.div layoutId="nav-dot" className="absolute -bottom-2 left-1/2 w-1 h-1 bg-accent rounded-full" />}
            </button>
            <button 
                onClick={() => setView('favorites')}
                className={`text-[10px] font-bold tracking-super-wide uppercase relative flex items-center gap-2 transition-colors ${view === 'favorites' ? 'text-accent' : 'text-gray-400 hover:text-onyx dark:hover:text-white'}`}
            >
              Vault
              {favorites.length > 0 && <span className="text-[9px] text-accent">({favorites.length})</span>}
              {view === 'favorites' && <motion.div layoutId="nav-dot" className="absolute -bottom-2 left-1/2 w-1 h-1 bg-accent rounded-full" />}
            </button>
          </div>
          <div className="h-6 w-px bg-onyx/10 dark:bg-white/10 hidden md:block" />
          <ThemeToggle />
          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            className="fixed inset-0 z-[80] bg-silk dark:bg-black pt-32 px-10 flex flex-col gap-8 md:hidden"
          >
             <button onClick={() => { setView('search'); setIsMenuOpen(false); }} className="text-4xl font-serif italic text-left">The Collection</button>
             <button onClick={() => { setView('journal'); setIsMenuOpen(false); }} className="text-4xl font-serif italic text-left">The Journal</button>
             <button onClick={() => { setView('favorites'); setIsMenuOpen(false); }} className="text-4xl font-serif italic text-left">The Private Vault</button>
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        <AnimatePresence mode="wait">
          {view === 'search' ? (
            <motion.div key="search-view" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              
              {/* EDITORIAL HERO */}
              <section className="relative h-[110vh] w-full flex items-center justify-center overflow-hidden bg-onyx">
                <motion.div style={{ y: heroY, opacity: heroOpacity }} className="absolute inset-0 z-0">
                    <img src="/hero-bg.png" alt="Fashion Background" className="w-full h-full object-cover opacity-60 scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-onyx/20 to-silk dark:to-[#0a0a0a]" />
                </motion.div>

                <div className="relative z-10 container mx-auto px-6 text-center text-white">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                        className="space-y-6"
                    >
                        <span className="text-xs font-bold tracking-[0.5em] uppercase text-accent">Sophistication through Intelligence</span>
                        <h1 className="text-[clamp(4rem,15vw,12rem)] font-serif italic leading-[0.85] font-light">
                            Style<br/>
                            <span className="ml-[10vw]">Redefined.</span>
                        </h1>
                        <div className="flex flex-col md:flex-row items-center justify-center gap-10 mt-12">
                            <p className="max-w-xs text-sm font-light leading-relaxed text-gray-300 text-left">
                                Experience a new era of personalized styling where haute couture meets advanced generative intelligence.
                            </p>
                            <div className="w-px h-16 bg-white/20 hidden md:block" />
                            <div className="flex items-center gap-4 group cursor-pointer" onClick={() => document.getElementById('search-area')?.scrollIntoView({ behavior: 'smooth' })}>
                                <span className="text-xs font-bold uppercase tracking-widest group-hover:text-accent transition-colors">Begin Your Curation</span>
                                <div className="w-10 h-10 border border-white/20 rounded-full flex items-center justify-center group-hover:border-accent group-hover:bg-accent transition-all">
                                    <ArrowDownRight size={18} />
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>

                <div className="absolute bottom-0 left-0 w-full overflow-hidden whitespace-nowrap pointer-events-none select-none opacity-[0.05]">
                    <span className="text-[25rem] font-serif italic font-bold text-white tracking-tighter">SOLSTICE</span>
                </div>
              </section>

              {/* SEARCH AREA */}
              <section id="search-area" className="relative z-20 -mt-32 px-6">
                <div className="max-w-4xl mx-auto">
                    <motion.div 
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="bg-white/95 dark:bg-onyx/95 backdrop-blur-3xl p-10 md:p-20 rounded-[3rem] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.2)] border border-white/20"
                    >
                        <div className="mb-12 text-center space-y-3">
                            <h2 className="text-4xl font-serif italic">The Stylist is Listening.</h2>
                            <p className="text-[10px] text-gray-400 tracking-[0.3em] uppercase font-bold">Describe your occasion, mood, or aesthetic</p>
                        </div>
                        <SearchForm onSearch={handleSearch} isLoading={isLoading} />
                    </motion.div>
                </div>
              </section>

              {/* RESULTS AREA */}
              <section id="results-section" className="py-40 container mx-auto px-6">
                <AnimatePresence mode="wait">
                    {isLoading ? (
                        <motion.div 
                            key="loader" 
                            initial={{ opacity: 0 }} 
                            animate={{ opacity: 1 }} 
                            exit={{ opacity: 0 }}
                            className="flex flex-col items-center justify-center py-40"
                        >
                            <div className="relative w-32 h-32">
                                <motion.div 
                                    animate={{ rotate: 360 }} 
                                    transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                                    className="absolute inset-0 border-2 border-dashed border-accent/20 rounded-full"
                                />
                                <motion.div 
                                    animate={{ rotate: -360 }} 
                                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                                    className="absolute inset-4 border-t-2 border-accent rounded-full"
                                />
                                <Sparkles className="absolute inset-0 m-auto text-accent animate-pulse" size={30} />
                            </div>
                            <p className="mt-12 font-serif italic text-3xl text-accent">Curating your exclusive edit...</p>
                        </motion.div>
                    ) : (
                        results.length > 0 && (
                            <motion.div key="results" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                                <div className="flex flex-col md:flex-row items-end justify-between mb-24 gap-8">
                                    <div className="space-y-3">
                                        <div className="flex items-center gap-3">
                                            <Star size={14} className="text-accent fill-accent" />
                                            <span className="text-[10px] font-bold tracking-[0.4em] uppercase text-accent">The Intelligence Report</span>
                                        </div>
                                        <h2 className="text-7xl font-serif italic">Your Signature Edit</h2>
                                    </div>
                                    <button
                                        onClick={() => handleSearch(recentSearches[0])}
                                        className="flex items-center gap-4 px-12 py-6 bg-onyx text-white dark:bg-white dark:text-onyx rounded-full font-bold text-[10px] uppercase tracking-widest hover:bg-accent dark:hover:bg-accent dark:hover:text-white transition-all group"
                                    >
                                        <RefreshCcw size={16} className="group-hover:rotate-180 transition-transform duration-700" />
                                        <span>Regenerate Selection</span>
                                    </button>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16">
                                    {results.slice(0, visibleCount).map((outfit, index) => (
                                        <OutfitCard key={outfit.id + index} outfit={outfit} index={index} />
                                    ))}
                                </div>
                                
                                {results.length > visibleCount && (
                                    <div className="mt-32 flex justify-center">
                                        <button 
                                            onClick={loadMore}
                                            className="group flex flex-col items-center gap-6"
                                        >
                                            <span className="text-[11px] font-bold tracking-super-wide uppercase">Explore More Looks</span>
                                            <div className="w-20 h-20 border border-onyx/10 dark:border-white/10 rounded-full flex items-center justify-center group-hover:border-accent group-hover:bg-accent group-hover:text-white transition-all duration-500">
                                                <ArrowDownRight size={24} className="group-hover:translate-y-1 transition-transform" />
                                            </div>
                                        </button>
                                    </div>
                                )}
                            </motion.div>
                        )
                    )}
                </AnimatePresence>

                {/* RECENT INQUIRIES GENTLE SECTION */}
                {!isLoading && results.length === 0 && recentSearches.length > 0 && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-20 pt-20 border-t border-gray-100 dark:border-gray-900">
                        <div className="flex items-center gap-4 text-gray-400 mb-10">
                            <History size={16} />
                            <span className="text-[10px] uppercase tracking-[0.4em] font-bold">Past Style Consultations</span>
                        </div>
                        <div className="flex flex-wrap gap-6">
                            {recentSearches.map((q) => (
                            <button
                                key={q}
                                onClick={() => handleSearch(q)}
                                className="px-8 py-4 border border-gray-100 dark:border-gray-800 rounded-full text-sm text-gray-500 hover:border-accent hover:text-accent transition-all italic font-serif hover:scale-105"
                            >
                                {q}
                            </button>
                            ))}
                        </div>
                    </motion.div>
                )}
              </section>

              {/* SERVICES MODULE */}
              <section className="py-40 bg-onyx text-white overflow-hidden relative">
                  <div className="absolute top-0 right-0 w-1/2 h-full opacity-20 pointer-events-none">
                      <img src="/detail-silk.png" alt="Silk Texture" className="w-full h-full object-cover" />
                  </div>
                  <div className="container mx-auto px-6 relative z-10">
                      <div className="max-w-3xl space-y-12">
                          <span className="text-xs font-bold tracking-[0.5em] uppercase text-accent">Signature Services</span>
                          <h2 className="text-[clamp(3rem,8vw,6rem)] font-serif italic leading-none">The Human Touch in a Digital Era.</h2>
                          <p className="text-lg font-light leading-relaxed text-gray-400">
                              While our AI curates with precision, our human stylists provide the soul. Access exclusive 1-on-1 consultations with the industry's finest.
                          </p>
                          <div className="flex flex-wrap gap-10">
                              <div className="space-y-2">
                                  <span className="text-4xl font-serif italic">1.2k+</span>
                                  <p className="text-[9px] uppercase tracking-widest text-gray-500 font-bold">Private Clients</p>
                              </div>
                              <div className="space-y-2">
                                  <span className="text-4xl font-serif italic">15</span>
                                  <p className="text-[9px] uppercase tracking-widest text-gray-500 font-bold">Global Ateliers</p>
                              </div>
                              <div className="space-y-2">
                                  <span className="text-4xl font-serif italic">24/7</span>
                                  <p className="text-[9px] uppercase tracking-widest text-gray-500 font-bold">Concierge Access</p>
                              </div>
                          </div>
                          <button className="flex items-center gap-6 group">
                              <span className="text-sm font-bold uppercase tracking-super-wide group-hover:text-accent transition-colors">Request an Invite</span>
                              <div className="w-16 h-16 rounded-full border border-white/20 flex items-center justify-center group-hover:border-accent group-hover:bg-accent transition-all">
                                  <MoveRight size={24} />
                              </div>
                          </button>
                      </div>
                  </div>
              </section>
            </motion.div>
          ) : view === 'journal' ? (
              <motion.div key="journal-view" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }} className="pt-40 pb-40 container mx-auto px-6">
                  <div className="text-center space-y-6 mb-32">
                    <span className="text-xs font-bold tracking-[0.5em] uppercase text-accent">The Style Journal</span>
                    <h2 className="text-8xl font-serif italic">Perspectives.</h2>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
                      <div className="space-y-10 group cursor-pointer">
                          <div className="aspect-[16/9] overflow-hidden rounded-[2rem]">
                              <img src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&q=80&w=1200" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" />
                          </div>
                          <div className="space-y-4">
                              <span className="text-[10px] font-bold tracking-widest uppercase text-accent">Editorial &bull; 01</span>
                              <h3 className="text-4xl font-serif italic">The Return of Quiet Luxury.</h3>
                              <p className="text-gray-500 font-light leading-relaxed">Exploring the shift from loud branding to understated excellence in the 2024 Autumn collections.</p>
                          </div>
                      </div>
                      <div className="space-y-10 group cursor-pointer pt-20">
                          <div className="aspect-[16/9] overflow-hidden rounded-[2rem]">
                              <img src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=1200" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" />
                          </div>
                          <div className="space-y-4">
                              <span className="text-[10px] font-bold tracking-widest uppercase text-accent">Interview &bull; 02</span>
                              <h3 className="text-4xl font-serif italic">AI: The New Creative Director?</h3>
                              <p className="text-gray-500 font-light leading-relaxed">A deep dive into how generative algorithms are shaping the next generation of designers.</p>
                          </div>
                      </div>
                  </div>
              </motion.div>
          ) : (
            <motion.div key="favorites-view" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }} className="max-w-7xl mx-auto pt-40 pb-40 px-6">
                <div className="flex flex-col md:flex-row items-end justify-between mb-24 gap-8">
                    <div className="space-y-3">
                        <span className="text-[10px] font-bold tracking-[0.4em] uppercase text-accent">Your Style Sanctuary</span>
                        <h2 className="text-8xl font-serif italic leading-none">The Private Vault</h2>
                    </div>
                    <Heart className="text-accent/20 hidden lg:block" size={120} strokeWidth={0.5} />
                </div>
              
              {favoriteOutfits.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16">
                  {favoriteOutfits.map((outfit, index) => (
                    <OutfitCard key={outfit.id} outfit={outfit} index={index} />
                  ))}
                </div>
              ) : (
                <div className="py-40 text-center space-y-12 border border-dashed border-onyx/10 dark:border-white/10 rounded-[4rem]">
                  <div className="w-32 h-32 bg-silk-dark dark:bg-gray-900 rounded-full flex items-center justify-center mx-auto text-gray-200">
                    <Quote size={60} className="text-accent/20" />
                  </div>
                  <div className="space-y-4">
                    <p className="text-4xl font-serif italic text-gray-400">Your vault is currently a blank canvas.</p>
                    <p className="text-xs font-bold text-gray-500 uppercase tracking-[0.3em] max-w-sm mx-auto">Discover and save pieces that resonate with your signature aesthetic.</p>
                  </div>
                  <button 
                    onClick={() => setView('search')}
                    className="px-12 py-6 bg-onyx dark:bg-white text-white dark:text-onyx rounded-full font-bold text-[10px] uppercase tracking-widest hover:bg-accent dark:hover:bg-accent dark:hover:text-white transition-all shadow-xl"
                  >
                    Explore the collection
                  </button>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* LUXURY FOOTER */}
      <footer className="pt-60 pb-20 bg-onyx text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.02] pointer-events-none select-none overflow-hidden">
            <span className="text-[40rem] font-serif italic font-bold">SOLSTICE</span>
        </div>

        <div className="container mx-auto px-6 relative z-10 grid grid-cols-1 lg:grid-cols-4 gap-20">
            <div className="lg:col-span-2 space-y-10">
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center text-white">
                        <Sparkles size={24} />
                    </div>
                    <span className="font-serif text-4xl font-bold tracking-tighter">SOLSTICE</span>
                </div>
                <p className="text-xl font-serif italic text-gray-400 max-w-md leading-relaxed">
                    "Fashion is the armor to survive the reality of everyday life." 
                    <span className="block text-[10px] uppercase tracking-widest font-bold mt-4 text-accent">— Bill Cunningham</span>
                </p>
                <div className="flex gap-4">
                    <input type="email" placeholder="JOIN THE INNER CIRCLE" className="bg-transparent border-b border-white/20 py-4 px-2 outline-none text-[10px] font-bold tracking-widest w-full max-w-xs focus:border-accent transition-colors" />
                    <button className="text-accent hover:text-white transition-colors"><MoveRight size={24} /></button>
                </div>
            </div>
            
            <div className="space-y-8">
                <span className="text-[10px] font-bold tracking-[0.5em] uppercase text-accent">Navigations</span>
                <ul className="space-y-6">
                    <li><button onClick={() => setView('search')} className="text-xs font-light text-gray-400 hover:text-white transition-colors tracking-widest">COLLECTIONS</button></li>
                    <li><button onClick={() => setView('journal')} className="text-xs font-light text-gray-400 hover:text-white transition-colors tracking-widest">THE JOURNAL</button></li>
                    <li><button onClick={() => setView('favorites')} className="text-xs font-light text-gray-400 hover:text-white transition-colors tracking-widest">THE VAULT</button></li>
                    <li><a href="#" className="text-xs font-light text-gray-400 hover:text-white transition-colors tracking-widest">ATELIER</a></li>
                </ul>
            </div>

            <div className="space-y-8">
                <span className="text-[10px] font-bold tracking-[0.5em] uppercase text-accent">Contact</span>
                <div className="space-y-6">
                    <p className="text-xs font-light text-gray-400 leading-relaxed tracking-widest">
                        75 FAUBOURG SAINT-HONORÉ<br/>
                        75008 PARIS, FRANCE
                    </p>
                    <p className="text-xs font-light text-gray-400 tracking-widest">ENQUIRIES@SOLSTICE.COM</p>
                </div>
                <div className="flex gap-6 pt-6">
                   <div className="w-10 h-10 border border-white/10 rounded-full flex items-center justify-center text-gray-500 hover:border-accent hover:text-accent transition-all cursor-pointer">
                       <ArrowDownRight size={16} className="-rotate-90" />
                   </div>
                </div>
            </div>
        </div>
        
        <div className="container mx-auto px-6 mt-40 pt-20 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-10">
            <p className="text-[9px] uppercase tracking-[0.6em] text-gray-600 font-bold">© 2024 SOLSTICE STYLING SYSTEM &bull; DESIGNED BY ANTIGRAVITY</p>
            <div className="flex gap-10">
                <a href="#" className="text-[9px] uppercase tracking-[0.4em] text-gray-600 hover:text-white transition-colors">Privacy</a>
                <a href="#" className="text-[9px] uppercase tracking-[0.4em] text-gray-600 hover:text-white transition-colors">Terms</a>
            </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
