
import React, { useState, useEffect, useRef } from 'react';
import Modal from './Modal';
import { ReportedItem, ChatMessage } from '../types';

interface ChatModalProps {
  isOpen: boolean;
  onClose: () => void;
  item: ReportedItem | null;
  messages: ChatMessage[];
  onSendMessage: (text: string) => void;
}

const ChatModal: React.FC<ChatModalProps> = ({ isOpen, onClose, item, messages, onSendMessage }) => {
  const [newMessage, setNewMessage] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages]);

  if (!item) return null;

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (newMessage.trim()) {
      onSendMessage(newMessage.trim());
      setNewMessage('');
    }
  };
  
  const getGreetingMessage = () => {
    if (item.status === 'lost') {
      return `Hola ${item.reporterName}, creo que encontré tu objeto: "${item.name}".`;
    }
    return `Hola ${item.reporterName}, estoy interesado en tu reporte sobre "${item.name}".`;
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`Chat sobre: ${item.name}`} size="md">
      <div className="flex flex-col h-[60vh]">
        <div className="flex-grow overflow-y-auto p-4 space-y-3 bg-neutral-100 rounded-md mb-4">
          {/* Initial system message */}
           <div className="flex justify-start">
              <div className="bg-primary text-white p-2 rounded-lg max-w-xs shadow">
                <p className="text-sm">
                  Estás chateando con <span className="font-semibold">{item.reporterName}</span> sobre <span className="font-semibold">"{item.name}"</span>.
                  Recuerda ser respetuoso y coordinar en un lugar seguro del colegio.
                </p>
              </div>
            </div>
          
          {messages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div
                className={`p-3 rounded-lg max-w-md shadow ${
                  msg.sender === 'user'
                    ? 'bg-secondary text-white'
                    : 'bg-white text-neutral-700 border border-neutral-200'
                }`}
              >
                <p className="text-sm">{msg.text}</p>
                <p className="text-xs opacity-70 mt-1 text-right">
                  {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>
        <form onSubmit={handleSendMessage} className="flex items-center space-x-2">
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Escribe tu mensaje..."
            className="flex-grow p-3 border border-neutral-300 rounded-lg focus:ring-primary focus:border-primary"
          />
          <button
            type="submit"
            className="bg-primary hover:bg-blue-600 text-white font-semibold p-3 rounded-lg shadow transition-colors"
            aria-label="Enviar mensaje"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
              <path d="M3.105 3.105a.5.5 0 0 1 .707-.707l14.142 14.142a.5.5 0 0 1-.707.707L3.105 3.812ZM3.452 2.048a.5.5 0 0 0-.452.452v5.038l3.788-3.787L3.452 2.048Zm13.097 5.038a.5.5 0 0 0-.452-.452L6.788 3.45l3.787 3.788v5.038a.5.5 0 0 0 .452.452l5.038-1.309X17.952 8.212Z" />
            </svg>
          </button>
        </form>
         <div className="mt-2 text-xs text-neutral-500">
            Sugerencia: <button type="button" onClick={() => setNewMessage(getGreetingMessage())} className="underline hover:text-primary">{getGreetingMessage()}</button>
        </div>
      </div>
    </Modal>
  );
};

export default ChatModal;
