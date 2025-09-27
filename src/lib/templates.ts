import { ProjectProfileValues } from "@/lib/schemas";

export type FormFieldType = 'text' | 'textarea' | 'array';

export interface FormFieldConfig {
  name: keyof ProjectProfileValues;
  label: string;
  type: FormFieldType;
  placeholder?: string;
}

export const templates: Record<string, FormFieldConfig[]> = {
  "default": [
    { name: 'summary', label: 'Project Summary', type: 'textarea' },
    { name: 'objectives', label: 'Objectives', type: 'array', placeholder: 'Objective' },
    { name: 'activities', label: 'Activities / Workplan', type: 'array', placeholder: 'Activity' },
  ],
  "CIF – Civic Innovation Fund": [
    { name: 'summary', label: 'Project Summary (Focus on Innovation)', type: 'textarea' },
    { name: 'objectives', label: 'Objectives', type: 'array', placeholder: 'Objective' },
    { name: 'activities', label: 'Activities / Workplan', type: 'array', placeholder: 'Activity' },
    { name: 'target_groups', label: 'Target Groups', type: 'textarea' },
    { name: 'impact_KPIs', label: 'Impact & KPIs', type: 'textarea' },
    { name: 'risks', label: 'Risks', type: 'array', placeholder: 'Potential risk' },
  ],
  "EVZ – Young Civil Societies for Democracy": [
    { name: 'summary', label: 'Project Summary (Focus on Youth)', type: 'textarea' },
    { name: 'objectives', label: 'Objectives', type: 'array', placeholder: 'Objective' },
    { name: 'activities', label: 'Activities / Workplan', type: 'array', placeholder: 'Activity' },
    { name: 'target_groups', label: 'Target Groups', type: 'textarea' },
    { name: 'ethics', label: 'Ethics Considerations', type: 'textarea' },
    { name: 'diversity', label: 'Diversity & Inclusion', type: 'textarea' },
  ],
  "Horizon Europe – Cluster 2 (Democracy)": [
    { name: 'summary', label: 'Abstract (Horizon Europe Specific)', type: 'textarea' },
    { name: 'objectives', label: 'Objectives', type: 'array', placeholder: 'Objective' },
    { name: 'activities', label: 'Work Packages', type: 'array', placeholder: 'Work Package' },
    { name: 'target_groups', label: 'Target Groups & Stakeholders', type: 'textarea' },
    { name: 'impact_KPIs', label: 'Impact Pathways & KPIs', type: 'textarea' },
    { name: 'dissemination', label: 'Dissemination, Exploitation & Communication', type: 'textarea' },
    { name: 'risks', label: 'Risks & Mitigation Measures', type: 'array', placeholder: 'Potential risk' },
    { name: 'ethics', label: 'Ethics & Data Management', type: 'textarea' },
  ]
};