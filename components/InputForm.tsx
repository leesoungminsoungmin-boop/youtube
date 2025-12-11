import React, { useState } from 'react';
import { Sparkles, FileText } from 'lucide-react';

interface InputFormProps {
  onAnalyze: (script: string) => void;
  isLoading: boolean;
}

const InputForm: React.FC<InputFormProps> = ({ onAnalyze, isLoading }) => {
  const [script, setScript] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (script.trim()) {
      onAnalyze(script);
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto space-y-8 animate-fade-in-up">
      <form onSubmit={handleSubmit} className="space-y-6">
        
        <div className="space-y-4">
          <div className="text-center space-y-2 mb-8">
            <h2 className="text-xl md:text-2xl font-bold text-slate-100">
              떡상한 영상의 대본을 넣어주세요
            </h2>
            <p className="text-slate-400 text-sm">
              AI가 대본의 <span className="text-blue-400 font-semibold">성공 DNA</span>를 분석하고, 
              같은 구조의 새로운 대본을 만들어드립니다.
            </p>
          </div>

          <div className="relative group">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
            <div className="relative bg-slate-900 rounded-xl border border-slate-700 p-1">
              <div className="flex items-center space-x-2 px-4 py-3 border-b border-slate-800 bg-slate-900/50 rounded-t-lg">
                <FileText className="w-4 h-4 text-blue-400" />
                <span className="text-xs font-medium text-slate-400">Source Script Input</span>
              </div>
              <textarea
                value={script}
                onChange={(e) => setScript(e.target.value)}
                placeholder="여기에 대본(스크립트) 내용을 붙여넣으세요..."
                className="w-full h-80 p-4 bg-slate-900 text-slate-100 placeholder-slate-600 focus:outline-none resize-none font-mono text-sm leading-relaxed rounded-b-lg"
                required
              />
            </div>
          </div>
        </div>

        <div className="flex justify-center pt-4">
          <button
            type="submit"
            disabled={isLoading || !script}
            className={`
              relative group flex items-center justify-center space-x-3 px-10 py-4 rounded-full text-white font-bold text-lg transition-all duration-300
              ${isLoading ? 'opacity-70 cursor-not-allowed' : 'hover:scale-105 active:scale-95'}
            `}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-full blur-md opacity-70 group-hover:opacity-100 transition duration-300"></div>
            <div className="absolute inset-0 bg-slate-900 rounded-full m-[2px]"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-full opacity-20 group-hover:opacity-40"></div>
            
            <span className="relative z-10 flex items-center">
              {isLoading ? (
                <>
                  <Sparkles className="w-5 h-5 mr-2 animate-spin" />
                  구조 분석 중...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5 mr-2 text-cyan-300" />
                  대본 분석 시작하기
                </>
              )}
            </span>
          </button>
        </div>

      </form>
    </div>
  );
};

export default InputForm;