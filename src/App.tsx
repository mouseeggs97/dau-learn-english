import { useEffect, useState } from 'react';
import { TOPICS } from './data/topics';
import type { AppSettings, Topic } from './types';
import {
  loadNavState,
  loadSettings,
  saveNavState,
  saveSettings,
  syncStateToUrl,
} from './services/storage';
import { playSoftWoodTap, speakPhrase, stopSpeaking } from './services/audio';
import { HomeShelf } from './components/HomeShelf';
import { TopicTray } from './components/TopicTray';
import { MomentCardView } from './components/MomentCardView';
import { ShowMeQuiz } from './components/ShowMeQuiz';
import { ParentGuideSheet } from './components/ParentGuideSheet';

export default function App() {
  const [initialNav] = useState(() => loadNavState(TOPICS));
  const [screen, setScreen] = useState(initialNav.screen);
  const [topicId, setTopicId] = useState<string | null>(initialNav.topicId);
  const [cardIndex, setCardIndex] = useState(initialNav.cardIndex);
  const [momentIndex, setMomentIndex] = useState(initialNav.momentIndex);
  const [parentOpen, setParentOpen] = useState(false);
  const [settings, setSettings] = useState<AppSettings>(() => loadSettings());

  // Persist navigation state + settings to localStorage and URL so refresh never loses state
  useEffect(() => {
    const nav = { screen, topicId, cardIndex, momentIndex };
    saveNavState(nav);
    saveSettings(settings);
    syncStateToUrl(TOPICS, nav, settings);
  }, [screen, topicId, cardIndex, momentIndex, settings]);

  const activeTopic: Topic | undefined = TOPICS.find((t) => t.id === topicId);
  const activeCard = activeTopic?.cards[cardIndex];
  const activeMoment = screen === 'card' ? activeCard?.moments[momentIndex] ?? null : null;

  const updateSettings = (next: AppSettings) => {
    setSettings(next);
    saveSettings(next);
  };

  const handleSelectTopic = (topic: Topic) => {
    playSoftWoodTap();
    setTopicId(topic.id);
    setCardIndex(0);
    setMomentIndex(0);
    setScreen('tray');
    void speakPhrase(topic.introSpeech, settings.speechRate);
  };

  const handleBackToShelf = () => {
    playSoftWoodTap();
    stopSpeaking();
    setScreen('shelf');
    setTopicId(null);
  };

  const handleSelectCard = (idx: number) => {
    playSoftWoodTap();
    setCardIndex(idx);
    setMomentIndex(0);
    setScreen('card');
  };

  const handleBackToTray = () => {
    playSoftWoodTap();
    stopSpeaking();
    setScreen('tray');
  };

  const handleStartQuiz = () => {
    playSoftWoodTap();
    stopSpeaking();
    setScreen('quiz');
  };

  const handleToggleSlowMode = () => {
    updateSettings({
      ...settings,
      speechRate: settings.speechRate === 0.75 ? 0.9 : 0.75,
    });
  };

  const handleCyclePronunciation = () => {
    const next =
      settings.pronunciationMode === 'vi'
        ? 'ipa'
        : settings.pronunciationMode === 'ipa'
          ? 'hidden'
          : 'vi';
    updateSettings({
      ...settings,
      pronunciationMode: next,
    });
  };

  return (
    <div className="app-shell">
      {screen === 'shelf' && (
        <HomeShelf
          topics={TOPICS}
          onSelectTopic={handleSelectTopic}
          onOpenParent={() => setParentOpen(true)}
        />
      )}

      {screen === 'tray' && activeTopic && (
        <TopicTray
          topic={activeTopic}
          showLabels={settings.showLabels}
          onBack={handleBackToShelf}
          onSelectCard={handleSelectCard}
          onStartQuiz={handleStartQuiz}
          onOpenParent={() => setParentOpen(true)}
        />
      )}

      {screen === 'card' && activeTopic && (
        <MomentCardView
          allTopics={TOPICS}
          topicId={activeTopic.id}
          cards={activeTopic.cards}
          cardIndex={cardIndex}
          momentIndex={momentIndex}
          speechRate={settings.speechRate}
          showLabels={settings.showLabels}
          pronunciationMode={settings.pronunciationMode}
          onToggleSlowMode={handleToggleSlowMode}
          onCyclePronunciation={handleCyclePronunciation}
          onBack={handleBackToTray}
          onChangeCard={(idx) => {
            setCardIndex(idx);
            setMomentIndex(0);
          }}
          onChangeMoment={(idx) => setMomentIndex(idx)}
          onSelectRelated={(nextTopicId, nextCardIndex, nextMomentIndex) => {
            setTopicId(nextTopicId);
            setCardIndex(nextCardIndex);
            setMomentIndex(nextMomentIndex);
          }}
          onOpenParent={() => setParentOpen(true)}
        />
      )}

      {screen === 'quiz' && activeTopic && (
        <ShowMeQuiz
          topic={activeTopic}
          choicesCount={settings.quizChoices}
          speechRate={settings.speechRate}
          showLabels={settings.showLabels}
          onBack={handleBackToTray}
          onOpenParent={() => setParentOpen(true)}
        />
      )}

      <ParentGuideSheet
        open={parentOpen}
        onClose={() => setParentOpen(false)}
        settings={settings}
        onChangeSettings={updateSettings}
        activeMoment={activeMoment}
      />
    </div>
  );
}
