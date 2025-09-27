import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

const CifPage = () => {
  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-6">CIF – Civic Innovation Fund</h1>
      <Card>
        <CardHeader>
          <CardTitle>Application Form</CardTitle>
          <CardDescription>This form will be tailored to the CIF requirements.</CardDescription>
        </CardHeader>
      </Card>
    </div>
  );
};

export default CifPage;