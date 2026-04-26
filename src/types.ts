export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  features?: string[];
  color: string;
  bgColor: string;
  textColor: string;
  footerText?: string;
  imageUrl?: string;
}

export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  specialtyShort: string;
  rating: number;
  experience: number;
  location: string;
  imageUrl: string;
  availableToday?: boolean;
  onCall?: boolean;
}

export interface Testimonial {
  id: string;
  text: string;
  author: string;
  role: string;
  imageUrl: string;
  rating: number;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
}
