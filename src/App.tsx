import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { PhoneFrame } from './components/PhoneFrame';
import { BottomNav } from './components/BottomNav';
import { Toast } from './components/Toast';
import { PostComposerModal } from './components/PostComposerModal';
import { WelcomeScreen } from './screens/WelcomeScreen';
import { HomeScreen } from './screens/HomeScreen';
import { FeedScreen } from './screens/FeedScreen';
import { FamilyScreen } from './screens/FamilyScreen';
import { PhotosScreen } from './screens/PhotosScreen';
import { ChatScreen } from './screens/ChatScreen';
import { CalendarScreen } from './screens/CalendarScreen';
import { InfoScreen } from './screens/InfoScreen';
import { NotificationsScreen } from './screens/NotificationsScreen';
import { ProfileScreen } from './screens/ProfileScreen';
import type { SubScreenId, TabId } from './types';

const FamilyCircleAppContent: React.FC = () => {
  const { state } = useApp();
  const [activeTab, setActiveTab] = useState<TabId>('home');
  const [subScreen, setSubScreen] = useState<SubScreenId>('none');
  const [selectedChatId, setSelectedChatId] = useState<string | null>(null);
  const [inChatThread, setInChatThread] = useState(false);
  const [composerOpen, setComposerOpen] = useState(false);

  const unreadChatCount = state.chats.reduce((acc, c) => acc + c.unreadCount, 0);

  const handleSelectTab = (tab: TabId) => {
    setActiveTab(tab);
    setSubScreen('none');
    if (tab !== 'chat') {
      setSelectedChatId(null);
      setInChatThread(false);
    }
  };

  const handleOpenSubScreen = (screen: SubScreenId, param?: string) => {
    if (screen === 'chat-thread' && param) {
      setActiveTab('chat');
      setSelectedChatId(param);
      setSubScreen('none');
      return;
    }
    setSubScreen(screen);
  };

  const handleMessageMember = (memberId: string) => {
    const existingChat = state.chats.find(
      (c) => !c.isGroup && c.participantIds.includes(memberId)
    );
    setActiveTab('chat');
    setSubScreen('none');
    setSelectedChatId(existingChat ? existingChat.id : 'chat-family');
  };

  const handleNavigateFromNotification = (tab?: TabId, targetSub?: SubScreenId) => {
    if (tab) setActiveTab(tab);
    setSubScreen(targetSub || 'none');
  };

  const renderMainContent = () => {
    if (subScreen === 'feed') {
      return (
        <FeedScreen
          onBack={() => setSubScreen('none')}
          onOpenComposer={() => setComposerOpen(true)}
        />
      );
    }
    if (subScreen === 'calendar') {
      return <CalendarScreen onBack={() => setSubScreen('none')} />;
    }
    if (subScreen === 'info') {
      return <InfoScreen onBack={() => setSubScreen('none')} />;
    }
    if (subScreen === 'notifications') {
      return (
        <NotificationsScreen
          onBack={() => setSubScreen('none')}
          onNavigateFromNotification={handleNavigateFromNotification}
        />
      );
    }

    switch (activeTab) {
      case 'home':
        return (
          <HomeScreen
            onNavigateTab={handleSelectTab}
            onOpenSubScreen={handleOpenSubScreen}
          />
        );
      case 'family':
        return <FamilyScreen onMessageMember={handleMessageMember} />;
      case 'photos':
        return <PhotosScreen />;
      case 'chat':
        return (
          <ChatScreen
            initialChatId={selectedChatId}
            onClearInitialChat={() => setSelectedChatId(null)}
            onThreadActiveChange={setInChatThread}
          />
        );
      case 'profile':
        return <ProfileScreen />;
    }
  };

  if (!state.isAuthenticated) {
    return (
      <PhoneFrame>
        <WelcomeScreen />
      </PhoneFrame>
    );
  }

  return (
    <PhoneFrame>
      <Toast />
      <div className="flex-1 flex flex-col min-h-0 overflow-hidden">
        {renderMainContent()}
      </div>

      {!(activeTab === 'chat' && inChatThread) && (
        <BottomNav
          activeTab={activeTab}
          onSelectTab={handleSelectTab}
          onOpenComposer={() => setComposerOpen(true)}
          unreadChatCount={unreadChatCount}
        />
      )}

      <PostComposerModal
        isOpen={composerOpen}
        onClose={() => setComposerOpen(false)}
        onPostCreated={() => {
          setActiveTab('home');
          setSubScreen('feed');
        }}
      />
    </PhoneFrame>
  );
};

export function App() {
  return (
    <AppProvider>
      <FamilyCircleAppContent />
    </AppProvider>
  );
}

export default App;
