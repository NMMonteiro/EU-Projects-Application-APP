import { serve } from "https://deno.land/std@0.190.0/http/server.ts"

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
  // This is required to handle CORS preflight requests.
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders })
  }

  try {
    const { sourceUrl, fileNames } = await req.json();
    
    // In a real-world scenario, you would process uploaded files/URLs here,
    // send them to an AI service (like OpenAI), and parse the response.
    // For this demonstration, we'll return pre-defined mock data that
    // acknowledges the input to show the data is being passed correctly.

    let titlePrefix = "AI Generated";
    if (sourceUrl) {
      titlePrefix = `AI Generated from URL`;
    } else if (fileNames && fileNames.length > 0) {
      titlePrefix = `AI Generated from ${fileNames[0]}`;
    }

    const mockData = {
      title: `${titlePrefix}: Project for European Democratic Engagement`,
      summary: "This project, automatically summarized by AI, aims to enhance democratic participation among youth across the EU through a series of workshops and a digital platform.",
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