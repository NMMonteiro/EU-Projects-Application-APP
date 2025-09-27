import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";

const CervPage = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Citizens, Equality, Rights and Values (CERV)</CardTitle>
        <CardDescription>Application form for the CERV programme.</CardDescription>
      </CardHeader>
      <CardContent>
        <p>CERV-specific form fields will be rendered here.</p>
      </CardContent>
    </Card>
  );
};

export default CervPage;