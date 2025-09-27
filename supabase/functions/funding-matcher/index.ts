import { serve } from "https://deno.land/std@0.190.0/http/server.ts"

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (_req) => {
  // This is required to handle CORS preflight requests.
  if (_req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders })
  }

  // In a real application, this function would receive the project profile data,
  // analyze it, and compare it against a database of funding requirements.
  // For this demonstration, we'll return a pre-defined list of matches.

  const mockMatches = [
    {
      name: "CIF – Civic Innovation Fund",
      path: "/funds/cif",
      matchScore: 95,
      reason: "Excellent alignment with your project's focus on democratic resilience and innovative civic tech solutions."
    },
    {
      name: "EVZ – Young Civil Societies for Democracy",
      path: "/funds/evz",
      matchScore: 88,
      reason: "Strong fit due to the emphasis on youth engagement and cross-border collaboration in EU member states."
    },
    {
      name: "Horizon Europe – Cluster 2 (Democracy)",
      path: "/funds/horizon-europe",
      matchScore: 75,
      reason: "Good potential fit, particularly if your project has a strong research component and scalability across Europe."
    }
  ];

  return new Response(
    JSON.stringify(mockMatches),
    { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
  )
})