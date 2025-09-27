import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";

const EvzPage = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Young Civil Societies for Democracy (Stiftung EVZ)</CardTitle>
        <CardDescription>Application form for the EVZ fund.</CardDescription>
      </CardHeader>
      <CardContent>
        <p>EVZ-specific form fields will be rendered here.</p>
      </CardContent>
    </Card>
  );
};

export default EvzPage;