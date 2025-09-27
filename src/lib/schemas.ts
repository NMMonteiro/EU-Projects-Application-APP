import { z } from "zod";

export const partnerSchema = z.object({
  org_name: z.string().min(1, "Organisation name is required."),
  country: z.string().min(1, "Country is required."),
  type: z.enum(["NGO", "Public", "HEI", "SME"]),
});

export const projectProfileSchema = z.object({
  title: z.string().min(1, "Project title is required."),
  funding_scheme: z.string().min(1, "Funding scheme is required."),
  summary: z.string().min(1, "Project summary is required."),
  objectives: z.array(z.object({ value: z.string().min(1, "Objective cannot be empty.") })),
  activities: z.array(z.object({ value: z.string().min(1, "Activity cannot be empty.") })),
  partners: z.array(partnerSchema),
  countries: z.string().min(1, "Please list participating countries."),
  target_groups: z.string().min(1, "Target groups are required."),
  impact_KPIs: z.string().min(1, "Impact KPIs are required."),
  dissemination: z.string().min(1, "Dissemination plan is required."),
  risks: z.array(z.object({ value: z.string().min(1, "Risk description cannot be empty.") })),
  ethics: z.string().min(1, "Ethics considerations are required."),
  diversity: z.string().min(1, "Diversity and inclusion statement is required."),
});

export type ProjectProfileValues = z.infer<typeof projectProfileSchema>;