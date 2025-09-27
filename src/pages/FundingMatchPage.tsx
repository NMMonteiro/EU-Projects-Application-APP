import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

const FundingMatchPage = () => {
  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Funding Match</h1>
      <Card>
        <CardHeader>
          <CardTitle>Funding Match</CardTitle>
          <CardDescription>Discover which funds are the best fit for your project.</CardDescription>
        </CardHeader>
      </Card>
    </div>
  );
};

export default FundingMatchPage;