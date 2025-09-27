import { serve } from "https://deno.land/std@0.190.0/http/server.ts"

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders })
  }

  try {
    const { projectProfile, selectedOutput } = await req.json();

    if (!projectProfile || !selectedOutput) {
      throw new Error("Missing project profile or selected output.");
    }

    let applicationText = `# ${projectProfile.title || 'Untitled Project'}\n\n`;
    applicationText += `**Funding Scheme:** ${projectProfile.funding_scheme || 'Not specified'}\n\n`;
    applicationText += `## 1. Project Summary\n\n${projectProfile.summary || 'No summary provided.'}\n\n`;
    
    if (projectProfile.objectives && projectProfile.objectives.length > 0) {
      applicationText += `## 2. Project Objectives\n\n`;
      projectProfile.objectives.forEach((obj) => {
        applicationText += `* ${obj.value}\n`;
      });
      applicationText += `\n`;
    }

    applicationText += `## 3. Key Project Output\n\n`;
    applicationText += `### ${selectedOutput.title}\n\n`;
    applicationText += `${selectedOutput.description}\n\n`;

    if (projectProfile.activities && projectProfile.activities.length > 0) {
      applicationText += `## 4. Main Activities / Work Plan\n\n`;
      projectProfile.activities.forEach((act) => {
        applicationText += `* ${act.value}\n`;
      });
      applicationText += `\n`;
    }

    if (projectProfile.target_groups) {
      applicationText += `## 5. Target Groups\n\n${projectProfile.target_groups}\n\n`;
    }

    if (projectProfile.impact_KPIs) {
      applicationText += `## 6. Impact and KPIs\n\n${projectProfile.impact_KPIs}\n\n`;
    }

    if (projectProfile.risks && projectProfile.risks.length > 0) {
      applicationText += `## 7. Risk Assessment\n\n`;
      projectProfile.risks.forEach((risk) => {
        applicationText += `* ${risk.value}\n`;
      });
      applicationText += `\n`;
    }

    return new Response(
      JSON.stringify({ applicationText }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  } catch (error) {
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  }
})