
import { useState } from 'react';

function AskAI() {
  const [question, setQuestion] = useState('');
  const [messages, setMessages] = useState([]);

  const handleSubmit = (event) => {
    event.preventDefault();

    const trimmedQuestion = question.trim();

    if (!trimmedQuestion) return;

    setMessages((prev) => [
      ...prev,
      { id: Date.now(), role: 'user', content: trimmedQuestion },
    ]);

    setQuestion('');

    // RAG/API integration will go here.
  };

  return (
    <section id="ai" className="ask-ai-section">
      <div className="ai-window">

        <div className="ai-window-titlebar">
          <div className="ai-window-controls" aria-hidden="true">
            <span className="control-red" />
            <span className="control-yellow" />
            <span className="control-green" />
          </div>

          <span className="ai-window-title">HK-INTELLIGENCE / PERSONALIZED RAG SYSTEM</span>
          <span className="ai-window-version">AI ASSISTANT CHATBOT</span>
        </div>

        <div className="ai-window-content">
          <p className="section-eyebrow">02 / ASK AI</p>

          <h2>
            Ask about my <span className="title-accent">work.</span>
          </h2>

          <p className="ai-description">
            An assistant for questions about my projects, skills and
            background.
          </p>

          <div className="ai-chat-area" aria-live="polite">
            {messages.length === 0 ? (
              <p className="ai-chat-placeholder">
                COMING SOON...
              </p>
            ) : (
              <div className="ai-messages">
                {messages.map((message) => (
                  <div
                    className={`ai-message ai-message-${message.role}`}
                    key={message.id}
                  >
                    {message.content}
                  </div>
                ))}
              </div>
            )}
          </div>

          <form className="ai-input-form" onSubmit={handleSubmit}>
            <textarea
              value={question}
              onChange={(event) => setQuestion(event.target.value)}
              placeholder="Ask me anything about this guy..."
              aria-label="Ask HK AI a question"
              rows={1}
            />

            <button type="submit" disabled={!question.trim()}>
              Send <span aria-hidden="true">↗</span>
            </button>
          </form>

          <p className="ai-input-note">
            Responses will be powered by my portfolio knowledge base only. PS: It doesnt know about my clothing preferences.
          </p>
        </div>

      </div>
    </section>
  );
}

export default AskAI;
