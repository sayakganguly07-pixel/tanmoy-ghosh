export type EventCategory = "cultural" | "sports";

export interface Event {
  id: string;
  title: string;
  date: string;
  time: string;
  venue: string;
  description: string;
  category: EventCategory;
  image?: string;
}

export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  available: string;
}

export interface Department {
  id: string;
  name: string;
  doctors: Doctor[];
}

export interface Hospital {
  id: string;
  name: string;
  address: string;
  phone: string;
  hours: string;
  emergency: boolean;
  departments: Department[];
}

export type ProjectStatus = "Completed" | "Ongoing";

export interface DevelopmentWork {
  id: string;
  title: string;
  location: string;
  status: ProjectStatus;
  description: string;
  progress?: number;
  image?: string;
}
