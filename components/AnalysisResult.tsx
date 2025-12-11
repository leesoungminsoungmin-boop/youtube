import React from 'react';
import { ScriptAnalysis } from '../types';
import { BrainCircuit, Zap, Clock, Layout } from 'lucide-react';

interface AnalysisResultProps {
  analysis: ScriptAnalysis;
}

const AnalysisResult: React.FC<AnalysisResultProps> = ({ analysis }) => {
  return (
    <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 md:p-8 space-y-6 h-full flex flex-col">
      <div className="flex items-center space-x-3 mb-2 flex-shrink-0">
        <div className="p-2 bg-blue-500/20 rounded-lg">
          <BrainCircuit className="w-6 h-6 text-blue-400" />
        </div>
        <h2 className="text-xl font-bold text-white">대본 구조 분석 (Viral DNA)</h2>
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar pr-2 space-y-6">
        
        {/* Hook Strategy */}
        <div className="bg-slate-900/50 p-5 rounded-lg border border-slate-700/50">
          <div className="flex items-center space-x-2 mb-3">
            <Zap className="w-4 h-4 text-yellow-400" />
            <h3 className="text-slate-200 font-semibold text-sm">초반 15초 후킹 전략</h3>
          </div>
          <p className="text-slate-400 text-sm leading-relaxed">{analysis.hookStrategy}</p>
        </div>

        {/* Pacing Analysis */}
        <div className="bg-slate-900/50 p-5 rounded-lg border border-slate-700/50">
          <div className="flex items-center space-x-2 mb-3">
            <Clock className="w-4 h-4 text-green-400" />
            <h3 className="text-slate-200 font-semibold text-sm">호흡 및 속도감 (Pacing)</h3>
          </div>
          <p className="text-slate-400 text-sm leading-relaxed">{analysis.pacingAnalysis}</p>
        </div>

        {/* Viral Elements Tags */}
        <div className="space-y-3">
          <h3 className="text-slate-300 text-sm font-medium">주요 바이럴 요소</h3>
          <div className="flex flex-wrap gap-2">
            {analysis.viralElements.map((elem, idx) => (
              <span key={idx} className="px-3 py-1 bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs rounded-full">
                {elem}
              </span>
            ))}
          </div>
        </div>

        {/* Structure Breakdown */}
        <div className="pt-4 border-t border-slate-700/50">
          <div className="flex items-center space-x-2 mb-4">
            <Layout className="w-4 h-4 text-orange-400" />
            <h3 className="text-slate-200 font-semibold text-sm">구조 청사진 (Blueprint)</h3>
          </div>
          <div className="space-y-3">
            {analysis.structureBreakdown.map((item, idx) => (
              <div key={idx} className="flex items-start">
                <div className="flex-shrink-0 w-6 h-6 flex items-center justify-center rounded-full bg-slate-800 text-xs font-bold text-slate-500 mr-3 border border-slate-700 mt-0.5">
                  {idx + 1}
                </div>
                <div>
                  <span className="block text-slate-200 text-sm font-medium">{item.section}</span>
                  <span className="block text-slate-500 text-xs mt-0.5">{item.purpose}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalysisResult;