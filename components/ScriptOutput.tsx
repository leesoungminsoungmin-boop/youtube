import React from 'react';
import ReactMarkdown from 'react-markdown';
import { GeneratedScript } from '../types';
import { Copy, Check, Video, Image as ImageIcon } from 'lucide-react';

interface ScriptOutputProps {
  script: GeneratedScript;
}

const ScriptOutput: React.FC<ScriptOutputProps> = ({ script }) => {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(script.scriptContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 md:p-8 space-y-6 h-full flex flex-col animate-fade-in-up">
      <div className="flex items-center justify-between mb-2 flex-shrink-0">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-green-500/20 rounded-lg">
            <Video className="w-6 h-6 text-green-400" />
          </div>
          <h2 className="text-xl font-bold text-white">생성된 대본</h2>
        </div>
        <button
          onClick={handleCopy}
          className="flex items-center space-x-2 px-3 py-1.5 bg-slate-700 hover:bg-slate-600 rounded-md text-slate-300 text-xs transition-colors"
        >
          {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
          <span>{copied ? '복사됨' : '복사하기'}</span>
        </button>
      </div>

      <div className="space-y-4 flex-1 overflow-y-auto pr-2 custom-scrollbar">
        {/* Metadata Card */}
        <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-lg p-5 border border-slate-700">
          <div className="mb-4">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1 block">추천 제목</span>
            <h3 className="text-lg md:text-xl font-bold text-white leading-tight">{script.title}</h3>
          </div>
          <div className="flex items-start space-x-3 p-3 bg-slate-900/50 rounded-md border border-slate-700/30">
            <ImageIcon className="w-5 h-5 text-purple-400 mt-0.5 flex-shrink-0" />
            <div>
              <span className="text-xs font-bold text-purple-400 uppercase tracking-wider block mb-1">썸네일 아이디어</span>
              <p className="text-slate-300 text-sm">{script.thumbnailIdea}</p>
            </div>
          </div>
        </div>

        {/* The Script Content */}
        <div className="prose prose-invert prose-slate max-w-none text-sm md:text-base leading-relaxed">
          <ReactMarkdown
            components={{
              h1: ({node, ...props}) => <h1 className="text-xl font-bold text-blue-400 mt-6 mb-3 border-b border-slate-700 pb-2" {...props} />,
              h2: ({node, ...props}) => <h2 className="text-lg font-bold text-slate-200 mt-5 mb-2" {...props} />,
              p: ({node, ...props}) => <p className="text-slate-300 mb-4" {...props} />,
              strong: ({node, ...props}) => <strong className="text-white font-semibold" {...props} />,
              ul: ({node, ...props}) => <ul className="list-disc list-inside text-slate-300 mb-4 pl-4" {...props} />,
              li: ({node, ...props}) => <li className="mb-1" {...props} />,
              blockquote: ({node, ...props}) => <blockquote className="border-l-4 border-slate-600 pl-4 italic text-slate-400 my-4 bg-slate-900/30 py-2 pr-2 rounded-r" {...props} />,
            }}
          >
            {script.scriptContent}
          </ReactMarkdown>
        </div>
      </div>
    </div>
  );
};

export default ScriptOutput;