import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";

const EyfPage = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>European Youth Foundation (EYF)</CardTitle>
        <CardDescription>Application form for the EYF.</CardDescription>
      </CardHeader>
      <CardContent>
        <p>EYF-specific form fields will be rendered here.</p>
      </CardContent>
    </Card>
  );
};

export default EyfPage;