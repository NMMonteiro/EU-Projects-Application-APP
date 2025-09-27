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
    const { projectProfile } = await req.json();
    const { title, objectives } = projectProfile || {};

    if (!title || !objectives) {
      throw new Error("Project profile with title and objectives is required.");
    }

    const generatedOutputs = [
      {
        id: "output-1",
        title: `Develop a Digital Toolkit for "${title}"`,
        description: `Based on your objective "${objectives[0]?.value || 'to achieve project goals'}", this output focuses on creating a shareable digital resource (e.g., guides, videos, templates) to maximize impact and reach.`
      },
      {
        id: "output-2",
        title: `Launch a Cross-Border Ambassador Program`,
        description: `To support your objective "${objectives[1]?.value || 'to engage the community'}", this involves recruiting and training ambassadors in multiple countries to champion your project's cause and organize local events.`
      },
      {
        id: "output-3",
        title: `Publish a Comparative Research Report`,
        description: `A comprehensive report analyzing the project's findings and impact. This provides valuable data for stakeholders, policymakers, and future projects in the field.`
      }
    ];

    return new Response(
      JSON.stringify(generatedOutputs),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  } catch (error) {
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  }
})