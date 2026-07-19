export type Persona = 'fan' | 'organizer' | 'volunteer' | 'staff';

export type Language = 'en' | 'es' | 'fr' | 'ar' | 'pt' | 'de' | 'zh' | 'hi';

export interface Message {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: Date;
  category?: MessageCategory;
}

export type MessageCategory =
  | 'navigation'
  | 'crowd'
  | 'accessibility'
  | 'transport'
  | 'sustainability'
  | 'multilingual'
  | 'operations'
  | 'general';

export interface CrowdAlert {
  id: string;
  zone: string;
  level: 'low' | 'medium' | 'high' | 'critical';
  message: string;
  timestamp: Date;
  action: string;
}

export interface TransportOption {
  id: string;
  type: 'metro' | 'bus' | 'shuttle' | 'bike' | 'walk';
  name: string;
  eta: number;
  crowdLevel: 'low' | 'medium' | 'high';
  eco: boolean;
  description: string;
}

export interface StadiumZone {
  id: string;
  name: string;
  capacity: number;
  current: number;
  status: 'open' | 'crowded' | 'restricted' | 'closed';
  facilities: string[];
}

export interface SustainabilityMetric {
  label: string;
  value: string;
  unit: string;
  icon: string;
  trend: 'up' | 'down' | 'stable';
  color: string;
}

export interface QuickAction {
  id: string;
  label: string;
  icon: string;
  prompt: string;
  category: MessageCategory;
}

export interface Match {
  id: string;
  team1: string;
  team2: string;
  flag1: string;
  flag2: string;
  stadium: string;
  city: string;
  time: string;
  date: string;
  status: 'upcoming' | 'live' | 'finished';
  score?: string;
}
