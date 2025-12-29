
export enum Role {
  USER = 'user',
  MODEL = 'model',
  SYSTEM = 'system'
}

export interface Message {
  role: Role;
  text: string;
  timestamp: Date;
}

export interface GroundingSource {
  title: string;
  uri: string;
}

export interface StudentProfile {
  name?: string;
  highestQualification?: string;
  gradesObtained?: string;
  countryOfQualification?: string;
  intendedProgram?: string;
  isInternational?: boolean;
  status: 'pending' | 'qualified' | 'borderline' | 'ineligible';
  completedSteps: string[];
  interviewDate?: string;
  interviewAdvice?: string;
  sources?: GroundingSource[];
}

export interface AdmissionRule {
  id: string;
  criterion: string;
  requirement: string;
}

export interface AcademicPathway {
  name: string;
  description: string;
  suitability: string;
}
