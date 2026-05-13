import { useState, useRef, useEffect } from 'react';

const s = {
  bubble: {
    position: 'fixed',
    bottom: 24,
    right: 24,
    width: 56,
    height: 56,
    borderRadius: '50%',
    background: 'var(--blue-mid)',
    color: '#fff',
    border: 'none',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 4px 20px rgba(37,99,235,0.4)',
    zIndex: 1000,
    transition: 'background 0.15s, transform 0.15s',
  },
  panel: {
    position: 'fixed',
    bottom: 92,
    right: 24,
    width: 360,
    maxHeight: 520,
    background: '#fff',
    borderRadius: 16,
    boxShadow: '0 8px 40px rgba(37,99,235,0.18)',
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
    zIndex: 1000,
  },
  panelHeader: {
    background: 'var(--blue-dark)',
    color: '#fff',
    padding: '1rem 1.25rem',
    display: 'flex',
    alignItems: 'center',
    gap: '0.6rem',
  },
  panelTitle: { fontWeight: 600, fontSize: '0.95rem', flex: 1 },
  panelSubtitle: { fontSize: '0.75rem', opacity: 0.75 },
  closeBtn: {
    background: 'none',
    border: 'none',
    color: '#fff',
    cursor: 'pointer',
    padding: 4,
    opacity: 0.8,
    lineHeight: 1,
  },
  messages: {
    flex: 1,
    overflowY: 'auto',
    padding: '1rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75rem',
    minHeight: 0,
    maxHeight: 360,
  },
  msgRow: (role) => ({
    display: 'flex',
    justifyContent: role === 'user' ? 'flex-end' : 'flex-start',
  }),
  bubble_msg: (role) => ({
    maxWidth: '80%',
    padding: '0.6rem 0.9rem',
    borderRadius: role === 'user' ? '14px 14px 4px 14px' : '14px 14px 14px 4px',
    background: role === 'user' ? 'var(--blue-mid)' : 'var(--blue-light)',
    color: role === 'user' ? '#fff' : 'var(--text-main)',
    fontSize: '0.875rem',
    lineHeight: 1.5,
    whiteSpace: 'pre-wrap',
    wordBreak: 'break-word',
  }),
  inputRow: {
    borderTop: '1.5px solid var(--border)',
    padding: '0.75rem',
    display: 'flex',
    gap: '0.5rem',
    background: '#fff',
  },
  textInput: {
    flex: 1,
    padding: '0.55rem 0.8rem',
    border: '1.5px solid var(--border)',
    borderRadius: 8,
    fontSize: '0.875rem',
    outline: 'none',
    resize: 'none',
    fontFamily: 'inherit',
    lineHeight: 1.4,
  },
  sendBtn: {
    padding: '0.55rem 1rem',
    background: 'var(--blue-mid)',
    color: '#fff',
    border: 'none',
    borderRadius: 8,
    cursor: 'pointer',
    fontWeight: 600,
    fontSize: '0.875rem',
    alignSelf: 'flex-end',
    transition: 'background 0.15s',
  },
  typing: {
    display: 'flex',
    gap: 4,
    padding: '0.6rem 0.9rem',
    background: 'var(--blue-light)',
    borderRadius: '14px 14px 14px 4px',
    alignSelf: 'flex-start',
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: '50%',
    background: 'var(--blue-mid)',
    animation: 'bounce 1.2s infinite',
  },
};

const globalStyle = `
  @keyframes bounce {
    0%, 80%, 100% { transform: translateY(0); opacity: 0.4; }
    40% { transform: translateY(-5px); opacity: 1; }
  }
`;

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Hi! I'm your IT assistant. How can I help you today?' },
  ]);
  const [input, setInput] = useState('');
  const [streaming, setStreaming] = useState(false);
  const bottomRef = useRef(null);
  const textareaRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, streaming]);

  async function send() {
    const text = input.trim();
    if (!text || streaming) return;

    const userMsg = { role: 'user', content: text };
    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setInput('');
    setStreaming(true);

    const apiMessages = nextMessages.map((m) => ({ role: m.role, content: m.content }));

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: apiMessages }),
      });

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let assistantText = '';

      setMessages((prev) => [...prev, { role: 'assistant', content: '' }]);

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        const lines = chunk.split('\n').filter((l) => l.startsWith('data: '));

        for (const line of lines) {
          const payload = line.slice(6);
          if (payload === '[DONE]') break;
          try {
            const { text, error } = JSON.parse(payload);
            if (error) throw new Error(error);
            assistantText += text;
            setMessages((prev) => {
              const updated = [...prev];
              updated[updated.length - 1] = { role: 'assistant', content: assistantText };
              return updated;
            });
          } catch {
            // skip malformed events
          }
        }
      }
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: 'Sorry, something went wrong. Please try again.' },
      ]);
    } finally {
      setStreaming(false);
    }
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  }

  return (
    <>
      <style>{globalStyle}</style>

      {open && (
        <div style={s.panel}>
          <div style={s.panelHeader}>
            <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round"
                d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"/>
            </svg>
            <div>
              <div style={s.panelTitle}>IT Assistant</div>
              <div style={s.panelSubtitle}>Powered by Claude</div>
            </div>
            <button style={s.closeBtn} onClick={() => setOpen(false)} aria-label="Close chat">✕</button>
          </div>

          <div style={s.messages}>
            {messages.map((msg, i) => (
              <div key={i} style={s.msgRow(msg.role)}>
                <div style={s.bubble_msg(msg.role)}>{msg.content}</div>
              </div>
            ))}
            {streaming && messages[messages.length - 1]?.content === '' && (
              <div style={s.typing}>
                <div style={{ ...s.dot, animationDelay: '0s' }} />
                <div style={{ ...s.dot, animationDelay: '0.2s' }} />
                <div style={{ ...s.dot, animationDelay: '0.4s' }} />
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          <div style={s.inputRow}>
            <textarea
              ref={textareaRef}
              style={s.textInput}
              rows={1}
              placeholder="Ask a question…"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              disabled={streaming}
            />
            <button
              style={{ ...s.sendBtn, opacity: streaming ? 0.5 : 1 }}
              onClick={send}
              disabled={streaming}
            >
              Send
            </button>
          </div>
        </div>
      )}

      <button
        style={{ ...s.bubble, transform: open ? 'scale(0.9)' : 'scale(1)' }}
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? 'Close chat' : 'Open IT Assistant chat'}
      >
        {open ? (
          <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12"/>
          </svg>
        ) : (
          <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round"
              d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"/>
          </svg>
        )}
      </button>
    </>
  );
}
