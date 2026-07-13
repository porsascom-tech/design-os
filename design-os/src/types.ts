export interface Pillar {
  id: string;
  name: string;
  label: string;
  description: string;
  angle: number; // angle in degrees for radial placement
}

export interface CaseStudy {
  id: string;
  industry: string;
  title: string;
  description: string;
  points: string[];
  imageAlt: string;
  imageUrl: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
}

export interface ProcessStep {
  id: string;
  stepNumber: string;
  title: string;
  description: string;
}

export interface ConsultationSubmission {
  company: string;
  name: string;
  email: string;
  notes: string;
  submittedAt: string;
}

export interface DownloadSubmission {
  name: string;
  email: string;
  role: string;
  submittedAt: string;
}
