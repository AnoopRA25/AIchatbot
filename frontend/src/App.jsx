import { useState, useRef, useEffect } from 'react';
import axios from 'axios';
import { Send, Sparkles, UploadCloud, FileText, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import './index.css';

function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadStatus, setUploadStatus] = useState(null); // 'success' | 'error' | null
  const chatEndRef = useRef(null);
  const fileInputRef = useRef(null);
  
  const userId = 'user_123';

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    setMessages((prev) => [...prev, { role: 'user', content: input }]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await axios.post('http://localhost:5000/api/chat', { userId, message: input });
      setMessages(response.data.messages.filter(m => m.role !== 'system'));
    } catch (err) {
      console.error('Chat error:', err);
      setMessages((prev) => [
        ...prev, 
        { role: 'assistant', content: 'System Error. Check database connection.' }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setIsUploading(true);
    setUploadStatus(null);
    const formData = new FormData();
    formData.append('csvFile', file);

    try {
      await axios.post('http://localhost:5000/api/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setUploadStatus('success');
      setTimeout(() => setUploadStatus(null), 3000);
    } catch (err) {
      console.error('Upload Error:', err);
      setUploadStatus('error');
      setTimeout(() => setUploadStatus(null), 3000);
    } finally {
      setIsUploading(false);
      e.target.value = null; // reset input
    }
  };

  return (
    <>
      <div className="glow-orb orb-1"></div>
      <div className="glow-orb orb-2"></div>
      <div className="glow-orb orb-3"></div>

      <div className="main-chat-container">
        
        {/* Full-Screen Chat UI */}
        <motion.div 
          className="chat-pane"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring', stiffness: 100, damping: 20 }}
        >
          {/* Header */}
          <div className="chat-header">
            <div className="header-title">
              <Sparkles size={24} color="#f472b6" />
              <h2>Financial Oracle AI</h2>
            </div>
            
            <div className="header-actions">
              <input 
                type="file" 
                accept=".csv" 
                ref={fileInputRef} 
                style={{ display: 'none' }} 
                onChange={handleFileUpload} 
              />
              
              <button 
                className={`upload-btn ${uploadStatus === 'success' ? 'success' : uploadStatus === 'error' ? 'error' : ''}`}
                onClick={() => fileInputRef.current.click()}
                disabled={isUploading}
              >
                {isUploading ? (
                  <div className="spinner"></div>
                ) : uploadStatus === 'success' ? (
                  <><CheckCircle size={18} /> Uploaded</>
                ) : (
                  <><UploadCloud size={18} /> Upload CSV</>
                )}
              </button>
              
              <div className="status-container">
                <div className="status-indicator"></div>
                Online
              </div>
            </div>
          </div>
          
          {/* Chat History */}
          <div className="chat-history">
            <AnimatePresence>
              {messages.length === 0 && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }} 
                  animate={{ opacity: 1, y: 0 }}
                  className="welcome-card"
                >
                  <FileText size={40} color="#f472b6" className="welcome-icon" />
                  <h3>Welcome to the Oracle</h3>
                  <p>Upload a CSV using the button above to seed the database with company financial data. Then, simply ask me to compare revenues, track net income, or assess liabilities!</p>
                </motion.div>
              )}
              
              {messages.map((msg, idx) => (
                (msg.role !== 'system' && (
                  <motion.div 
                    key={idx} 
                    initial={{ opacity: 0, scale: 0.95, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    className={`message-wrap ${msg.role}`}
                  >
                    <div className="message-bubble">
                      {msg.content}
                    </div>
                  </motion.div>
                ))
              ))}
              
              {isLoading && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="message-wrap assistant"
                >
                  <div className="message-bubble">
                    <div className="typing-indicator">
                      <div className="typing-dot"></div>
                      <div className="typing-dot"></div>
                      <div className="typing-dot"></div>
                    </div>
                  </div>
                </motion.div>
              )}
              <div ref={chatEndRef} />
            </AnimatePresence>
          </div>

          {/* Input Area */}
          <div className="chat-input-area">
            <form onSubmit={handleSend} className="input-form">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask your query (e.g. Compare Apple and Tesla revenue)..."
                disabled={isLoading}
              />
              <button type="submit" disabled={isLoading || !input.trim()} className="send-btn">
                <Send size={18} strokeWidth={2.5} />
              </button>
            </form>
          </div>
        </motion.div>

      </div>
    </>
  );
}

export default App;
