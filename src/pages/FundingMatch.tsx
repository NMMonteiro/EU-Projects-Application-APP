import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";

const FundingMatch = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Funding Match</CardTitle>
        <CardDescription>Discover which funding schemes best fit your project profile.</CardDescription>
      </CardHeader>
      <CardContent>
        <p>A tool to analyze project data against fund requirements will be built here.</p>
      </CardContent>
    </Card>
  );
};

export default FundingMatch;