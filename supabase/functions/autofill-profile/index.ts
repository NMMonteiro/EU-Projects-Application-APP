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
    const formData = await req.formData();
    const sourceUrl = formData.get('sourceUrl') as string || '';
    
    const fileNames: string[] = [];

    // We no longer read file content directly to avoid garbled text from binary files.
    // In a real application, you would use a library to parse docx/pdf here.
    for (const [key, value] of formData.entries()) {
      if (key.startsWith('file-') && value instanceof File) {
        fileNames.push(value.name);
      }
    }

    let summaryText = "AI-generated summary based on your project's general idea would appear here.";
    if (fileNames.length > 0) {
      summaryText = `This is a placeholder summary. In a real application, the AI would analyze the content of your uploaded file(s) (${fileNames.join(', ')}) to generate this text.`;
    } else if (sourceUrl) {
      summaryText = `This is a placeholder summary. In a real application, the AI would analyze the content from the URL (${sourceUrl}) to generate this text.`;
    }

    let titlePrefix = "AI Generated";
    if (sourceUrl) {
      titlePrefix = `AI Generated from URL`;
    } else if (fileNames.length > 0) {
      titlePrefix = `AI Generated from ${fileNames.join(', ')}`;
    }

    const mockData = {
      title: `${titlePrefix}: Project for European Democratic Engagement`,
      summary: summaryText,
      objectives: [
        { value: "To increase youth voter turnout by 15% in the next European elections." },
        { value: "To establish a network of 50 youth ambassadors for democracy." },
        { value: "To develop an online platform for civic education." }
      ],
      activities: [
        { value: "Organize 10 regional workshops on democratic processes." },
        { value: "Launch a social media campaign to promote civic engagement." },
        { value: "Develop and deploy the 'CivicTech' online platform." }
      ],
      partners: [],
      countries: "Germany, France, Poland, Spain, Italy",
      target_groups: "Young people aged 18-25, university students, and youth organizations.",
      impact_KPIs: "Key Performance Indicators include: 5000+ platform users, 1000 workshop participants, and a measurable increase in youth engagement metrics.",
      dissemination: "Results will be shared through academic papers, social media, and a final conference in Brussels.",
      risks: [
        { value: "Low participation rates in workshops." },
        { value: "Technical difficulties with the online platform." }
      ],
      ethics: "All participant data will be anonymized and handled in accordance with GDPR. The project will ensure balanced and non-partisan content.",
      diversity: "We will actively recruit participants from diverse socio-economic backgrounds, including minority and marginalized groups, ensuring gender balance and accessibility.",
    };

    return new Response(
      JSON.stringify(mockData),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  } catch (error) {
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  }
})