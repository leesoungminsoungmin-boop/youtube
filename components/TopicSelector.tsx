import React, { useState } from 'react';
import { Target, ArrowRight, Lightbulb } from 'lucide-react';

interface TopicSelectorProps {
  suggestions: string[];
  onSelectTopic: (topic: string) => void;
  isLoading: boolean;
}

const TopicSelector: React.FC<TopicSelectorProps> = ({ suggestions, onSelectTopic, isLoading }) => {
  const [customTopic, setCustomTopic] = useState('');

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (customTopic.trim()) {
      onSelectTopic(customTopic);
    }
  };

  return (
    <div className="h-full flex flex-col space-y-6 animate-fade-in-up">
      <div className="space-y-2">
        <h2 className="text-xl font-bold text-white flex items-center">
          <Target className="w-6 h-6 text-purple-400 mr-2" />
          주제 선택하기
        </h2>
        <p className="text-slate-400 text-sm">
          이 대본의 구조와 잘 어울리는 추천 주제입니다. 하나를 선택하거나 직접 입력하세요.
        </p>
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar pr-2 space-y-6">
        {/* Suggested Topics Grid */}
        <div className="grid grid-cols-1 gap-3">
          {suggestions.map((topic, idx) => (
            <button
              key={idx}
              onClick={() => onSelectTopic(topic)}
              disabled={isLoading}
              className="group relative p-4 bg-slate-800/50 hover:bg-slate-800 border border-slate-700 hover:border-purple-500/50 rounded-xl text-left transition-all duration-200"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-3">
                  <div className="mt-1 p-1.5 bg-purple-500/10 rounded-full group-hover:bg-purple-500/20 transition-colors">
                    <Lightbulb className="w-4 h-4 text-purple-400" />
                  </div>
                  <span className="text-slate-200 text-sm font-medium leading-relaxed group-hover:text-white">
                    {topic}
                  </span>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-600 group-hover:text-purple-400 opacity-0 group-hover:opacity-100 transform -translate-x-2 group-hover:translate-x-0 transition-all" />
              </div>
            </button>
          ))}
        </div>

        {/* Divider */}
        <div className="relative py-2">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-slate-700/50"></div>
          </div>
          <div className="relative flex justify-center">
            <span className="bg-slate-950 px-3 text-xs text-slate-500 uppercase">또는 직접 입력</span>
          </div>
        </div>

        {/* Custom Input */}
        <form onSubmit={handleCustomSubmit} className="relative group">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
          <div className="relative flex items-center bg-slate-900 rounded-lg p-1 border border-slate-700 focus-within:border-purple-500 transition-colors">
            <input
              type="text"
              value={customTopic}
              onChange={(e) => setCustomTopic(e.target.value)}
              placeholder="원하는 주제를 직접 입력해보세요..."
              className="flex-1 bg-transparent p-3 text-slate-100 placeholder-slate-500 focus:outline-none text-sm"
              disabled={isLoading}
            />
            <button
              type="submit"
              disabled={!customTopic.trim() || isLoading}
              className="p-2.5 bg-slate-800 hover:bg-purple-600 text-slate-400 hover:text-white rounded-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TopicSelector;