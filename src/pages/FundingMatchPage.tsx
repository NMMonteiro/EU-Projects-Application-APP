import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Target, Loader2 } from "lucide-react";

interface FundingMatch {
  name: string;
  path: string;
  matchScore: number;
  reason: string;
}

const FundingMatchPage = () => {
  const [matches, setMatches] = useState<FundingMatch[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasAnalyzed, setHasAnalyzed] = useState(false);

  const handleFindMatches = async () => {
    setIsLoading(true);
    setHasAnalyzed(true);
    const toastId = toast.loading("AI is analyzing your project profile...");

    try {
      // In a real app, you would pass the project profile data to the function.
      const { data, error } = await supabase.functions.invoke("funding-matcher");

      if (error) throw error;

      setMatches(data);
      toast.success("Analysis complete!", {
        id: toastId,
        description: "Here are your top funding matches.",
      });
    } catch (error) {
      console.error("Error finding funding matches:", error);
      toast.error("Failed to find matches.", {
        id: toastId,
        description: (error as Error).message || "Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800">Funding Match</h1>
      <p className="mt-1 text-gray-600">
        Discover which funding schemes are the best fit for your project based on your profile.
      </p>

      {!hasAnalyzed && (
        <Card className="mt-6 text-center">
          <CardHeader>
            <CardTitle>Ready to Find Your Match?</CardTitle>
            <CardDescription>
              Our AI will analyze your saved Project Profile and suggest the most relevant funding opportunities.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={handleFindMatches} disabled={isLoading} size="lg">
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Target className="mr-2 h-4 w-4" />
                  Find Best Matches
                </>
              )}
            </Button>
          </CardContent>
        </Card>
      )}

      {hasAnalyzed && (
        <div className="mt-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {matches.map((match) => (
              <Card key={match.name} className="flex flex-col">
                <CardHeader>
                  <CardTitle>{match.name}</CardTitle>
                  <CardDescription>Match Score: {match.matchScore}%</CardDescription>
                  <Progress value={match.matchScore} className="mt-2" />
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-sm text-gray-600">{match.reason}</p>
                </CardContent>
                <CardFooter>
                  <Button asChild className="w-full">
                    <Link to={match.path}>Start Application</Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
           <div className="text-center mt-8">
             <Button onClick={handleFindMatches} disabled={isLoading} variant="outline">
               {isLoading ? (
                 <>
                   <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                   Re-analyzing...
                 </>
               ) : (
                 "Analyze Again"
               )}
             </Button>
           </div>
        </div>
      )}
    </div>
  );
};

export default FundingMatchPage;