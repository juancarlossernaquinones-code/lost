import React, { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import ItemList from './components/ItemList';
import ReportItemModal from './components/ReportItemModal';
import ItemDetailModal from './components/ItemDetailModal';
import ChatModal from './components/ChatModal';
import FilterControls from './components/FilterControls';
import LoginPage from './components/LoginPage';
import { ReportedItem, ItemCategory, ItemStatus, ChatMessage, FilterState } from './types';
import { INITIAL_ITEMS_COUNT, APP_TITLE } from './constants';

// Helper function to generate dummy data
const generateDummyItem = (index: number): ReportedItem => {
  const statuses: ItemStatus[] = ['lost', 'found'];
  const categories = Object.values(ItemCategory);
  const randomStatus = statuses[index % statuses.length];
  const randomCategory = categories[index % categories.length];
  
  const namesLost = ["Mi cuaderno de Mate", "Llaves de casa", "Bufanda Roja", "Airpods Pro", "Libro de Ciencias"];
  const namesFound = ["Mochila Verde encontrada", "Reloj Deportivo", "Gorra Azul", "Termo con stickers", "Estuche de colores"];
  
  const name = randomStatus === 'lost' ? namesLost[index % namesLost.length] : namesFound[index % namesFound.length];
  
  return {
    id: `dummy-${Date.now()}-${index}`,
    status: randomStatus,
    name: `${name} #${index + 1}`,
    description: `Este es un objeto ${randomStatus === 'lost' ? 'perdido' : 'encontrado'} de prueba. Categoría: ${randomCategory}. Buscando a su dueño o a quien lo perdió. Tiene características especiales que solo el dueño conocerá.`,
    category: randomCategory,
    location: randomStatus === 'lost' ? `Perdido cerca de la Cafetería ${index+1}` : `Encontrado en el Gimnasio ${index+1}`,
    imageUrl: `https://picsum.photos/seed/${name.replace(/\s/g, '')}${index}/400/300`,
    reportedAt: new Date(Date.now() - Math.random() * 1000 * 60 * 60 * 24 * 7), // within last 7 days
    reporterName: `Usuario ${index + 1}`,
  };
};


const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [items, setItems] = useState<ReportedItem[]>([]);
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [isChatModalOpen, setIsChatModalOpen] = useState(false);
  
  const [selectedItem, setSelectedItem] = useState<ReportedItem | null>(null);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);

  const [filters, setFilters] = useState<FilterState>({
    status: 'all',
    category: 'all',
  });

  useEffect(() => {
    // Load initial dummy data
    const dummyItems = Array.from({ length: INITIAL_ITEMS_COUNT }, (_, i) => generateDummyItem(i));
    setItems(dummyItems);
  }, []);

  const handleLogin = () => {
    setIsAuthenticated(true);
  };

  const handleReportItem = useCallback((newItemData: Omit<ReportedItem, 'id' | 'reportedAt'>) => {
    const newItem: ReportedItem = {
      ...newItemData,
      id: `item-${Date.now()}`,
      reportedAt: new Date(),
    };
    setItems(prevItems => [newItem, ...prevItems]); // Add to the beginning to show newest first
  }, []);

  const handleOpenReportModal = () => setIsReportModalOpen(true);
  const handleCloseReportModal = () => setIsReportModalOpen(false);

  const handleViewDetails = (item: ReportedItem) => {
    setSelectedItem(item);
    setIsDetailModalOpen(true);
  };
  const handleCloseDetailModal = () => {
    setIsDetailModalOpen(false);
    setSelectedItem(null);
  };

  const handleStartChat = useCallback((itemToChat: ReportedItem) => {
    setSelectedItem(itemToChat);
    // Simulate loading/clearing previous chat messages for this item
    // In a real app, you would fetch chat history for itemToChat.id
    const existingMessages = localStorage.getItem(`chat_${itemToChat.id}`);
    setChatMessages(existingMessages ? JSON.parse(existingMessages) : []);
    setIsDetailModalOpen(false); // Close detail modal if open
    setIsChatModalOpen(true);
  }, []);
  
  const handleCloseChatModal = () => {
    setIsChatModalOpen(false);
    // setSelectedItem(null); // Keep selectedItem if you want to go back to details, or nullify
    // Don't clear messages here, they are tied to selectedItem
  };

  const handleSendMessage = (text: string) => {
    if (!selectedItem) return;
    const newMessage: ChatMessage = {
      id: `msg-${Date.now()}`,
      itemId: selectedItem.id,
      sender: 'user', // Current app user is always 'user' in this simulation
      text,
      timestamp: new Date(),
    };
    setChatMessages(prevMessages => {
        const updatedMessages = [...prevMessages, newMessage];
        localStorage.setItem(`chat_${selectedItem.id}`, JSON.stringify(updatedMessages)); // Persist to local storage
        return updatedMessages;
    });

    // Simulate a reply from the reporter after a short delay
    setTimeout(() => {
      if(isChatModalOpen && selectedItem) { // Check if chat is still open and item selected
        const replyMessage: ChatMessage = {
          id: `msg-${Date.now() + 1}`,
          itemId: selectedItem.id,
          sender: 'reporter',
          text: `Hola, gracias por tu mensaje sobre "${selectedItem.name}". ¿Podrías darme más detalles? (Respuesta automática)`,
          timestamp: new Date(),
        };
        setChatMessages(prevMessages => {
          const updatedMessages = [...prevMessages, replyMessage];
          localStorage.setItem(`chat_${selectedItem.id}`, JSON.stringify(updatedMessages));
          return updatedMessages;
        });
      }
    }, 1500);
  };
  
  const handleFilterChange = useCallback(<K extends keyof FilterState>(key: K, value: FilterState[K]) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  }, []);

  const filteredItems = items
    .filter(item => {
      const statusMatch = filters.status === 'all' || item.status === filters.status;
      const categoryMatch = filters.category === 'all' || item.category === filters.category;
      return statusMatch && categoryMatch;
    })
    .sort((a, b) => b.reportedAt.getTime() - a.reportedAt.getTime()); // Sort by newest first

  if (!isAuthenticated) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-neutral-100 flex flex-col">
      <Header onOpenReportModal={handleOpenReportModal} />
      
      <main className="container mx-auto p-4 md:p-6 flex-grow w-full">
        <FilterControls filters={filters} onFilterChange={handleFilterChange} />
        <ItemList items={filteredItems} onViewDetails={handleViewDetails} />
      </main>

      <footer className="bg-neutral-800 text-neutral-300 text-center p-4 text-sm">
        &copy; {new Date().getFullYear()} {APP_TITLE}. Un proyecto para la comunidad escolar.
      </footer>

      <ReportItemModal
        isOpen={isReportModalOpen}
        onClose={handleCloseReportModal}
        onReportItem={handleReportItem}
      />
      <ItemDetailModal
        isOpen={isDetailModalOpen}
        onClose={handleCloseDetailModal}
        item={selectedItem}
        onStartChat={handleStartChat}
      />
      <ChatModal
        isOpen={isChatModalOpen}
        onClose={handleCloseChatModal}
        item={selectedItem}
        messages={chatMessages}
        onSendMessage={handleSendMessage}
      />
    </div>
  );
};

export default App;
