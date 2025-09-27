import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";

const EYFPage = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>EYF – European Youth Foundation</CardTitle>
        <CardDescription>Application form for the Council of Europe.</CardDescription>
      </CardHeader>
      <CardContent>
        <p>This form will be auto-populated from your Project Profile.</p>
      </CardContent>
    </Card>
  );
};

export default EYFPage;