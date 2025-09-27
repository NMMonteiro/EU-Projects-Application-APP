import { serve } from "https://deno.land/std@0.190.0/http/server.ts"
import mammoth from 'https://esm.sh/mammoth@1.7.2'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

const extractTextFromDocx = async (file: File): Promise<string> => {
    try {
        const arrayBuffer = await file.arrayBuffer();
        const result = await mammoth.extractRawText({ arrayBuffer });
        return result.value;
    } catch (e) {
        console.error(`Error processing ${file.name}:`, e);
        return "";
    }
}

const shuffleArray = (array: any[]) => {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders })
  }

  try {
    const formData = await req.formData();
    const projectProfileString = formData.get('projectProfile') as string;
    if (!projectProfileString) {
        throw new Error("Project profile is required.");
    }
    const projectProfile = JSON.parse(projectProfileString);
    const { title } = projectProfile;

    let combinedText = '';
    for (const [key, value] of formData.entries()) {
        if (key.startsWith('file-') && value instanceof File) {
            if (value.name.endsWith('.docx')) {
                combinedText += await extractTextFromDocx(value) + '\n\n';
            }
        }
    }
    
    combinedText += projectProfile.summary + '\n\n';
    if (projectProfile.activities) {
        combinedText += projectProfile.activities.map((a: {value: string}) => a.value).join('\n');
    }

    const potentialOutputs = [
      {
        id: "output-1",
        title: `Develop a Digital Toolkit for "${title}"`,
        description: `Create a shareable digital resource (e.g., guides, videos, templates) to maximize impact and reach, based on the project's core themes.`
      },
      {
        id: "output-2",
        title: `Launch a Cross-Border Ambassador Program`,
        description: `Recruit and train ambassadors in multiple countries to champion the project's cause and organize local events, fostering community engagement.`
      },
      {
        id: "output-3",
        title: `Publish a Comparative Research Report`,
        description: `A comprehensive report analyzing the project's findings and impact, providing valuable data for stakeholders, policymakers, and future projects.`
      },
      {
        id: "output-4",
        title: `Host a Final Conference & Policy Roundtable`,
        description: `Organize a high-profile event to disseminate project results, engage with policymakers, and discuss the implications of your findings.`
      },
      {
        id: "output-5",
        title: `Create an Online Learning Platform`,
        description: `Develop an interactive e-learning course or platform to educate a wider audience on the topics addressed by your project.`
      },
      {
        id: "output-6",
        title: `Develop a White Paper with Policy Recommendations`,
        description: `Synthesize project findings into a concise white paper aimed at influencing policy and practice in your field.`
      }
    ];

    const lowerText = combinedText.toLowerCase();
    if (lowerText.includes('workshop') || lowerText.includes('training')) {
        potentialOutputs.push({
            id: 'output-workshop',
            title: `Design and Deliver a "Train-the-Trainer" Workshop Series`,
            description: `Based on the document's mention of training, create a scalable workshop model that empowers local leaders to replicate your project's educational goals.`
        });
    }
    if (lowerText.includes('data') || lowerText.includes('visualisation')) {
        potentialOutputs.push({
            id: 'output-data',
            title: `Build an Interactive Data Visualisation Platform`,
            description: `Leverage the project's data to create a public-facing interactive platform, allowing users to explore findings and trends.`
        });
    }
     if (lowerText.includes('youth') || lowerText.includes('young people')) {
        potentialOutputs.push({
            id: 'output-youth',
            title: `Establish a Youth Advisory Board`,
            description: `Engage young people directly in the project's governance and direction by creating an advisory board to ensure relevance and impact.`
        });
    }

    const shuffledOutputs = shuffleArray(potentialOutputs);
    const selectedOutputs = shuffledOutputs.slice(0, 3);


    return new Response(
      JSON.stringify(selectedOutputs),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  } catch (error) {
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  }
})