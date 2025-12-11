import React, { useState } from 'react';
import { analyzeScript, generateNewScript } from './services/geminiService';
import { ScriptAnalysis, GeneratedScript, AppState } from './types';
import InputForm from './components/InputForm';
import AnalysisResult from './components/AnalysisResult';
import TopicSelector from './components/TopicSelector';
import ScriptOutput from './components/ScriptOutput';
import { Wand2, AlertCircle, RefreshCw } from 'lucide-react';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.IDLE);
  const [originalScript, setOriginalScript] = useState<string>('');
  const [analysis, setAnalysis] = useState<ScriptAnalysis | null>(null);
  const [generatedScript, setGeneratedScript] = useState<GeneratedScript | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Step 1: Analyze
  const handleAnalyze = async (script: string) => {
    setAppState(AppState.ANALYZING);
    setOriginalScript(script);
    setError(null);
    setAnalysis(null);
    setGeneratedScript(null);

    try {
      const result = await analyzeScript(script);
      setAnalysis(result);
      setAppState(AppState.TOPIC_SELECTION);
    } catch (err) {
      setAppState(AppState.ERROR);
      setError("대본 분석에 실패했습니다. 다시 시도해주세요.");
    }
  };

  // Step 2: Generate
  const handleSelectTopic = async (topic: string) => {
    if (!originalScript) return;
    
    setAppState(AppState.GENERATING);
    setError(null);

    try {
      const result = await generateNewScript(originalScript, topic);
      setGeneratedScript(result);
      setAppState(AppState.COMPLETE);
    } catch (err) {
      setAppState(AppState.ERROR); // Or stay in topic selection with error?
      setError("대본 생성에 실패했습니다. 다시 시도해주세요.");
      // If generation fails, we might want to let them try again without re-analyzing
      // For simplicity, showing error state. To allow retry, user might need to reset or we add a "back" mechanism.
      // Better UX: Show error but keep analysis available.
      setTimeout(() => setAppState(AppState.TOPIC_SELECTION), 3000); // Temporary error show then back to selection
    }
  };

  const handleReset = () => {
    setAppState(AppState.IDLE);
    setOriginalScript('');
    setAnalysis(null);
    setGeneratedScript(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-purple-500/30 flex flex-col">
      
      {/* Background Gradient Orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-blue-600/20 rounded-full blur-3xl opacity-30"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-purple-600/20 rounded-full blur-3xl opacity-30"></div>
      </div>

      <div className="relative flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 flex flex-col">
        
        {/* Header */}
        <header className="flex items-center justify-between mb-8 md:mb-12">
          <div 
            onClick={handleReset}
            className="flex items-center cursor-pointer group"
          >
            <div className="bg-gradient-to-br from-blue-500 to-purple-600 p-2 rounded-lg mr-3 shadow-lg group-hover:shadow-blue-500/20 transition-all">
              <Wand2 className="w-5 h-5 md:w-6 md:h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl md:text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
                ViralScript AI
              </h1>
              <p className="text-xs text-slate-500 hidden md:block">Viral DNA Cloning Tool</p>
            </div>
          </div>
          
          {appState !== AppState.IDLE && (
            <button 
              onClick={handleReset}
              className="flex items-center px-4 py-2 text-sm text-slate-400 hover:text-white bg-slate-900 border border-slate-800 hover:border-slate-600 rounded-lg transition-all"
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              처음으로
            </button>
          )}
        </header>

        {/* Main Content Area */}
        <main className="flex-1 flex flex-col">
          
          {error && (
             <div className="w-full max-w-2xl mx-auto mb-8 p-4 bg-red-900/20 border border-red-500/50 rounded-lg flex items-center text-red-200 animate-pulse">
               <AlertCircle className="w-5 h-5 mr-3 flex-shrink-0" />
               <p>{error}</p>
             </div>
          )}

          {/* STATE: IDLE or ANALYZING (Input Form) */}
          {(appState === AppState.IDLE || appState === AppState.ANALYZING) && (
            <div className={`transition-opacity duration-500 flex-1 flex flex-col justify-center ${appState === AppState.ANALYZING ? 'opacity-50 pointer-events-none' : 'opacity-100'}`}>
              <InputForm onAnalyze={handleAnalyze} isLoading={appState === AppState.ANALYZING} />
            </div>
          )}

          {/* STATE: SPLIT VIEW (Topic Selection or Complete) */}
          {(appState === AppState.TOPIC_SELECTION || appState === AppState.GENERATING || appState === AppState.COMPLETE) && analysis && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-[calc(100vh-200px)] min-h-[600px]">
              
              {/* Left Column: Analysis (Always visible here) */}
              <div className="h-full">
                 <AnalysisResult analysis={analysis} />
              </div>

              {/* Right Column: Topic Selection -> Generated Script */}
              <div className="h-full bg-slate-800/30 border border-slate-700/50 rounded-xl p-6 md:p-8 relative">
                
                {appState === AppState.TOPIC_SELECTION && (
                   <TopicSelector 
                     suggestions={analysis.suggestedTopics} 
                     onSelectTopic={handleSelectTopic} 
                     isLoading={false} 
                   />
                )}

                {appState === AppState.GENERATING && (
                   <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-900/50 backdrop-blur-sm rounded-xl z-10">
                      <div className="w-16 h-16 border-4 border-purple-500 border-t-transparent rounded-full animate-spin mb-6"></div>
                      <h3 className="text-xl font-bold text-white mb-2">새로운 대본 작성 중...</h3>
                      <p className="text-slate-400 text-sm">원본의 구조를 학습하여 새로운 주제에 적용하고 있습니다.</p>
                   </div>
                )}

                {appState === AppState.COMPLETE && generatedScript && (
                   <ScriptOutput script={generatedScript} />
                )}

              </div>
            </div>
          )}

          {/* Global Loading Overlay for Step 1 Analysis */}
          {appState === AppState.ANALYZING && (
            <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-950/80 backdrop-blur-md">
              <div className="relative w-24 h-24 mb-8">
                 <div className="absolute inset-0 border-t-4 border-blue-500 border-solid rounded-full animate-spin"></div>
                 <div className="absolute inset-2 border-t-4 border-purple-500 border-solid rounded-full animate-spin reverse-spin" style={{ animationDirection: 'reverse', animationDuration: '1.5s' }}></div>
                 <div className="absolute inset-0 flex items-center justify-center">
                    <Wand2 className="w-8 h-8 text-white animate-pulse" />
                 </div>
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">바이럴 DNA 분석 중...</h3>
              <p className="text-slate-400">구조, 페이싱, 후킹 요소를 분해하고 있습니다.</p>
            </div>
          )}
        </main>

        <footer className="mt-8 text-center text-slate-600 text-xs">
          <p>Powered by Google Gemini 2.5 Flash</p>
        </footer>
      </div>
    </div>
  );
};

export default App;