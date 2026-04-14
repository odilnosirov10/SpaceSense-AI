import React, { useState } from 'react';
import { Sparkles, Layout, Trash2, ArrowRight, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ImageUpload } from './components/ImageUpload';
import { ChatInterface } from './components/ChatInterface';
import { analyzeRoomImage } from './services/gemini';

export default function App() {
  const [imageData, setImageData] = useState<{ base64: string; mimeType: string } | null>(null);
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleImageSelect = async (base64: string, mimeType: string) => {
    setImageData({ base64, mimeType });
    setIsAnalyzing(true);
    try {
      const result = await analyzeRoomImage(base64, mimeType);
      setAnalysis(result);
    } catch (error) {
      console.error('Analysis error:', error);
      setAnalysis("Sorry, I couldn't analyze the image. Please try another photo.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleClear = () => {
    setImageData(null);
    setAnalysis(null);
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-gray-900 font-sans selection:bg-blue-100 selection:text-blue-900">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 bg-red-600 rounded-xl flex items-center justify-center shadow-lg shadow-red-200">
              <Layout className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600">
              SpaceSense AI
            </span>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <button 
              onClick={() => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })}
              className="text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors cursor-pointer"
            >
              How it works
            </button>
            <button 
              onClick={() => document.getElementById('tips')?.scrollIntoView({ behavior: 'smooth' })}
              className="text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors cursor-pointer"
            >
              Tips
            </button>
            <button 
              onClick={() => document.getElementById('upload-section')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-4 py-2 bg-gray-900 text-white rounded-lg text-sm font-medium hover:bg-gray-800 transition-all shadow-sm cursor-pointer"
            >
              Get Started
            </button>
          </nav>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid lg:grid-cols-12 gap-12">
          {/* Left Column: Upload & Info */}
          <div className="lg:col-span-5 space-y-12">
            <section className="space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-4"
              >
                <h1 className="text-5xl font-extrabold tracking-tight leading-[1.1] text-gray-900">
                  Organize your <br />
                  <span className="text-red-600">space with AI.</span>
                </h1>
                <p className="text-lg text-gray-600 max-w-md leading-relaxed">
                  Upload a photo of any room and get instant, personalized suggestions to declutter and optimize your living space.
                </p>
              </motion.div>

              <div className="space-y-4">
                {[
                  "Instant clutter assessment",
                  "Actionable organization tips",
                  "Personalized storage ideas",
                  "Real-time chat support"
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 * i }}
                    className="flex items-center gap-3"
                  >
                    <div className="w-5 h-5 rounded-full bg-red-50 flex items-center justify-center">
                      <CheckCircle2 className="w-3.5 h-3.5 text-red-600" />
                    </div>
                    <span className="text-sm font-medium text-gray-700">{item}</span>
                  </motion.div>
                ))}
              </div>
            </section>

            <section id="upload-section">
              <ImageUpload onImageSelect={handleImageSelect} onClear={handleClear} />
            </section>

            {!imageData && (
              <section id="tips" className="p-8 bg-white rounded-3xl border border-gray-100 shadow-sm space-y-6 scroll-mt-24">
                <h3 className="text-lg font-bold flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-amber-500" />
                  Pro Tips for Best Results
                </h3>
                <div className="grid gap-4">
                  <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
                    <p className="text-sm font-semibold text-gray-900 mb-1">Good Lighting</p>
                    <p className="text-xs text-gray-500">Take photos during the day with natural light for better AI recognition.</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
                    <p className="text-sm font-semibold text-gray-900 mb-1">Wide Angle</p>
                    <p className="text-xs text-gray-500">Try to capture as much of the room as possible in a single shot.</p>
                  </div>
                </div>
              </section>
            )}
          </div>

          {/* Right Column: Analysis & Chat */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              {isAnalyzing ? (
                <motion.div
                  key="analyzing"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.02 }}
                  className="h-[600px] bg-white rounded-3xl border border-gray-100 shadow-xl flex flex-col items-center justify-center text-center p-12 space-y-6"
                >
                  <div className="relative">
                    <div className="w-24 h-24 border-4 border-red-100 border-t-red-600 rounded-full animate-spin" />
                    <Sparkles className="w-8 h-8 text-red-600 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                  </div>
                  <div className="space-y-2">
                    <h2 className="text-2xl font-bold text-gray-900">Analyzing your space...</h2>
                    <p className="text-gray-500 max-w-xs mx-auto">
                      Our AI is identifying clutter patterns and finding organization opportunities.
                    </p>
                  </div>
                </motion.div>
              ) : analysis ? (
                <motion.div
                  key="chat"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-6"
                >
                  <ChatInterface 
                    currentImage={imageData || undefined} 
                    initialAnalysis={analysis} 
                  />
                  
                  <div className="flex items-center justify-between px-4">
                    <p className="text-xs text-gray-400 font-medium">
                      AI suggestions are for inspiration. Always prioritize safety and structural integrity.
                    </p>
                    <button 
                      onClick={handleClear}
                      className="flex items-center gap-2 text-xs font-bold text-red-500 hover:text-red-600 transition-colors uppercase tracking-wider"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      Clear Session
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="h-[600px] bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200 flex flex-col items-center justify-center text-center p-12 space-y-6"
                >
                  <div className="w-20 h-20 bg-white rounded-2xl shadow-sm flex items-center justify-center">
                    <Layout className="w-10 h-10 text-gray-300" />
                  </div>
                  <div className="space-y-2">
                    <h2 className="text-xl font-bold text-gray-400">Waiting for your photo</h2>
                    <p className="text-gray-400 max-w-xs mx-auto">
                      Once you upload an image, the AI analysis and chat assistant will appear here.
                    </p>
                  </div>
                  <div className="flex items-center gap-2 text-red-500 font-semibold animate-pulse">
                    <span>Upload to start</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* How it Works Section */}
        <section id="how-it-works" className="mt-24 py-24 border-t border-gray-100 scroll-mt-24">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl font-bold text-gray-900">How SpaceSense Works</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              Our advanced AI model analyzes your room's layout and contents to provide professional-grade organization advice.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                title: "Upload Photo",
                desc: "Take a clear, well-lit photo of the room you want to organize."
              },
              {
                step: "02",
                title: "AI Analysis",
                desc: "Gemini identifies clutter, furniture placement, and storage potential."
              },
              {
                step: "03",
                title: "Get Results",
                desc: "Receive a detailed plan and chat with our AI for specific advice."
              }
            ].map((item, i) => (
              <div key={i} className="p-8 bg-white rounded-3xl border border-gray-100 shadow-sm space-y-4">
                <span className="text-4xl font-black text-red-100">{item.step}</span>
                <h4 className="text-xl font-bold text-gray-900">{item.title}</h4>
                <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-100 bg-white py-12 mt-12">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2.5 opacity-50 grayscale">
            <Layout className="w-5 h-5" />
            <span className="text-sm font-bold tracking-tight">SpaceSense AI</span>
          </div>
          <p className="text-sm text-gray-400">
            © 2026 SpaceSense AI. Powered by Gemini.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-xs font-bold text-gray-400 hover:text-gray-900 transition-colors uppercase tracking-widest">Privacy</a>
            <a href="#" className="text-xs font-bold text-gray-400 hover:text-gray-900 transition-colors uppercase tracking-widest">Terms</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
