import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

const EyfPage = () => {
  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-6">EYF – European Youth Foundation</h1>
      <Card>
        <CardHeader>
          <CardTitle>Application Form</CardTitle>
          <CardDescription>This form will be tailored to the EYF requirements.</CardDescription>
        </CardHeader>
      </Card>
    </div>
  );
};

export default EyfPage;