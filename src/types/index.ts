export interface Project {
  title: string;
  summary: string;
  objectives: string[];
  activities: string[];
  timeline: string;
  countries: string[];
  target_groups: string[];
  ethics: string;
  diversity: string;
  impact_KPIs: string[];
  dissemination: string;
  risks: string[];
}

export interface Partner {
  org_name: string;
  country: string;
  role: string;
  type: 'NGO' | 'public' | 'HEI' | 'SME';
  reg_no: string;
  website: string;
}

export interface BudgetLine {
  category: string;
  amount: number;
  funding_scheme: string;
  justification: string;
}

export interface Attachment {
  type: string;
  file_ref: string;
}

export interface SchemeSettings {
  id: string;
  name: string;
  limits: { [field: string]: number };
  requiredDocs: string[];
  constraints: string[];
}