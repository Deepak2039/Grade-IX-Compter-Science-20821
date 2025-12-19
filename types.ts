
export interface Unit {
  id: number;
  title: string;
  page: number;
  description: string;
  topics: string[];
}

export interface Question {
  id: number;
  text: string;
  options: string[];
  correctAnswer: number;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
