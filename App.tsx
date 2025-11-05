import React, { useState, useEffect, useCallback } from 'react';
import { Habit, ScreenTimeData, ChatMessage, Resource } from './types';
import { INITIAL_HABITS, INITIAL_SCREEN_TIME_DATA } from './constants';
import { getCoachingMessage, generateWellnessTips, generateDailyFocus } from './services/geminiService';
import { Header } from './components/Header';
import { HabitTracker } from './components/HabitTracker';
import { AICoach } from './components/AICoach';
import { ProgressChart } from './components/ProgressChart';
import { ResourceLibrary } from './components/ResourceLibrary';
import { ScreenTimeLog } from './components/ScreenTimeLog';
import { DailyFocus } from './components/DailyFocus';
import { TabNavigation } from './components/TabNavigation';

// Helper to get initial state from localStorage
const getInitialState = <T,>(key: string, defaultValue: T): T => {
  try {
    const storedValue = localStorage.getItem(key);
    if (storedValue) {
      return JSON.parse(storedValue);
    }
  } catch (error) {
    console.error(`Error reading from localStorage for key "${key}":`, error);
  }
  return defaultValue;
};

function App() {
  const [habits, setHabits] = useState<Habit[]>(() => getInitialState('habits', INITIAL_HABITS));
  const [screenTimeData, setScreenTimeData] = useState<ScreenTimeData[]>(() => getInitialState('screenTimeData', INITIAL_SCREEN_TIME_DATA));
  const [coachMessages, setCoachMessages] = useState<ChatMessage[]>(() => getInitialState('coachMessages', [
    { sender: 'ai', text: "Hello! I'm here to help you on your digital wellness journey. How can I support you today?" }
  ]));
  
  const [resources, setResources] = useState<Resource[]>([]);
  const [dailyFocus, setDailyFocus] = useState('');
  const [isCoachLoading, setIsCoachLoading] = useState(false);
  const [isResourcesLoading, setIsResourcesLoading] = useState(true);
  const [isFocusLoading, setIsFocusLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'coach'>('dashboard');

  // --- Data Persistence Effects ---
  useEffect(() => {
    localStorage.setItem('habits', JSON.stringify(habits));
  }, [habits]);

  useEffect(() => {
    localStorage.setItem('screenTimeData', JSON.stringify(screenTimeData));
  }, [screenTimeData]);

  useEffect(() => {
    localStorage.setItem('coachMessages', JSON.stringify(coachMessages));
  }, [coachMessages]);


  // --- API Call Effects ---
  const fetchResources = useCallback(async () => {
    setIsResourcesLoading(true);
    const fetchedResources = await generateWellnessTips();
    setResources(fetchedResources);
    setIsResourcesLoading(false);
  }, []);
  
  const fetchDailyFocus = useCallback(async () => {
    setIsFocusLoading(true);
    const habitSummary = habits.map(h => `${h.text}: ${h.completed ? 'Done' : 'Pending'}`).join(', ');
    const screenTimeToday = screenTimeData.find(d => d.day === new Date().toLocaleDateString('en-US', { weekday: 'short' }))?.hours || 'Not logged';
    const activitySummary = `Habits: ${habitSummary}. Today's screen time: ${screenTimeToday} hours.`;
    const focusMessage = await generateDailyFocus(activitySummary);
    setDailyFocus(focusMessage);
    setIsFocusLoading(false);
  }, [habits, screenTimeData]);

  useEffect(() => {
    fetchResources();
    fetchDailyFocus();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // --- Event Handlers ---
  const handleToggleHabit = (id: number) => {
    setHabits(habits.map(habit =>
      habit.id === id ? { ...habit, completed: !habit.completed } : habit
    ));
  };

  const handleAddHabit = (text: string) => {
    const newHabit: Habit = {
      id: Date.now(),
      text,
      completed: false
    };
    setHabits([...habits, newHabit]);
  };
  
  const handleLogScreenTime = (hours: number) => {
    const today = new Date().toLocaleDateString('en-US', { weekday: 'short' });
    const existingDayIndex = screenTimeData.findIndex(d => d.day === today);
    let updatedData;
    if(existingDayIndex > -1) {
        updatedData = [...screenTimeData];
        updatedData[existingDayIndex] = {day: today, hours: hours};
    } else {
        // Shift week days
        updatedData = [...screenTimeData.slice(1), { day: today, hours }];
    }
    setScreenTimeData(updatedData);
  };

  const handleSendMessage = async (message: string, isThinkingMode: boolean) => {
    const newUserMessage: ChatMessage = { sender: 'user', text: message };
    setCoachMessages(prev => [...prev, newUserMessage]);
    setIsCoachLoading(true);

    const habitSummary = habits.map(h => `${h.text} (${h.completed ? 'Done' : 'Not Done'})`).join(', ');
    const aiResponse = await getCoachingMessage(message, habitSummary, isThinkingMode);

    const newAiMessage: ChatMessage = { sender: 'ai', text: aiResponse };
    setCoachMessages(prev => [...prev, newAiMessage]);
    setIsCoachLoading(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 p-4 sm:p-6 md:p-8 pb-24 lg:pb-8">
      <div className="max-w-7xl mx-auto">
        <Header />

        {/* Desktop Layout */}
        <main className="hidden lg:grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
              <DailyFocus message={dailyFocus} isLoading={isFocusLoading} />
              <HabitTracker habits={habits} onToggleHabit={handleToggleHabit} onAddHabit={handleAddHabit} />
              <ProgressChart screenTimeData={screenTimeData} habits={habits} />
              <ScreenTimeLog onLogScreenTime={handleLogScreenTime} />
          </div>
          <div className="lg:col-span-1 space-y-8 flex flex-col">
              <AICoach messages={coachMessages} onSendMessage={handleSendMessage} isLoading={isCoachLoading} />
              <ResourceLibrary resources={resources} isLoading={isResourcesLoading} />
          </div>
        </main>
        
        {/* Mobile Layout */}
        <main className="lg:hidden space-y-8">
          {activeTab === 'dashboard' && (
             <div className="space-y-8">
                <DailyFocus message={dailyFocus} isLoading={isFocusLoading} />
                <HabitTracker habits={habits} onToggleHabit={handleToggleHabit} onAddHabit={handleAddHabit} />
                <ScreenTimeLog onLogScreenTime={handleLogScreenTime} />
                <ProgressChart screenTimeData={screenTimeData} habits={habits} />
                <ResourceLibrary resources={resources} isLoading={isResourcesLoading} />
             </div>
          )}
          {activeTab === 'coach' && (
              <AICoach messages={coachMessages} onSendMessage={handleSendMessage} isLoading={isCoachLoading} />
          )}
        </main>
        
        <TabNavigation activeTab={activeTab} setActiveTab={setActiveTab} />
      </div>
    </div>
  );
}

export default App;