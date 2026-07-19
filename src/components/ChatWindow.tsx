import React, { useRef, useEffect } from 'react';
import type { Message } from '../types';

interface ChatWindowProps {
  messages: Message[];
  isThinking: boolean;
}

const CATEGORY_CONFIG: Record<string, { icon: string; label: string; color: string }> = {
  navigation: { icon: '🗺️', label: 'Navigation', color: 'bg-blue-100 text-blue-700' },
  crowd: { icon: '👥', label: 'Crowd Mgmt', color: 'bg-orange-100 text-orange-700' },
  accessibility: { icon: '♿', label: 'Accessibility', color: 'bg-purple-100 text-purple-700' },
  transport: { icon: '🚇', label: 'Transport', color: 'bg-teal-100 text-teal-700' },
  sustainability: { icon: '🌱', label: 'Sustainability', color: 'bg-green-100 text-green-700' },
  multilingual: { icon: '🌐', label: 'Translation', color: 'bg-indigo-100 text-indigo-700' },
  operations: { icon: '🖥️', label: 'Operations', color: 'bg-gray-100 text-gray-700' },
  general: { icon: '💬', label: 'General', color: 'bg-pink-100 text-pink-700' },
};

function formatTime(date: Date): string {
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function renderMarkdown(text: string): React.ReactNode {
  // Split into lines and process
  const lines = text.split('\n');
  const elements: React.ReactNode[] = [];
  let tableBuffer: string[] = [];
  let listBuffer: string[] = [];
  let keyI = 0;

  const flushList = () => {
    if (listBuffer.length > 0) {
      elements.push(
        <ul key={keyI++} className="list-none space-y-1 my-2">
          {listBuffer.map((item, i) => {
            const clean = item.replace(/^[-*]\s/, '');
            return (
              <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                <span className="mt-0.5 text-gray-400 flex-shrink-0">▸</span>
                <span dangerouslySetInnerHTML={{ __html: applyInline(clean) }} />
              </li>
            );
          })}
        </ul>
      );
      listBuffer = [];
    }
  };

  const flushTable = () => {
    if (tableBuffer.length >= 3) {
      const header = tableBuffer[0].split('|').filter(Boolean).map((c) => c.trim());
      const rows = tableBuffer.slice(2).map((row) =>
        row.split('|').filter(Boolean).map((c) => c.trim())
      );
      elements.push(
        <div key={keyI++} className="overflow-x-auto my-3">
          <table className="text-xs w-full border-collapse rounded-lg overflow-hidden">
            <thead>
              <tr className="bg-gray-100">
                {header.map((h, i) => (
                  <th key={i} className="px-3 py-2 text-left font-semibold text-gray-700 border border-gray-200">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, ri) => (
                <tr key={ri} className={ri % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                  {row.map((cell, ci) => (
                    <td key={ci} className="px-3 py-2 border border-gray-200 text-gray-700"
                      dangerouslySetInnerHTML={{ __html: applyInline(cell) }}
                    />
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    }
    tableBuffer = [];
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    // Table detection
    if (line.includes('|')) {
      flushList();
      tableBuffer.push(line);
      continue;
    } else if (tableBuffer.length > 0) {
      flushTable();
    }

    // List items
    if (/^[-*]\s/.test(line)) {
      listBuffer.push(line);
      continue;
    } else {
      flushList();
    }

    // Numbered list
    if (/^\d+\.\s/.test(line)) {
      const clean = line.replace(/^\d+\.\s/, '');
      const num = line.match(/^(\d+)/)?.[1];
      elements.push(
        <div key={keyI++} className="flex items-start gap-2 my-1">
          <span className="flex-shrink-0 w-5 h-5 rounded-full bg-blue-600 text-white text-xs flex items-center justify-center font-bold mt-0.5">
            {num}
          </span>
          <span className="text-sm text-gray-700" dangerouslySetInnerHTML={{ __html: applyInline(clean) }} />
        </div>
      );
      continue;
    }

    // Headings
    if (line.startsWith('### ')) {
      elements.push(
        <h3 key={keyI++} className="text-sm font-bold text-gray-800 mt-3 mb-1">
          {line.replace('### ', '')}
        </h3>
      );
      continue;
    }
    if (line.startsWith('## ')) {
      elements.push(
        <h2 key={keyI++} className="text-base font-bold text-gray-900 mt-3 mb-1">
          {line.replace('## ', '')}
        </h2>
      );
      continue;
    }
    if (line.startsWith('# ')) {
      elements.push(
        <h1 key={keyI++} className="text-lg font-black text-gray-900 mt-2 mb-1">
          {line.replace('# ', '')}
        </h1>
      );
      continue;
    }

    // Empty line
    if (line.trim() === '') {
      elements.push(<div key={keyI++} className="h-1" />);
      continue;
    }

    // Regular paragraph
    elements.push(
      <p key={keyI++} className="text-sm text-gray-700 leading-relaxed"
        dangerouslySetInnerHTML={{ __html: applyInline(line) }}
      />
    );
  }

  flushList();
  flushTable();

  return <>{elements}</>;
}

function applyInline(text: string): string {
  return text
    .replace(/\*\*(.+?)\*\*/g, '<strong class="font-semibold text-gray-900">$1</strong>')
    .replace(/\*(.+?)\*/g, '<em class="italic text-gray-600">$1</em>')
    .replace(/`(.+?)`/g, '<code class="bg-gray-100 text-blue-700 px-1 rounded text-xs font-mono">$1</code>');
}

const ThinkingIndicator: React.FC = () => (
  <div className="flex items-start gap-3 mb-4">
    <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center text-sm flex-shrink-0 shadow-sm">
      ⚽
    </div>
    <div className="bg-white border border-gray-100 rounded-2xl rounded-tl-sm px-4 py-3 shadow-sm">
      <div className="flex items-center gap-1.5">
        <div className="text-xs text-gray-500 mr-1">AI is thinking</div>
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="w-1.5 h-1.5 rounded-full bg-blue-500"
            style={{
              animation: 'bounce 1.2s ease-in-out infinite',
              animationDelay: `${i * 0.2}s`,
            }}
          />
        ))}
      </div>
    </div>
  </div>
);

const ChatWindow: React.FC<ChatWindowProps> = ({ messages, isThinking }) => {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isThinking]);

  if (messages.length === 0 && !isThinking) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
        <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center text-4xl mb-4 shadow-lg">
          ⚽
        </div>
        <h2 className="text-xl font-bold text-gray-900 mb-2">FIFA 2026 AI Assistant</h2>
        <p className="text-gray-500 text-sm max-w-sm">
          Ask me anything about navigation, transport, crowd updates, accessibility, or stadium operations. Available in 8+ languages!
        </p>
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          {['🗺️ Navigation', '🚇 Transport', '♿ Access', '🌍 Translate', '📊 Crowd'].map((tag) => (
            <span key={tag} className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-medium border border-blue-100">
              {tag}
            </span>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-1">
      {messages.map((msg) => (
        <div
          key={msg.id}
          className={`flex items-start gap-3 mb-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
        >
          {/* Avatar */}
          <div
            className={`w-8 h-8 rounded-xl flex items-center justify-center text-sm flex-shrink-0 shadow-sm ${
              msg.role === 'user'
                ? 'bg-gradient-to-br from-gray-700 to-gray-900 text-white'
                : 'bg-gradient-to-br from-blue-600 to-indigo-700 text-white'
            }`}
          >
            {msg.role === 'user' ? '👤' : '⚽'}
          </div>

          {/* Bubble */}
          <div
            className={`max-w-[85%] lg:max-w-[75%] ${
              msg.role === 'user'
                ? 'bg-gradient-to-br from-blue-600 to-indigo-700 text-white rounded-2xl rounded-tr-sm px-4 py-3 shadow-sm'
                : 'bg-white border border-gray-100 rounded-2xl rounded-tl-sm px-4 py-3 shadow-sm'
            }`}
          >
            {msg.role === 'user' ? (
              <p className="text-sm text-white">{msg.content}</p>
            ) : (
              <div className="text-sm">
                {msg.category && CATEGORY_CONFIG[msg.category] && (
                  <div className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold mb-2 ${CATEGORY_CONFIG[msg.category].color}`}>
                    <span>{CATEGORY_CONFIG[msg.category].icon}</span>
                    <span>{CATEGORY_CONFIG[msg.category].label}</span>
                  </div>
                )}
                {renderMarkdown(msg.content)}
              </div>
            )}

            <div className={`text-[10px] mt-1.5 ${msg.role === 'user' ? 'text-blue-200 text-right' : 'text-gray-400'}`}>
              {formatTime(msg.timestamp)}
            </div>
          </div>
        </div>
      ))}

      {isThinking && <ThinkingIndicator />}
      <div ref={bottomRef} />
    </div>
  );
};

export default ChatWindow;
