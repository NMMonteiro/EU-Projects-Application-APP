import { serve } from "https://deno.land/std@0.190.0/http/server.ts"

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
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

    const potentialOutputs = [
      {
        id: "output-1",
        title: `Develop a Digital Toolkit for "${title}"`,
        description: `Create a shareable digital resource (e.g., guides, videos, templates) to maximize impact and reach, based on the project's core themes.`,
        details: {
            objectives: [
                { value: "To design and develop a comprehensive, user-friendly digital toolkit accessible online." },
                { value: "To equip at least 5,000 users with practical knowledge and tools related to the project's goals within the first year." },
                { value: "To create a sustainable resource that can be updated and expanded beyond the project's lifecycle." }
            ],
            activities: [
                { value: "WP1: Needs Assessment & Content Strategy - Conduct surveys and interviews with target users to define toolkit structure and content." },
                { value: "WP2: Content Creation - Develop guides, video tutorials, and downloadable templates." },
                { value: "WP3: Platform Development - Build and test the web-based platform for the toolkit." },
                { value: "WP4: Dissemination & User Onboarding - Launch a marketing campaign and host webinars to introduce the toolkit." }
            ],
            risks: [
                { value: "Risk: Low user adoption. Mitigation: Engage target community early in the design process and implement a strong dissemination strategy." },
                { value: "Risk: Technical issues with the platform. Mitigation: Conduct rigorous user acceptance testing (UAT) before launch and have a maintenance plan." }
            ]
        }
      },
      {
        id: "output-2",
        title: `Launch a Cross-Border Ambassador Program`,
        description: `Recruit and train ambassadors in multiple countries to champion the project's cause and organize local events, fostering community engagement.`,
        details: {
            objectives: [
                { value: "To establish a network of 20+ trained ambassadors across at least 5 target countries." },
                { value: "To organize 50+ local community events or workshops led by ambassadors." },
                { value: "To foster a sense of European community and shared values among participants." }
            ],
            activities: [
                { value: "WP1: Recruitment & Selection - Develop criteria and launch a call for ambassadors." },
                { value: "WP2: Training Program - Design and deliver a hybrid 'train-the-trainer' program covering project themes and event management." },
                { value: "WP3: Local Event Support - Provide ambassadors with resources, funding, and mentorship to organize their events." },
                { value: "WP4: Network Management & Reporting - Create a communication platform for ambassadors and collect data on local activities." }
            ],
            risks: [
                { value: "Risk: Difficulty in recruiting suitable ambassadors. Mitigation: Leverage partner networks and offer clear incentives and benefits." },
                { value: "Risk: Inconsistent quality of local events. Mitigation: Provide a standardized event toolkit and regular check-ins with ambassadors." }
            ]
        }
      },
      {
        id: "output-3",
        title: `Publish a Comparative Research Report`,
        description: `A comprehensive report analyzing the project's findings and impact, providing valuable data for stakeholders, policymakers, and future projects.`,
        details: {
            objectives: [
                { value: "To conduct in-depth comparative research on the project's central theme across all partner countries." },
                { value: "To produce a high-quality, evidence-based research report with actionable policy recommendations." },
                { value: "To achieve a citation rate of 20+ in academic and policy publications within two years of release." }
            ],
            activities: [
                { value: "WP1: Methodology Design - Finalize research questions, methodology, and data collection instruments." },
                { value: "WP2: Data Collection - Execute data collection through surveys, interviews, and desk research in all target countries." },
                { value: "WP3: Data Analysis & Synthesis - Analyze collected data to identify cross-national trends, similarities, and differences." },
                { value: "WP4: Report Writing & Peer Review - Draft the report, incorporate feedback from an external advisory board, and finalize for publication." }
            ],
            risks: [
                { value: "Risk: Delays in data collection across different countries. Mitigation: Establish clear timelines and a dedicated coordinator for each country." },
                { value: "Risk: Research findings are not impactful. Mitigation: Involve policymakers and stakeholders in the research design phase to ensure relevance." }
            ]
        }
      }
    ];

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