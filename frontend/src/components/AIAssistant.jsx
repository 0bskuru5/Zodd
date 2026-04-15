import { useState, useRef, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';

const aiResponses = {
  en: {
    greeting: 'Hello! I\'m Zodd AI. I can help you with security scanning, vulnerabilities, and general questions about the platform.',
    help: 'I can help you with:\n• Understanding scan results\n• Vulnerability explanations\n• How to fix security issues\n• Platform features\n• Best practices',
    scanHelp: 'To run a security scan:\n1. Go to New Scan\n2. Enter your target (GitHub URL or upload file)\n3. Select scan type (SAST or DAST)\n4. Click Start Scan',
    vulnerabilityHelp: 'Vulnerabilities are ranked by severity:\n🔴 Critical - Immediate action required\n🟠 High - Fix within days\n🟡 Medium - Fix within weeks\n🟢 Low - Fix when possible',
    fixHelp: 'To fix vulnerabilities:\n1. Click on a finding in scan detail\n2. Read the recommendation\n3. Fix the code\n4. Re-run the scan',
    default: 'I\'m not sure about that. Would you like me to explain vulnerabilities, help with scans, or show best practices?',
    thinking: 'Let me think about that...',
  },
  am: {
    greeting: 'ማሐሴ! የዞድ AI ነኝ። በደህንነት ስካን፣ ስንታውሾች፣ እና በፕላትፎርም አጠቃሚ ጥያቄዎች እሰካምርዎት።',
    help: 'ልከወዎት ይችላለሁ:\n• የስካን ውጤቶች መረዳት\n• የስንታውሽ ማብራራት\n• የደህንነት ችግሮችን እንዴታ ፈውስ\n• ፕላትፎርም ባህሮች\n• ልምድ አስመሳይ',
    scanHelp: 'የደህንነት ስካን ለማስኬድ:\n1. ወደ አዲስ ስካን ሂድ\n2. ዒላማህን አስገባ (GitHub URL ወይም ፋይል ላክ)\n3. ስካን አይነት ምረጥ (SAST ወይም DAST)\n4. ስካን ጀምር ጠቅ አድርግ',
    vulnerabilityHelp: 'ስንታውሾች በቁርስ ይመደባሉ:\n🔴 አስፈላጭ - አስቸሳይ እርምጫ ያስፈልጥ\n🟠 ከፍተኛ - በ� few days ውስጥ ፈውስ\n🟡 መካኒ - በሰለባው ውስጥ ፈውስ\n🟢 ዝቅተኛ - በሚችልበት ጊዜ ፈውስ',
    fixHelp: 'ስንታውሾችን ለፈውስ:\n1. በስካን ዝርዝር ላይ ላይለው ግኝት ጠቅ አድርግ\n2. ምክሩን እይ\n3. ኮድን ፈውስ\n4. ስካኑን ደገስ',
    default: 'ስለዚያ አላውቅም። ስንታውሾች ማብራራት፣ ከስካን ስለማግማት ወይም ልምድ አስመሳይ ፈልዬ ትፈልጥ?',
    thinking: 'እስታውም...',
  },
};

export const AIAssistant = () => {
  const { t, language } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const responses = aiResponses[language] || aiResponses.en;

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setMessages([{ role: 'ai', content: responses.greeting }]);
    }
  }, [isOpen, language]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;
    
    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setLoading(true);

    await new Promise(resolve => setTimeout(resolve, 500));

    let aiMessage = responses.default;
    const lowerInput = userMessage.toLowerCase();

    if (lowerInput.includes('help') || lowerInput.includes('ሓገዝ')) {
      aiMessage = responses.help;
    } else if (lowerInput.includes('scan') || lowerInput.includes('ስካን')) {
      aiMessage = responses.scanHelp;
    } else if (lowerInput.includes('vulnerability') || lowerInput.includes('ስንታውሽ') || lowerInput.includes('finding')) {
      aiMessage = responses.vulnerabilityHelp;
    } else if (lowerInput.includes('fix') || lowerInput.includes('repair') || lowerInput.includes('ፈውስ')) {
      aiMessage = responses.fixHelp;
    } else if (lowerInput.includes('hello') || lowerInput.includes('hi') || lowerInput.includes('ሰላም')) {
      aiMessage = 'Hello! How can I help you today?';
    } else if (lowerInput.includes('thanks') || lowerInput.includes('አመሰግና')) {
      aiMessage = 'You\'re welcome! Let me know if you need more help.';
    }

    setMessages(prev => [...prev, { role: 'ai', content: aiMessage }]);
    setLoading(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  if (!isOpen) {
    return (
      <button className="ai-assistant-fab" onClick={() => setIsOpen(true)} title="AI Assistant">
        🤖
        <span className="ai-badge">AI</span>
      </button>
    );
  }

  return (
    <div className="ai-assistant-panel">
      <div className="ai-header">
        <div className="ai-title">
          <span className="ai-icon">🤖</span>
          <span>Zodd AI Assistant</span>
        </div>
        <button className="ai-close" onClick={() => setIsOpen(false)}>×</button>
      </div>
      
      <div className="ai-messages">
        {messages.map((msg, idx) => (
          <div key={idx} className={`ai-message ${msg.role}`}>
            <div className="message-content">
              {msg.content.split('\n').map((line, i) => (
                <p key={i}>{line}</p>
              ))}
            </div>
          </div>
        ))}
        {loading && (
          <div className="ai-message ai">
            <div className="message-content thinking">
              <span className="typing-dot">.</span>
              <span className="typing-dot">.</span>
              <span className="typing-dot">.</span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>
      
      <div className="ai-input-area">
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder={language === 'am' ? 'ጥያቄ ጠይቅ...' : 'Ask a question...'}
          disabled={loading}
        />
        <button onClick={handleSend} disabled={loading || !input.trim()}>
          ➤
        </button>
      </div>
    </div>
  );
};

export default AIAssistant;