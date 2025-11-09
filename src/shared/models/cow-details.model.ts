export interface CowDetailsModel {
  earTag: string;
  sex: 'Male' | 'Female';
  pen: string;
  status: 'Active' | 'In Treatment' | 'Deceased';
  lastEventDate: string;
  weight?: number;
  events?: { date: string; description: string }[];
}
