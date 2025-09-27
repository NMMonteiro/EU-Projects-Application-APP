import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

const CervPage = () => {
  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-6">CERV – Citizens’ Engagement & Participation</h1>
      <Card>
        <CardHeader>
          <CardTitle>Application Form</CardTitle>
          <CardDescription>This form will be tailored to the CERV requirements.</CardDescription>
        </CardHeader>
      </Card>
    </div>
  );
};

export default CervPage;