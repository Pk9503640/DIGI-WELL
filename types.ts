export interface Habit {
  id: number;
  text: string;
  completed: boolean;
}

export interface ScreenTimeData {
  day: string;
  hours: number;
}

export interface ChatMessage {
  sender: 'user' | 'ai';
  text: string;
}

export interface Resource {
    title: string;
    content: string;
}
