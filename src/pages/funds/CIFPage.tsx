import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";

const CIFPage = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>CIF – Civic Innovation Fund</CardTitle>
        <CardDescription>Application form for The Civics.</CardDescription>
      </CardHeader>
      <CardContent>
        <p>This form will be auto-populated from your Project Profile.</p>
      </CardContent>
    </Card>
  );
};

export default CIFPage;