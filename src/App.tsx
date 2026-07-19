import { useState, useCallback } from 'react';
import type { Message, Persona, Language } from './types';
import {
  FAN_QUICK_ACTIONS,
  ORGANIZER_QUICK_ACTIONS,
  VOLUNTEER_QUICK_ACTIONS,
  STAFF_QUICK_ACTIONS,
  GREETINGS,
} from './data/mockData';
import { processQuery } from './utils/aiEngine';

import Header from './components/Header';
import MatchBanner from './components/MatchBanner';
import StatsBar from './components/StatsBar';
import ChatWindow from './components/ChatWindow';
import ChatInput from './components/ChatInput';
import QuickActions from './components/QuickActions';
import Sidebar from './components/Sidebar';
import WelcomeModal from './components/WelcomeModal';

const QUICK_ACTIONS_MAP = {
  fan: FAN_QUICK_ACTIONS,
  organizer: ORGANIZER_QUICK_ACTIONS,
  volunteer: VOLUNTEER_QUICK_ACTIONS,
  staff: STAFF_QUICK_ACTIONS,
};

function generateId(): string {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

function getWelcomeMessage(persona: Persona, language: Language): Message {
  const personaGreets: Record<Persona, string> = {
    fan: `${GREETINGS[language]}\n\nI'm your **FIFA 2026 AI Assistant** 🏆\n\nI can help you with:\n- 🗺️ **Navigate** to your seat, facilities, food courts\n- 🚇 **Transport** – best eco-friendly routes\n- 👥 **Crowd updates** – avoid congested zones\n- ♿ **Accessibility** services\n- 🌐 **Translation** in 8+ languages\n\nTry a quick action below or just ask me anything!`,
    organizer: `**FIFA 2026 Operations AI – Organizer Mode** 📋\n\nReal-time intelligence at your fingertips:\n- 📊 **Live crowd analytics** across all zones\n- 🚨 **Automated alerts** with AI recommendations\n- 👥 **Smart staff allocation** optimization\n- 🌍 **Sustainability monitoring**\n- 🤖 **Predictive crowd flow** modeling\n\nWhat operational data do you need right now?`,
    volunteer: `**FIFA 2026 Volunteer Assistant** 🤝\n\nHello! I'm here to support your shift:\n- 📋 **Assignment details** and briefings\n- 🌐 **Real-time translation** in 8+ languages\n- 🆘 **Emergency protocols** – step by step\n- 🤝 **Fan assistance** guidance\n- 📝 **Incident reporting**\n\nHow can I help you serve our fans today?`,
    staff: `**FIFA 2026 Venue Staff Dashboard** 🏟️\n\nYour AI operations hub:\n- 🖥️ **Stadium status** – all systems live\n- 🚌 **Transport monitoring** real-time\n- 🏪 **Vendor & stock management**\n- 🔒 **Security briefings** by zone\n- ⚡ **Predictive maintenance** alerts\n\nAll systems operational. What do you need?`,
  };

  return {
    id: generateId(),
    role: 'assistant',
    content: personaGreets[persona],
    timestamp: new Date(),
    category: 'general',
  };
}

export default function App() {
  const [persona, setPersona] = useState<Persona>('fan');
  const [language, setLanguage] = useState<Language>('en');
  const [messages, setMessages] = useState<Message[]>([]);
  const [isThinking, setIsThinking] = useState(false);
  const [showWelcome, setShowWelcome] = useState(true);
  const [showSidebar, setShowSidebar] = useState(true);

  const handlePersonaSelect = useCallback((p: Persona) => {
    setPersona(p);
    setShowWelcome(false);
    setMessages([getWelcomeMessage(p, language)]);
  }, [language]);

  const handlePersonaChange = useCallback((p: Persona) => {
    setPersona(p);
    setMessages([getWelcomeMessage(p, language)]);
  }, [language]);

  const handleLanguageChange = useCallback((lang: Language) => {
    setLanguage(lang);
  }, []);

  const handleSend = useCallback(async (text: string) => {
    if (isThinking) return;

    const userMsg: Message = {
      id: generateId(),
      role: 'user',
      content: text,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setIsThinking(true);

    try {
      const result = await processQuery(text, persona, language);

      const assistantMsg: Message = {
        id: generateId(),
        role: 'assistant',
        content: result.content,
        timestamp: new Date(),
        category: result.category,
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: generateId(),
          role: 'assistant',
          content: '⚠️ I encountered an issue. Please try again!',
          timestamp: new Date(),
          category: 'general',
        },
      ]);
    } finally {
      setIsThinking(false);
    }
  }, [isThinking, persona, language]);

  const handleQuickAction = useCallback((prompt: string) => {
    handleSend(prompt);
  }, [handleSend]);

  const currentActions = QUICK_ACTIONS_MAP[persona];

  return (
    <div className="flex flex-col h-screen bg-gray-50 font-['Inter',sans-serif] overflow-hidden">
      {/* Welcome Modal */}
      {showWelcome && <WelcomeModal onSelect={handlePersonaSelect} />}

      {/* Header */}
      <Header
        persona={persona}
        language={language}
        onLanguageChange={handleLanguageChange}
        onPersonaChange={handlePersonaChange}
      />

      {/* Match Banner */}
      <MatchBanner />

      {/* Stats Bar */}
      <StatsBar />

      {/* Main Content */}
      <div className="flex flex-1 overflow-hidden">
        {/* Chat Area */}
        <div className="flex flex-col flex-1 min-w-0 overflow-hidden bg-gradient-to-b from-gray-50 to-white">
          {/* Chat Window */}
          <ChatWindow messages={messages} isThinking={isThinking} />

          {/* Quick Actions */}
          <QuickActions actions={currentActions} onSelect={handleQuickAction} />

          {/* Chat Input */}
          <ChatInput
            onSend={handleSend}
            disabled={isThinking}
            placeholder={
              persona === 'fan'
                ? 'Ask about your seat, food, transport, accessibility...'
                : persona === 'organizer'
                ? 'Request crowd report, staff deployment, sustainability data...'
                : persona === 'volunteer'
                ? 'Ask for translations, emergency protocols, assignments...'
                : 'Request operational status, transport, vendor reports...'
            }
          />
        </div>

        {/* Right Sidebar – Live Dashboard */}
        <div
          className={`flex-shrink-0 transition-all duration-300 ${
            showSidebar ? 'w-72 lg:w-80' : 'w-0'
          } overflow-hidden`}
        >
          {showSidebar && <Sidebar />}
        </div>

        {/* Sidebar Toggle Button */}
        <button
          onClick={() => setShowSidebar((s) => !s)}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-40 w-6 h-12 bg-white border border-gray-200 border-r-0 rounded-l-lg shadow-sm flex items-center justify-center text-gray-400 hover:text-gray-700 hover:bg-gray-50 transition-all"
          style={{ right: showSidebar ? '288px' : '0' }}
          title={showSidebar ? 'Hide dashboard' : 'Show dashboard'}
        >
          <svg
            className={`w-3 h-3 transition-transform ${showSidebar ? '' : 'rotate-180'}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  );
}
