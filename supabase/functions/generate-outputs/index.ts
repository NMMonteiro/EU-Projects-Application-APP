import { serve } from "https://deno.land/std@0.190.0/http/server.ts"

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders })
  }

  // In a real application, this function would receive the project profile
  // and the selected funding scheme to generate highly relevant outputs.
  // For this demo, we return a pre-defined list.

  const mockOutputs = [
    {
      id: "output-1",
      title: "Digital Workshop Series & Toolkit",
      description: "Develop and deliver a series of 5 interactive online workshops focusing on digital literacy and identifying misinformation. Create a downloadable toolkit with resources for educators and youth leaders."
    },
    {
      id: "output-2",
      title: "Youth Ambassador Network & Platform",
      description: "Establish a cross-border network of 50 youth ambassadors. Build a simple online platform for them to collaborate, share best practices, and organize local events."
    },
    {
      id: "output-3",
      title: "Comparative Research Report",
      description: "Conduct a research project analyzing the effectiveness of different civic tech tools in 3 EU countries. Publish a comprehensive report with policy recommendations for EU institutions."
    }
  ];

  return new Response(
    JSON.stringify(mockOutputs),
    { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
  )
})