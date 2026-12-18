import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Bot, User, Loader2, ArrowUpRight, RotateCcw } from 'lucide-react';
import { siteConfig } from '../../data/site';
import { Dialog } from '../../../components/ui/dialog';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

const SUGGESTED_PROMPTS = [
  'What services do you offer?',
  'How long does a project take?',
  'Where do you work?',
  'I want to start a project.',
];

const INITIAL_MESSAGE: ChatMessage = {
  id: 'welcome',
  role: 'assistant',
  content: "Hi! I'm the ExDevX assistant. What are you looking to build?",
  timestamp: 'Just now',
};

/**
 * Lightweight helper to format basic markdown (bold text, lists, linebreaks)
 * without pulling in heavy markdown parser dependencies.
 */
function FormattedMessage({ text }: { text: string }) {
  const lines = text.split('\n');

  return (
    <div className="space-y-1.5 text-xs sm:text-sm leading-relaxed">
      {lines.map((line, lineIdx) => {
        const trimmed = line.trim();
        if (!trimmed) {
          return <div key={lineIdx} className="h-1" />;
        }

        // Bullet point line
        const isBullet = trimmed.startsWith('- ') || trimmed.startsWith('• ') || trimmed.startsWith('* ');
        const cleanContent = isBullet ? trimmed.replace(/^[-•*]\s+/, '') : trimmed;

        // Simple bold parser (**text**)
        const parts = cleanContent.split(/(\*\*[^*]+\*\*)/g);

        const renderedLine = (
          <span>
            {parts.map((part, pIdx) => {
              if (part.startsWith('**') && part.endsWith('**')) {
                return (
                  <strong key={pIdx} className="font-semibold text-[var(--on-surface)]">
                    {part.slice(2, -2)}
                  </strong>
                );
              }
              return <span key={pIdx}>{part}</span>;
            })}
          </span>
        );

        if (isBullet) {
          return (
            <div key={lineIdx} className="flex items-start gap-1.5 pl-1">
              <span className="text-[var(--text-secondary)] font-bold shrink-0 mt-0.5">•</span>
              <span>{renderedLine}</span>
            </div>
          );
        }

        return <p key={lineIdx}>{renderedLine}</p>;
      })}
    </div>
  );
}

export const ChatWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);

  // Auto-scroll to bottom of conversation
  const scrollToBottom = (smooth = true) => {
    messagesEndRef.current?.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom(false);
      // Focus input when opened
      setTimeout(() => inputRef.current?.focus(), 100);
    } else if (wasOpen.current) {
      triggerRef.current?.focus();
    }
    wasOpen.current = isOpen;
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      scrollToBottom(true);
    }
  }, [messages, isLoading]);

  // Keyboard accessibility: close on Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const sendMessage = async (textToSend: string) => {
    const message = textToSend.trim();
    if (!message || isLoading) return;

    setInputValue('');
    setHasError(false);

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: message,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setIsLoading(true);

    try {
      // Map history for server endpoint
      const historyPayload = newMessages.slice(1, -1).slice(-20).map((m) => ({
        role: m.role,
        content: m.content.slice(0, 2000),
      }));

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message,
          messages: historyPayload,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || `Error ${res.status}`);
      }

      const replyContent =
        data.text ||
        "I'm here to help! Feel free to describe your project or connect with our team at hello@exdevx.in.";

      const assistantMsg: ChatMessage = {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        content: replyContent,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch {
      console.error('Chat request failed');
      setHasError(true);
      const errorMsg: ChatMessage = {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        content:
          `I encountered an issue connecting right now. You can reach Abhay Jadhav directly via email at hello@exdevx.in or on WhatsApp at ${siteConfig.contact.whatsapp}.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(inputValue);
  };

  const handlePromptClick = (prompt: string) => {
    sendMessage(prompt);
  };

  const resetChat = () => {
    setMessages([INITIAL_MESSAGE]);
    setHasError(false);
    setInputValue('');
  };

  return (
    <div className="print:hidden font-sans">
      {!isOpen && (
        <button
          ref={triggerRef}
          type="button"
          onClick={() => setIsOpen(true)}
          className="fixed bottom-[20px] right-[20px] z-50 inline-flex h-10 cursor-pointer items-center gap-[8px] rounded-[6px] bg-[var(--primary)] px-[14px] text-[14px] font-medium text-[var(--on-primary)] shadow-[var(--shadow-raised)] transition-colors duration-150 hover:bg-[var(--primary-hover)] focus-ring"
          aria-label="Open ExDevX AI assistant"
          aria-expanded={isOpen}
        >
          <MessageSquare className="size-4 text-[var(--on-primary)]" aria-hidden="true" />
          <span className="hidden sm:inline">Ask ExDevX</span>
        </button>
      )}

      {isOpen && (
        <Dialog
          open={isOpen}
          onClose={() => setIsOpen(false)}
          title="ExDevX Assistant"
          className="fixed bottom-[12px] right-[12px] z-50 flex h-[620px] max-h-[calc(100dvh-24px)] w-[calc(100vw-24px)] max-w-none flex-col overflow-hidden rounded-[20px] bg-[var(--surface-container-low)] p-0 shadow-[var(--shadow-raised)] sm:bottom-[20px] sm:right-[20px] sm:h-[580px] sm:w-[400px] [&>h2:first-child]:sr-only"
        >
          <div ref={panelRef} className="flex min-h-0 flex-1 flex-col overflow-hidden">
            <div className="flex items-center justify-between gap-[12px] border-b border-[var(--outline)] bg-[var(--surface-container-low)] px-[16px] py-[10px]">
              <div className="flex min-w-0 items-center gap-[10px]">
                <div className="flex size-8 shrink-0 items-center justify-center rounded-[6px] bg-[var(--background)] text-[var(--on-surface)] shadow-[var(--shadow-outline)]">
                  <Bot className="size-4" aria-hidden="true" />
                </div>
                <h3 className="truncate font-display text-[14px] font-medium leading-[1.43] text-[var(--on-surface)]">
                  ExDevX Assistant
                </h3>
              </div>

              <div className="flex shrink-0 items-center gap-[2px]">
                <button
                  type="button"
                  onClick={resetChat}
                  title="Restart conversation"
                  className="flex size-9 cursor-pointer items-center justify-center rounded-[6px] text-[var(--on-surface-variant)] transition-colors duration-150 hover:bg-[var(--outline-hover)] hover:text-[var(--on-surface)] focus-ring"
                  aria-label="Restart conversation"
                >
                  <RotateCcw className="size-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="flex size-9 cursor-pointer items-center justify-center rounded-[6px] text-[var(--on-surface-variant)] transition-colors duration-150 hover:bg-[var(--outline-hover)] hover:text-[var(--on-surface)] focus-ring"
                  aria-label="Close chat panel"
                >
                  <X className="size-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="flex-1 space-y-[12px] overflow-y-auto overscroll-contain bg-[var(--background)] p-[16px]">
              {messages.map((msg) => {
                const isUser = msg.role === 'user';
                return (
                  <div
                    key={msg.id}
                    className={`flex items-start gap-[10px] ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
                  >
                    <div
                      className={`mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-[6px] ${
                        isUser
                          ? 'bg-[var(--surface-container)] text-[var(--on-surface)]'
                          : 'bg-[var(--surface-container-low)] text-[var(--on-surface)] shadow-[var(--shadow-outline)]'
                      }`}
                      aria-hidden="true"
                    >
                      {isUser ? <User className="size-3" /> : <Bot className="size-3.5" />}
                    </div>

                    <div className={`flex max-w-[84%] min-w-0 flex-col ${isUser ? 'items-end' : 'items-start'}`}>
                      <div
                        className={`max-w-full rounded-[6px] px-[12px] py-[10px] text-[14px] leading-[1.43] ${
                          isUser
                            ? 'bg-[var(--surface-container)] text-[var(--on-surface)]'
                            : 'bg-[var(--surface-container-low)] text-[var(--on-surface)] shadow-[var(--shadow-outline)]'
                        }`}
                      >
                        {isUser ? (
                          <p className="whitespace-pre-wrap break-words">{msg.content}</p>
                        ) : (
                          <FormattedMessage text={msg.content} />
                        )}
                      </div>
                      <div className={`mt-[4px] px-[2px] font-mono text-[11px] leading-[1.4] text-[var(--on-surface-muted)] ${isUser ? 'text-right' : 'text-left'}`}>
                        {msg.timestamp}
                      </div>
                    </div>
                  </div>
                );
              })}

              {messages.length === 1 && (
                <div className="space-y-[8px] pt-[4px]">
                  <p className="ds-code">Suggested inquiries</p>
                  <div className="flex flex-wrap gap-[6px]">
                    {SUGGESTED_PROMPTS.map((prompt) => (
                      <button
                        key={prompt}
                        type="button"
                        onClick={() => handlePromptClick(prompt)}
                        className="group inline-flex min-h-9 max-w-full cursor-pointer items-center gap-[6px] rounded-[6px] bg-[var(--surface-container-low)] px-[10px] py-[6px] text-left text-[14px] leading-[1.43] text-[var(--on-surface)] shadow-[var(--shadow-outline)] transition-colors duration-150 hover:bg-[var(--outline-hover)] focus-ring"
                      >
                        <span className="break-words">{prompt}</span>
                        <ArrowUpRight className="size-3.5 shrink-0 text-[var(--on-surface-variant)] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {isLoading && (
                <div className="flex items-center gap-[8px] pl-[34px] text-[14px] text-[var(--on-surface-variant)]">
                  <Loader2 className="size-3.5 animate-spin text-[var(--on-surface)]" aria-hidden="true" />
                  <span>Thinking…</span>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-x-[12px] gap-y-[4px] border-t border-[var(--outline)] bg-[var(--surface-container-low)] px-[16px] py-[10px] text-[13px] text-[var(--on-surface-variant)]">
              <span>Direct WhatsApp</span>
              <a
                href={siteConfig.contact.whatsappFormatted}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1 font-medium text-[var(--on-surface)] transition-colors duration-150 hover:text-[var(--on-surface-variant)] focus-ring"
              >
                {siteConfig.contact.phone}
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="border-t border-[var(--outline)] bg-[var(--surface-container-low)] p-[12px]">
              <form onSubmit={handleFormSubmit} className="flex items-center gap-[8px]">
                <input
                  ref={inputRef}
                  type="text"
                  value={inputValue}
                  maxLength={2000}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Ask about services, timelines…"
                  disabled={isLoading}
                  aria-label="Message ExDevX Assistant"
                  className="h-10 flex-1 rounded-[6px] bg-[var(--background)] px-[12px] text-[14px] text-[var(--on-surface)] shadow-[var(--shadow-outline)] transition-shadow duration-150 placeholder:text-[var(--on-surface-muted)] focus:outline-2 focus:outline-offset-0 focus:outline-[var(--focus-ring)] disabled:opacity-50"
                />
                <button
                  type="submit"
                  disabled={!inputValue.trim() || isLoading}
                  aria-label="Send message"
                  className="flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-[6px] bg-[var(--primary)] text-[var(--on-primary)] transition-colors duration-150 hover:bg-[var(--primary-hover)] disabled:pointer-events-none disabled:opacity-40 focus-ring"
                >
                  <Send className="size-4" aria-hidden="true" />
                </button>
              </form>
            </div>
          </div>
        </Dialog>
      )}
    </div>
  );
};

export default ChatWidget;
