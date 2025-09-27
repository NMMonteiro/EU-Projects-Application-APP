import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";

const CERVPage = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>CERV – Citizens’ Engagement & Participation</CardTitle>
        <CardDescription>Application form for the European Commission.</CardDescription>
      </CardHeader>
      <CardContent>
        <p>This form will be auto-populated from your Project Profile.</p>
      </CardContent>
    </Card>
  );
};

export default CERVPage;