/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, ChangeEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronRight, 
  ChevronLeft, 
  Play, 
  Pause, 
  Info, 
  Settings, 
  Menu,
  X,
  Lock,
  Unlock,
  Save,
  Upload
} from 'lucide-react';
import { SCENES, Scene } from './constants';

export default function App() {
  const [showTitleScreen, setShowTitleScreen] = useState(true);
  const [localScenes, setLocalScenes] = useState<Scene[]>(SCENES);
  const [currentSceneIndex, setCurrentSceneIndex] = useState(0);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [showNotes, setShowNotes] = useState(true);
  const [isDesignMode, setIsDesignMode] = useState(false);
  const [isZoomed, setIsZoomed] = useState(false);
  
  // Admin state
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminPassword, setAdminPassword] = useState('');
  const [showLogin, setShowLogin] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const currentScene = localScenes[currentSceneIndex];

  // Load from backend on mount
  useEffect(() => {
    fetchScenes();
  }, []);

  const fetchScenes = async () => {
    try {
      const response = await fetch('/api/scenes', { cache: 'no-store' });
      if (response.ok) {
        const data = await response.json();
        setLocalScenes(data);
      }
    } catch (e) {
      console.error("Failed to fetch scenes", e);
    }
  };

  const saveScenesToBackend = async (updatedScenes: Scene[]) => {
    if (!isAdmin) return;
    setIsSaving(true);
    try {
      const response = await fetch('/api/scenes', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-token': 'admin-secret-key'
        },
        body: JSON.stringify(updatedScenes)
      });
      if (!response.ok) throw new Error("Failed to save");
    } catch (e) {
      console.error("Failed to save scenes", e);
      alert("保存失败，请检查网络或权限。");
    } finally {
      setIsSaving(false);
    }
  };

  const handleLogin = () => {
    // Simple password check for demo purposes
    if (adminPassword === "admin123") {
      setIsAdmin(true);
      setShowLogin(false);
      setAdminPassword('');
    } else {
      alert("密码错误");
    }
  };

  const nextScene = () => {
    setCurrentSceneIndex((prev) => (prev + 1) % localScenes.length);
  };

  const prevScene = () => {
    setCurrentSceneIndex((prev) => (prev - 1 + localScenes.length) % localScenes.length);
  };

  const handleImageUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    if (!isAdmin) {
      alert("仅管理员可修改图片");
      return;
    }

    const file = e.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('image', file);

    try {
      const response = await fetch('/api/upload', {
        method: 'POST',
        headers: {
          'x-admin-token': 'admin-secret-key'
        },
        body: formData
      });

      if (response.ok) {
        const { imageUrl } = await response.json();
        const updatedScenes = [...localScenes];
        updatedScenes[currentSceneIndex] = {
          ...updatedScenes[currentSceneIndex],
          images: [imageUrl]
        };
        setLocalScenes(updatedScenes);
        saveScenesToBackend(updatedScenes);
      } else {
        throw new Error("Upload failed");
      }
    } catch (e) {
      console.error("Upload error", e);
      alert("图片上传失败");
    }
  };

  const resetToDefault = () => {
    if (!isAdmin) return;
    if (window.confirm("确定要重置所有图片为默认吗？")) {
      setLocalScenes(SCENES);
      saveScenesToBackend(SCENES);
    }
  };

  const copyConfig = () => {
    const config = JSON.stringify(localScenes, null, 2);
    navigator.clipboard.writeText(config).then(() => {
      alert("配置已复制到剪贴板！您可以将其发送给我以永久更新代码。");
    });
  };

  if (showTitleScreen) {
    return (
      <div 
        className="h-screen w-screen bg-paper flex flex-col items-center justify-center cursor-pointer overflow-hidden paper-texture"
        onClick={() => setShowTitleScreen(false)}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 2, ease: "easeOut" }}
          className="relative p-20 chinese-border"
        >
          <div className="flex items-center gap-12">
            <h1 className="text-9xl font-serif tracking-[0.5em] text-ink writing-vertical">
              牡丹亭
            </h1>
            <div className="space-y-6">
              <div className="h-px w-12 bg-vermilion" />
              <p className="text-2xl font-serif tracking-[0.8em] text-stone-700 writing-vertical">
                影像方案控制台
              </p>
              <p className="text-xs font-mono tracking-[0.4em] text-vermilion/60 pt-4">
                PEONY PAVILION / 2026
              </p>
            </div>
          </div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="absolute bottom-16 text-[10px] uppercase tracking-[1em] text-vermilion/40 font-bold"
        >
          点击开启画卷
        </motion.div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-paper text-ink font-sans overflow-hidden paper-texture">
      {/* Sidebar Navigation */}
      <AnimatePresence mode="wait">
        {isSidebarOpen && (
          <>
            {/* Backdrop for mobile */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSidebarOpen(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 md:hidden"
            />
            <motion.aside
              initial={{ x: -300, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -300, opacity: 0 }}
              className="fixed inset-y-0 left-0 w-72 border-r border-vermilion/20 bg-paper/98 flex flex-col z-50 md:relative md:inset-auto"
            >
            <div className="p-8 border-b border-vermilion/20 flex justify-between items-start">
              <div>
                <h1 className="text-3xl font-serif text-ink writing-vertical float-right ml-4 border-l border-vermilion/30 pl-4">
                  牡丹亭
                </h1>
                <div className="pt-2">
                  <p className="text-[10px] uppercase tracking-[0.3em] text-vermilion font-bold">影像方案</p>
                  <p className="text-[9px] text-stone-600 mt-1 font-mono">PEONY PAVILION</p>
                </div>
              </div>
              <button 
                onClick={() => setIsSidebarOpen(false)}
                className="md:hidden p-2 text-stone-600 hover:text-vermilion"
              >
                <X size={20} />
              </button>
              <div className="clear-both" />
            </div>

            <nav className="flex-1 overflow-y-auto custom-scrollbar py-6">
              {localScenes.map((scene, index) => (
                <button
                  key={scene.id}
                  onClick={() => setCurrentSceneIndex(index)}
                  className={`w-full text-left px-8 py-4 transition-all duration-500 flex items-center justify-between group ${
                    currentSceneIndex === index 
                      ? 'text-ink' 
                      : 'text-stone-500 hover:text-stone-700'
                  }`}
                >
                  <div className="flex flex-col">
                    <span className={`text-xs font-serif mb-1 transition-colors ${currentSceneIndex === index ? 'text-vermilion' : ''}`}>
                      {index + 1 < 10 ? `〇${index + 1}` : index + 1}
                    </span>
                    <span className="text-sm font-medium tracking-widest">{scene.title}</span>
                  </div>
                  {currentSceneIndex === index && (
                    <motion.div 
                      layoutId="active-indicator"
                      className="w-1 h-8 bg-vermilion"
                    />
                  )}
                </button>
              ))}
            </nav>

            <div className="p-8 border-t border-vermilion/20 text-[10px] text-stone-600 flex justify-between items-center">
              <span className="font-mono tracking-widest">EST. 2026</span>
              <div className="flex gap-4">
                <button 
                  onClick={() => {
                    if (isAdmin) {
                      setIsAdmin(false);
                      setIsDesignMode(false);
                    } else {
                      setShowLogin(true);
                    }
                  }}
                  className={`flex items-center gap-2 transition-all duration-300 ${isAdmin ? 'text-vermilion' : 'hover:text-vermilion'}`}
                  title={isAdmin ? "退出管理员模式" : "管理员登录"}
                >
                  {isAdmin ? (
                    <>
                      <span className="text-[9px] font-bold tracking-widest">退出管理</span>
                      <Unlock size={16} />
                    </>
                  ) : (
                    <Lock size={16} />
                  )}
                </button>
                <button 
                  onClick={() => setIsDesignMode(!isDesignMode)}
                  className={`transition-all duration-300 ${isDesignMode ? 'text-vermilion scale-110' : 'hover:text-vermilion'}`}
                  title="设计模式"
                >
                  <Settings size={16} />
                </button>
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>

      {/* Main Content Area */}
      <main className="flex-1 relative flex flex-col overflow-hidden">
        {/* Top Bar */}
        <header className="h-16 md:h-20 border-b border-vermilion/20 flex items-center justify-between px-4 md:px-8 bg-paper/40 backdrop-blur-xl z-10">
          <div className="flex items-center gap-3 md:gap-6">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 hover:text-vermilion transition-colors"
            >
              <Menu size={20} />
            </button>
            <div className="h-6 md:h-8 w-px bg-vermilion/20" />
            <h2 className="text-[10px] md:text-xs font-serif tracking-[0.2em] md:tracking-[0.4em] text-stone-600 uppercase truncate max-w-[120px] md:max-w-none">
              当前场次 <span className="text-ink ml-1 md:ml-2">{currentScene.title}</span>
            </h2>
          </div>

          <div className="flex items-center gap-2 md:gap-4">
            {isDesignMode && (
              <div className="hidden md:flex items-center gap-2 mr-4">
                <button 
                  onClick={copyConfig}
                  className="px-4 py-1.5 text-[10px] font-bold tracking-widest bg-vermilion/10 text-vermilion border border-vermilion/30 hover:bg-vermilion/20 transition-all"
                >
                  导出配置
                </button>
                <button 
                  onClick={resetToDefault}
                  className="px-4 py-1.5 text-[10px] font-bold tracking-widest bg-paper-dark text-stone-600 border border-vermilion/20 hover:bg-paper-dark/50 transition-all"
                >
                  重置
                </button>
              </div>
            )}
            <button 
              onClick={() => setShowNotes(!showNotes)}
              className={`p-2 transition-colors ${showNotes ? 'text-vermilion' : 'text-stone-500 hover:text-stone-700'}`}
              title="导演笔记"
            >
              <Info size={20} />
            </button>
            <button 
              onClick={() => setIsDesignMode(!isDesignMode)}
              className={`p-2 transition-colors ${isDesignMode ? 'text-vermilion' : 'text-stone-500 hover:text-stone-700'}`}
              title="编辑模式"
            >
              <Settings size={20} />
            </button>
          </div>
        </header>

        {/* Scene Display */}
        <div className="flex-1 relative group overflow-y-auto md:overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentScene.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.2 }}
              className="min-h-full md:absolute md:inset-0"
            >
              {/* Main Image Background */}
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <img 
                  src={currentScene.images[0]} 
                  alt={currentScene.title}
                  className="w-full h-full object-cover opacity-10 md:opacity-20 grayscale-[0.5] scale-110 blur-[4px]"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-paper via-transparent to-paper" />
              </div>

              {/* Content Overlay */}
              <div className="relative h-full flex flex-col items-center justify-center p-6 md:p-16">
                <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-16 items-center">
                  <div className="lg:col-span-6 space-y-6 md:space-y-10 order-2 lg:order-1">
                    <motion.div
                      initial={{ x: -30, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: 0.4 }}
                    >
                      <div className="flex items-center gap-4 mb-4 md:mb-6">
                        <span className="text-[10px] font-mono tracking-[0.5em] text-vermilion uppercase">
                          SCENE {currentSceneIndex + 1 < 10 ? `0${currentSceneIndex + 1}` : currentSceneIndex + 1}
                        </span>
                        <div className="h-px w-8 md:w-12 bg-vermilion/40" />
                      </div>
                      <h3 className="text-4xl md:text-7xl font-serif text-ink leading-tight tracking-widest">
                        {currentScene.title}
                      </h3>
                      {currentScene.subtitle && (
                        <p className="text-lg md:text-2xl text-stone-600 mt-2 md:mt-4 font-serif italic tracking-widest">
                          {currentScene.subtitle}
                        </p>
                      )}
                    </motion.div>

                    <motion.p 
                      initial={{ x: -30, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: 0.5 }}
                      className="text-stone-700 text-base md:text-lg leading-loose max-w-lg font-serif tracking-wider"
                    >
                      {currentScene.description}
                    </motion.p>
                  </div>

                  <div className="lg:col-span-6 flex justify-center order-1 lg:order-2">
                    <motion.div
                      initial={{ scale: 0.95, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: 0.6 }}
                      className="relative p-2 md:p-4 chinese-border group/img"
                      onClick={() => setIsZoomed(true)}
                    >
                      <div className="aspect-[16/10] w-full max-w-[500px] overflow-hidden shadow-[0_30px_60px_rgba(0,0,0,0.2)] cursor-zoom-in">
                        <img 
                          src={currentScene.images[0]} 
                          alt="Preview"
                          className="w-full h-full object-cover transition-transform duration-[2000ms] group-hover/img:scale-105"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      
                      {isDesignMode && (
                        <label 
                          className="absolute inset-4 flex flex-col items-center justify-center bg-paper/80 opacity-0 group-hover/img:opacity-100 transition-opacity cursor-pointer z-10"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <div className="w-12 h-12 rounded-full border border-vermilion flex items-center justify-center mb-3">
                            <Play className="rotate-90 text-vermilion ml-1" size={20} />
                          </div>
                          <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-ink">更换影像</span>
                          <input 
                            type="file" 
                            accept="image/*" 
                            className="hidden" 
                            onChange={handleImageUpload}
                          />
                        </label>
                      )}
                    </motion.div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Arrows */}
          <div className="absolute inset-y-0 left-0 flex items-center px-2 md:px-6 z-10">
            <button 
              onClick={prevScene}
              className="p-2 md:p-4 text-stone-500 hover:text-vermilion transition-all"
            >
              <ChevronLeft className="w-8 h-8 md:w-12 md:h-12" strokeWidth={1} />
            </button>
          </div>
          <div className="absolute inset-y-0 right-0 flex items-center px-2 md:px-6 z-10">
            <button 
              onClick={nextScene}
              className="p-2 md:p-4 text-stone-500 hover:text-vermilion transition-all"
            >
              <ChevronRight className="w-8 h-8 md:w-12 md:h-12" strokeWidth={1} />
            </button>
          </div>
        </div>

        {/* Bottom Notes Section */}
        <AnimatePresence>
          {showNotes && currentScene.notes && (
            <motion.div
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 100, opacity: 0 }}
              className="min-h-[120px] md:h-40 border-t border-vermilion/10 bg-paper/90 p-6 md:p-8 flex items-start gap-10 backdrop-blur-md"
            >
              <p className="text-stone-700 text-sm md:text-lg leading-relaxed italic font-serif tracking-widest max-w-4xl">
                {currentScene.notes}
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Zoomed Image Modal */}
        <AnimatePresence>
          {isZoomed && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-paper/95 flex items-center justify-center p-8 cursor-zoom-out"
              onClick={() => setIsZoomed(false)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="relative max-w-7xl w-full aspect-video chinese-border p-4"
                onClick={(e) => e.stopPropagation()}
              >
                <img 
                  src={currentScene.images[0]} 
                  alt="Zoomed"
                  className="w-full h-full object-contain"
                  referrerPolicy="no-referrer"
                />
                <button 
                  onClick={() => setIsZoomed(false)}
                  className="absolute top-8 right-8 p-2 text-stone-500 hover:text-vermilion transition-colors"
                >
                  <X size={32} />
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Login Modal */}
        <AnimatePresence>
          {showLogin && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] bg-paper/95 flex items-center justify-center p-8 backdrop-blur-md"
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-paper border border-vermilion/30 p-10 max-w-md w-full chinese-border shadow-2xl"
              >
                <div className="flex justify-between items-center mb-8">
                  <h3 className="text-2xl font-serif text-ink tracking-widest">管理员验证</h3>
                  <button onClick={() => setShowLogin(false)} className="text-stone-500 hover:text-vermilion">
                    <X size={24} />
                  </button>
                </div>
                <div className="space-y-6">
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.3em] text-stone-500 mb-2">访问密钥</label>
                    <input 
                      type="password" 
                      value={adminPassword}
                      onChange={(e) => setAdminPassword(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
                      placeholder="请输入管理员密码"
                      className="w-full bg-paper-dark/30 border border-vermilion/20 px-4 py-3 text-ink focus:border-vermilion outline-none transition-all font-mono"
                    />
                    <p className="text-[9px] text-stone-600 mt-2 italic">提示：默认密码为 admin123</p>
                  </div>
                  <div className="flex gap-3">
                    <button 
                      onClick={() => setShowLogin(false)}
                      className="flex-1 py-4 bg-paper-dark text-stone-600 font-bold tracking-[0.5em] border border-vermilion/20 hover:bg-paper-dark/50 transition-all"
                    >
                      取消
                    </button>
                    <button 
                      onClick={handleLogin}
                      className="flex-[2] py-4 bg-vermilion text-paper font-bold tracking-[0.5em] hover:bg-vermilion/90 transition-all"
                    >
                      确认开启
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Saving Indicator */}
        <AnimatePresence>
          {isSaving && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="fixed bottom-8 right-8 z-[60] bg-vermilion text-paper px-6 py-3 flex items-center gap-3 font-bold tracking-widest text-xs shadow-2xl"
            >
              <div className="w-3 h-3 border-2 border-paper border-t-transparent rounded-full animate-spin" />
              正在同步至云端...
            </motion.div>
          )}
        </AnimatePresence>

        {/* Progress Bar */}
        <div className="h-0.5 bg-paper-dark w-full overflow-hidden">
          <motion.div 
            className="h-full bg-vermilion"
            initial={{ width: "0%" }}
            animate={{ width: `${((currentSceneIndex + 1) / localScenes.length) * 100}%` }}
            transition={{ duration: 0.8 }}
          />
        </div>
      </main>

      <style dangerouslySetInnerHTML={{ __html: `
        .custom-scrollbar::-webkit-scrollbar {
          width: 2px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #b22222;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #8b0000;
        }
      `}} />
    </div>
  );
}
