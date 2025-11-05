import { Habit, ScreenTimeData } from './types';

export const INITIAL_HABITS: Habit[] = [
  { id: 1, text: 'Read a book for 20 minutes', completed: false },
  { id: 2, text: 'Go for a walk without my phone', completed: true },
  { id: 3, text: 'No screens 1 hour before bed', completed: false },
  { id: 4, text: 'Meditate for 10 minutes', completed: false },
];

export const INITIAL_SCREEN_TIME_DATA: ScreenTimeData[] = [
  { day: 'Mon', hours: 6 },
  { day: 'Tue', hours: 7.5 },
  { day: 'Wed', hours: 5 },
  { day: 'Thu', hours: 6 },
  { day: 'Fri', hours: 8 },
  { day: 'Sat', hours: 4 },
  { day: 'Sun', hours: 5.5 },
];

export const AI_SYSTEM_INSTRUCTION = `You are an AI Digital Well-being Coach. Your tone is calm, encouraging, and supportive. 
Provide practical, actionable advice for reducing screen time and building healthy habits. 
Keep responses concise for quick queries, but be thorough and thoughtful for complex requests. Format responses with markdown for readability. 
Do not start your response with a greeting like 'Hello' or 'Of course!'. Dive straight into the advice.`;

export const WELLNESS_TIPS_PROMPT = `Generate 3 concise and actionable tips for digital well-being.
Each tip should have a 'title' and a short 'content' paragraph.`;

export const DAILY_FOCUS_PROMPT = `Based on the user's recent activity, generate a single, positive, and motivational focus for the day. Make it short (2-3 sentences) and encouraging. Frame it as "Today's Focus:".`;
