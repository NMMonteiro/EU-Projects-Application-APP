import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";

const FundingMatch = () => {
  return (
    <div>
      <Card>
        <CardHeader>
          <CardTitle>Funding Match</CardTitle>
          <CardDescription>
            Discover which funding schemes are the best fit for your project based on your profile.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p>Matching logic and results will be displayed here.</p>
        </CardContent>
      </Card>
    </div>
  );
};

export default FundingMatch;