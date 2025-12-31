import React, { useState } from 'react';
import NavBar from './components/NavBar';
import TextToSpeechTab from './components/TextToSpeechTab';
import AgentsTab from './components/AgentsTab';
import SpeechToTextTab from './components/SpeechToTextTab';
import DubbingTab from './components/DubbingTab';
import MusicTab from './components/MusicTab';
import VoiceCloningTab from './components/VoiceCloningTab';
import AudioEnhancerTab from './components/AudioEnhancerTab';
import VideoGenerationTab from './components/VideoGenerationTab';
import PlaceholderTab from './components/PlaceholderTab';
import { AppTab } from './types';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AppTab>(AppTab.TTS);

  const renderContent = () => {
    switch (activeTab) {
      case AppTab.TTS:
        return <TextToSpeechTab />;
      case AppTab.AGENTS:
        return <AgentsTab />;
      case AppTab.STT:
        return <SpeechToTextTab />;
      case AppTab.MUSIC:
        return <MusicTab />;
      case AppTab.DUBBING:
        return <DubbingTab />;
      case AppTab.CLONING:
        return <VoiceCloningTab />;
      case AppTab.ENHANCER:
        return <AudioEnhancerTab />;
      case AppTab.VIDEO:
        return <VideoGenerationTab />;
      case AppTab.READER:
        return <PlaceholderTab title="ElevenReader" icon={<svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>} />;
      default:
        return <TextToSpeechTab />;
    }
  };

  return (
    <div className="min-h-screen bg-black text-gray-200 selection:bg-green-500/30 selection:text-white">
      <NavBar activeTab={activeTab} onTabChange={setActiveTab} />
      
      <main className="max-w-7xl mx-auto px-4 py-8">
        {renderContent()}
      </main>

      <footer className="border-t border-white/10 mt-12 py-8 text-center text-gray-600 text-sm">
        <p>© 2024 VoxUniverse AI. Powered by Google Gemini 2.5 Flash Technology.</p>
        <p className="mt-2">Use responsibly. Generated voices are artificial.</p>
      </footer>
    </div>
  );
};

export default App;