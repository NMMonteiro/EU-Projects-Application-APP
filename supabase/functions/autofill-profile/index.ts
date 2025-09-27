import { serve } from "https://deno.land/std@0.190.0/http/server.ts"
import mammoth from 'https://esm.sh/mammoth@1.7.2'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

// Helper function to find sentences with keywords
const findSentences = (text: string, keywords: string[]): { value: string }[] => {
  const sentences = text.match(/[^.!?]+[.!?]+/g) || [];
  const results = new Set<string>(); // Use a Set to avoid duplicate sentences

  sentences.forEach(sentence => {
    const lowerSentence = sentence.toLowerCase();
    for (const keyword of keywords) {
      if (lowerSentence.includes(keyword)) {
        results.add(sentence.trim());
        break; // Move to the next sentence once a keyword is found
      }
    }
  });

  return Array.from(results).map(s => ({ value: s }));
};


serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders })
  }

  try {
    const formData = await req.formData();
    const sourceUrl = formData.get('sourceUrl') as string || '';
    const fundingScheme = formData.get('funding_scheme') as string || 'default';
    
    let combinedText = '';
    const fileNames: string[] = [];

    for (const [key, value] of formData.entries()) {
      if (key.startsWith('file-') && value instanceof File) {
        fileNames.push(value.name);
        if (value.name.endsWith('.docx')) {
          try {
            const arrayBuffer = await value.arrayBuffer();
            const result = await mammoth.extractRawText({ arrayBuffer });
            combinedText += result.value + '\n\n';
          } catch (e) {
            console.error(`Error processing ${value.name}:`, e);
            // Skip this file if it's corrupted or not a valid docx
          }
        }
      }
    }

    let title = "AI Generated Project";
    let summary = "Please provide a .docx file for analysis.";
    let objectives: { value: string }[] = [];
    let activities: { value: string }[] = [];
    let risks: { value: string }[] = [];

    if (fileNames.length > 0) {
      title = `AI Generated from ${fileNames.join(', ')}`;
    } else if (sourceUrl) {
      title = `AI Generated from URL`;
      summary = `Content analysis for URLs is not yet implemented. Please upload a .docx file.`;
    }

    if (combinedText) {
      // Default summary is the first paragraph
      let potentialSummary = combinedText.split('\n\n')[0];
      if (potentialSummary.length > 500) {
        potentialSummary = potentialSummary.substring(0, 500) + '...';
      }
      summary = potentialSummary;

      // If a specific fund is selected, try to find a more relevant summary
      if (fundingScheme === "CIF – Civic Innovation Fund") {
        const innovationSentences = findSentences(combinedText, ['innovation', 'innovative', 'novel', 'groundbreaking', 'new approach']);
        if (innovationSentences.length > 0) {
          summary = innovationSentences.map(s => s.value).join(' ');
        }
      } else if (fundingScheme === "EVZ – Young Civil Societies for Democracy") {
        const youthSentences = findSentences(combinedText, ['youth', 'young people', 'student']);
         if (youthSentences.length > 0) {
          summary = youthSentences.map(s => s.value).join(' ');
        }
      }

      objectives = findSentences(combinedText, ['objective', 'goal', 'aim']);
      activities = findSentences(combinedText, ['activity', 'activities', 'task', 'action', 'work package']);
      risks = findSentences(combinedText, ['risk', 'challenge', 'mitigation']);
    } else if (fileNames.length > 0) {
        summary = `Could not extract text from the provided file(s). Please ensure you upload a valid .docx file. Support for .pdf is coming soon.`;
    }

    const extractedData = {
      title,
      summary,
      objectives: objectives.length > 0 ? objectives : [{ value: "No specific objectives found in document." }],
      activities: activities.length > 0 ? activities : [{ value: "No specific activities found in document." }],
      risks: risks.length > 0 ? risks : [{ value: "No specific risks found in document." }],
      // Keep other fields as mock for now, as they are harder to extract
      partners: [],
      countries: "Germany, France, Poland",
      target_groups: "Young people aged 18-25",
      impact_KPIs: "KPIs will be defined based on project activities.",
      dissemination: "A dissemination plan will be created.",
      ethics: "Ethical considerations will be addressed.",
      diversity: "Diversity and inclusion will be prioritized.",
    };

    return new Response(
      JSON.stringify(extractedData),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  } catch (error) {
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  }
})