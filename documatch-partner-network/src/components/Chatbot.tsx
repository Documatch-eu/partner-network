import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, X, Send, Sparkles, Bot, CornerDownLeft, Loader2 } from 'lucide-react';
import { Language } from '../types';

interface Message {
  role: 'user' | 'assistant';
  text: string;
}

interface ChatbotProps {
  language: Language;
}

const CHAT_TRANSLATIONS = {
  es: {
    headerTitle: 'Asistente Documatch',
    headerSubtitle: 'Asesor de Red IA',
    placeholder: 'Escribe tu pregunta...',
    quickQuestions: [
      '¿Qué integradores hay en España?',
      '¿Cuáles son las ventajas del Plan Premium?',
      '¿Cómo funciona el matching de Documatch?',
      '¿Qué especializaciones cubre la red?'
    ],
    greeting: '¡Hola! Soy tu Asistente de Documatch IA. Puedo ayudarte a encontrar integradores de software (GED/ECM, ERP, CRM) en Europa, explicarte cómo registrar tu empresa o detallar nuestros planes. ¿En qué te puedo ayudar hoy?',
    errorMessage: 'Lo siento, no he podido conectar con el servidor. Por favor, inténtalo de nuevo.',
    inputHint: 'Presiona Enter para enviar'
  },
  fr: {
    headerTitle: 'Assistant Documatch',
    headerSubtitle: 'Conseiller de réseau IA',
    placeholder: 'Écrivez votre question...',
    quickQuestions: [
      'Quels intégrateurs sont disponibles en France ?',
      'Quels sont les avantages du plan Premium ?',
      'Comment fonctionne le matching de Documatch ?',
      'Quelles spécialisations couvre le réseau ?'
    ],
    greeting: 'Bonjour ! Je suis votre Assistant Documatch IA. Je peux vous aider à trouver des intégrateurs de logiciels (GED/ECM, ERP, CRM) en Europe, à vous expliquer comment référencer votre entreprise ou à vous détailler nos offres. Comment puis-je vous aider ?',
    errorMessage: 'Désolé, impossible de se connecter au serveur. Veuillez réessayer.',
    inputHint: 'Appuyez sur Entrée pour envoyer'
  },
  en: {
    headerTitle: 'Documatch Assistant',
    headerSubtitle: 'AI Network Advisor',
    placeholder: 'Ask a question...',
    quickQuestions: [
      'What integrators are in Spain/Germany?',
      'What are the Premium Plan benefits?',
      'How does Documatch matching work?',
      'What technologies are covered?'
    ],
    greeting: 'Hello! I am your AI Documatch Assistant. I can help you find European software integrators (DMS/ECM, ERP, CRM), explain how to list your business, or detail our membership plans. How can I assist you today?',
    errorMessage: 'Sorry, I could not connect to the server. Please try again.',
    inputHint: 'Press Enter to send'
  }
};

export default function Chatbot({ language }: ChatbotProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [hasNewMessage, setHasNewMessage] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textInputRef = useRef<HTMLInputElement>(null);

  const t = CHAT_TRANSLATIONS[language] || CHAT_TRANSLATIONS.en;

  // Set initial greeting message
  useEffect(() => {
    setMessages([
      { role: 'assistant', text: t.greeting }
    ]);
  }, [language, t.greeting]);

  // Scroll to bottom helper
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  // Toggle chat window
  const toggleChat = () => {
    setIsOpen(!isOpen);
    if (!isOpen) {
      setHasNewMessage(false);
      // Focus input shortly after opening transition completes
      setTimeout(() => textInputRef.current?.focus(), 300);
    }
  };

  // Handle sending message
  const handleSendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || isLoading) return;

    // Clear input
    setInputValue('');

    // Append user message
    const updatedMessages: Message[] = [...messages, { role: 'user', text: trimmed }];
    setMessages(updatedMessages);
    setIsLoading(true);

    try {
      // Send chat history (excluding the very first welcome greeting to keep context clean)
      const chatHistoryForAPI = updatedMessages.slice(1).map(msg => ({
        role: msg.role,
        text: msg.text
      }));

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: trimmed,
          history: chatHistoryForAPI.slice(0, -1) // Everything except latest
        })
      });

      if (!response.ok) {
        throw new Error('API server error');
      }

      const data = await response.json();
      
      setMessages(prev => [...prev, {
        role: 'assistant',
        text: data.reply || 'No reply received.'
      }]);
    } catch (err) {
      console.error('Chat error:', err);
      setMessages(prev => [...prev, {
        role: 'assistant',
        text: t.errorMessage
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div id="documatch-chatbot" className="fixed bottom-6 right-6 z-50 font-sans">
      <AnimatePresence>
        {/* Chat Window Panel */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.95 }}
            transition={{ type: 'spring', damping: 25, stiffness: 220 }}
            className="absolute bottom-20 right-0 w-[90vw] sm:w-[420px] h-[600px] bg-white border border-slate-200 shadow-2xl rounded-2xl overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-5 py-4 flex items-center justify-between border-b border-blue-800 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center border border-white/20">
                    <Bot className="w-5 h-5 text-white" />
                  </div>
                  {/* Custom pulse online indicator */}
                  <span className="absolute bottom-0 right-0 block h-2.5 w-2.5 rounded-full bg-emerald-400 ring-2 ring-blue-600 animate-pulse"></span>
                </div>
                <div>
                  <h4 className="font-bold text-sm tracking-tight">{t.headerTitle}</h4>
                  <p className="text-[11px] text-blue-100 font-medium flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-amber-300 fill-amber-300" />
                    {t.headerSubtitle}
                  </p>
                </div>
              </div>
              <button
                onClick={toggleChat}
                className="text-white/80 hover:text-white bg-white/10 hover:bg-white/20 p-1.5 rounded-lg transition duration-200 cursor-pointer"
                aria-label="Close Chat"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Chat message content box */}
            <div className="flex-1 overflow-y-auto p-4 bg-slate-50/70 space-y-4">
              {messages.map((msg, index) => {
                const isAssistant = msg.role === 'assistant';
                return (
                  <div
                    key={index}
                    className={`flex ${isAssistant ? 'justify-start' : 'justify-end'} items-start gap-2`}
                  >
                    {isAssistant && (
                      <div className="w-7 h-7 rounded-full bg-blue-100 border border-blue-200 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Bot className="w-3.5 h-3.5 text-blue-600" />
                      </div>
                    )}
                    <div
                      className={`max-w-[78%] px-4 py-3 rounded-2xl shadow-sm text-sm leading-relaxed whitespace-pre-wrap ${
                        isAssistant
                          ? 'bg-white text-slate-800 border border-slate-100 rounded-tl-sm'
                          : 'bg-blue-600 text-white rounded-tr-sm'
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                );
              })}

              {/* Bot typing state indicator */}
              {isLoading && (
                <div className="flex justify-start items-start gap-2">
                  <div className="w-7 h-7 rounded-full bg-blue-100 border border-blue-200 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Bot className="w-3.5 h-3.5 text-blue-600" />
                  </div>
                  <div className="bg-white border border-slate-100 text-slate-500 px-4 py-3.5 rounded-2xl rounded-tl-sm flex items-center gap-2 shadow-sm">
                    <Loader2 className="w-4 h-4 animate-spin text-blue-600" />
                    <span className="text-xs font-semibold tracking-wide animate-pulse">Thinking...</span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Action prompts */}
            {messages.length === 1 && !isLoading && (
              <div className="bg-white px-4 py-3 border-t border-slate-100">
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">💡 Quick Actions</div>
                <div className="flex flex-wrap gap-1.5 max-h-[110px] overflow-y-auto">
                  {t.quickQuestions.map((q, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSendMessage(q)}
                      className="text-[12px] bg-slate-50 hover:bg-blue-50 text-slate-700 hover:text-blue-700 font-semibold px-3 py-1.5 rounded-xl border border-slate-200/80 hover:border-blue-200/80 transition duration-150 text-left active:scale-[0.98] cursor-pointer"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Input form */}
            <div className="bg-white border-t border-slate-100 p-3.5 flex flex-col gap-1.5">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendMessage(inputValue);
                }}
                className="flex items-center gap-2 relative"
              >
                <input
                  ref={textInputRef}
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder={t.placeholder}
                  className="flex-1 bg-slate-50 text-slate-800 text-sm placeholder:text-slate-400 px-4 py-3 pr-10 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-500 focus:bg-white transition duration-200 font-medium"
                />
                <button
                  type="submit"
                  disabled={!inputValue.trim() || isLoading}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-lg text-blue-600 hover:bg-blue-50 disabled:opacity-30 disabled:hover:bg-transparent transition duration-150 cursor-pointer"
                  title="Send message"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
              <div className="flex justify-between items-center px-1 text-[10px] font-medium text-slate-400">
                <span className="flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-amber-500" />
                  Gemini Powered
                </span>
                <span className="flex items-center gap-0.5">
                  {t.inputHint} <CornerDownLeft className="w-2.5 h-2.5" />
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Trigger Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={toggleChat}
        className={`w-14 h-14 rounded-full flex items-center justify-center shadow-xl cursor-pointer transition-all duration-300 relative ${
          isOpen 
            ? 'bg-slate-900 text-white hover:bg-slate-800' 
            : 'bg-blue-600 text-white hover:bg-blue-700'
        }`}
        aria-label="Toggle Chatbot"
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -45, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 45, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <X className="w-6 h-6" />
            </motion.div>
          ) : (
            <motion.div
              key="chat"
              initial={{ rotate: 45, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -45, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="relative"
            >
              <MessageSquare className="w-6 h-6" />
              {hasNewMessage && (
                <span className="absolute -top-1.5 -right-1.5 flex h-3.5 w-3.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-amber-500 border-2 border-white"></span>
                </span>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  );
}
