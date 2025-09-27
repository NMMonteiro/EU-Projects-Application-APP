import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";

const CifPage = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Civic Innovation Fund (CIF)</CardTitle>
        <CardDescription>Application form for the CIF.</CardDescription>
      </CardHeader>
      <CardContent>
        <p>CIF-specific form fields will be rendered here.</p>
      </CardContent>
    </Card>
  );
};

export default CifPage;