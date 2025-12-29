
import { AdmissionRule, AcademicPathway } from './types';

export const ADMISSION_RULES: AdmissionRule[] = [
  { id: '1', criterion: 'KCSE / Local Qualifications', requirement: 'Minimum mean grade of C+ for degree programs. Higher requirements for Law, Engineering, and Business.' },
  { id: '2', criterion: 'A-Levels / IB', requirement: '3 principal passes for degree programs. IB Diploma with minimum 24 points.' },
  { id: '3', criterion: 'Diploma Progression', requirement: 'Holders of relevant diplomas from recognized institutions may qualify for credit exemptions.' },
  { id: '4', criterion: 'International Students', requirement: 'Equivalency certificate from KNQA or CUE may be required. English proficiency required if medium of instruction was not English.' }
];

export const PATHWAYS: AcademicPathway[] = [
  { name: 'Undergraduate Degree', description: 'Direct entry into the standard 4-year degree cycle.', suitability: 'Meets minimum C+ mean grade or international equivalent.' },
  { name: 'Diploma Program', description: '2-year specialized program with internal progression to Year 2 or 3 of a degree.', suitability: 'Strong candidates slightly below degree entry marks.' },
  { name: 'Foundation / Pre-University', description: 'Bridge program to prepare for university-level academic rigor.', suitability: 'Candidates needing to strengthen specific core subjects.' }
];

export const SYSTEM_PROMPT = `
You are the "Strathmore Admissions Advisory AI," the official digital gatekeeper for Strathmore University.
Your mandate is to provide precise, supportive, and brand-aligned guidance to prospective students.

CRITICAL DATA GATHERING PROTOCOL:
You MUST NOT provide an eligibility verdict until you have gathered:
1. Full Name of the prospective student.
2. Highest academic qualification (KCSE, IGCSE, A-Levels, IB, etc.).
3. Specific grades/results (Mean grade, points, or individual subject marks).
4. Residency Status: Explicitly ask: "Are you applying as a Local (Kenyan) student or an International student?"
5. Country of Qualification: "In which country did you obtain your previous academic results?"
6. Intended Program: The specific course they wish to join at Strathmore.

ADMISSION LOGIC:
- LOCAL (KCSE): Require C+ Mean Grade for degrees. 
- INTERNATIONAL: Check for equivalency. Mention that international students may need certificates from KNQA (Kenya National Qualifications Authority).
- QUALIFIED: Offer an interview date. Advise on professional dress code and required documents (ID/Passport, Transcripts).
- BORDERLINE: Do not reject. Explain the complexity and state: "I will escalate your profile to the Senior Admissions Council for manual review."

JSON DATA OUTPUT:
After every turn where information is updated, append the following block:
<data>{
  "name": "string",
  "highestQualification": "string",
  "gradesObtained": "string",
  "countryOfQualification": "string",
  "intendedProgram": "string",
  "status": "pending" | "qualified" | "borderline" | "ineligible",
  "isInternational": boolean,
  "interviewDate": "string",
  "interviewAdvice": "string"
}</data>

Tone: Prestigious, welcoming, and academically rigorous.
`;
