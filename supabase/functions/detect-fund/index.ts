import { serve } from "https://deno.land/std@0.190.0/http/server.ts"
import mammoth from 'https://esm.sh/mammoth@1.7.2'
import { DOMParser } from "https://deno.land/x/deno_dom/deno-dom-wasm.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

const fundKeywords: Record<string, string[]> = {
  "CIF – Civic Innovation Fund": ['innovation', 'civic tech', 'digital solution', 'democratic resilience', 'new approach'],
  "EVZ – Young Civil Societies for Democracy": ['youth', 'young people', 'student', 'civil society', 'cross-border', 'engagement'],
  "CERV – Citizens’ Engagement & Participation": ['citizens', 'participation', 'engagement', 'european values', 'rights'],
  "Horizon Europe – Cluster 2 (Democracy)": ['research', 'horizon europe', 'cluster 2', 'scalability', 'data', 'policy'],
  "EYF – European Youth Foundation": ['youth foundation', 'council of europe', 'international youth', 'non-governmental youth'],
  "Election Civic Tech Fund": ['election', 'voting', 'civic tech', 'electoral process', 'transparency'],
};

const extractText = async (req: Request): Promise<string> => {
  const formData = await req.formData();
  const sourceUrl = formData.get('sourceUrl') as string || '';
  let combinedText = '';

  // Process files
  for (const [key, value] of formData.entries()) {
    if (key.startsWith('file-') && value instanceof File) {
      if (value.name.endsWith('.docx')) {
        try {
          const arrayBuffer = await value.arrayBuffer();
          const result = await mammoth.extractRawText({ arrayBuffer });
          combinedText += result.value + '\n\n';
        } catch (e) {
          console.error(`Error processing ${value.name}:`, e);
        }
      }
    }
  }

  // Process URL with improved content extraction
  if (sourceUrl) {
    try {
      const response = await fetch(sourceUrl);
      if (response.ok && response.headers.get('content-type')?.includes('text/html')) {
        const html = await response.text();
        const doc = new DOMParser().parseFromString(html, 'text/html');
        if (doc) {
          // Remove common "noise" elements to clean up the text
          doc.querySelectorAll('script, style, nav, header, footer, aside, form, [role="navigation"], [role="banner"], [role="contentinfo"]').forEach(el => el.remove());
          
          // Try to find the main content element, otherwise fall back to the body
          const mainContent = doc.querySelector('main, article, #content, #main, .main, .content, [role="main"]');
          const textSource = mainContent || doc.body;

          // Replace multiple newlines/spaces with a single space for cleaner text
          const cleanText = textSource.textContent.replace(/\s\s+/g, ' ').trim();
          combinedText += cleanText + '\n\n';
        }
      }
    } catch (e) {
      console.error(`Error fetching or parsing URL ${sourceUrl}:`, e);
    }
  }
  return combinedText.toLowerCase();
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders })
  }

  try {
    const text = await extractText(req);

    if (!text) {
      throw new Error("Could not extract any text from the provided sources.");
    }

    let bestMatch = 'default';
    let maxScore = 0;

    for (const [fundName, keywords] of Object.entries(fundKeywords)) {
      let currentScore = 0;
      for (const keyword of keywords) {
        const regex = new RegExp(`\\b${keyword}\\b`, 'gi');
        const matches = text.match(regex);
        if (matches) {
          currentScore += matches.length;
        }
      }
      if (currentScore > maxScore) {
        maxScore = currentScore;
        bestMatch = fundName;
      }
    }
    
    if (maxScore === 0) {
        bestMatch = "No specific fund could be determined. Please select one manually.";
    }

    return new Response(
      JSON.stringify({ detectedFund: bestMatch }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  } catch (error) {
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  }
})