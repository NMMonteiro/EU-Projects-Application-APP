import { z } from "zod";

export const partnerSchema = z.object({
  org_name: z.string().min(1, "Organisation name is required."),
  country: z.string().min(1, "Country is required."),
  type: z.enum(["NGO", "Public", "HEI", "SME"]),
});

export const projectProfileSchema = z.object({
  title: z.string().min(1, "Project title is required."),
  funding_scheme: z.string().min(1, "Funding scheme is required."),
  summary: z.string().optional(),
  objectives: z.array(z.object({ value: z.string().min(1, "This field cannot be empty.") })).optional(),
  activities: z.array(z.object({ value: z.string().min(1, "This field cannot be empty.") })).optional(),
  partners: z.array(partnerSchema).optional(),
  countries: z.string().optional(),
  target_groups: z.string().optional(),
  impact_KPIs: z.string().optional(),
  dissemination: z.string().optional(),
  risks: z.array(z.object({ value: z.string().min(1, "This field cannot be empty.") })).optional(),
  ethics: z.string().optional(),
  diversity: z.string().optional(),
});

export type ProjectProfileValues = z.infer<typeof projectProfileSchema>;