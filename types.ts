export type TravelType = 'Solo' | 'Family' | 'Friends' | 'Budget' | 'Luxury';
export type Language = 'English' | 'Urdu';

export interface TripDetails {
  destination: string;
  travelType: TravelType;
  duration: number;
  language: Language;
}

export interface Message {
  id: string;
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}

export const TRAVEL_TYPES: TravelType[] = ['Solo', 'Family', 'Friends', 'Budget', 'Luxury'];
export const LANGUAGES: Language[] = ['English', 'Urdu'];
