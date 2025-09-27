import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

const EvzPage = () => {
  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-6">EVZ – Young Civil Societies for Democracy</h1>
      <Card>
        <CardHeader>
          <CardTitle>Application Form</CardTitle>
          <CardDescription>This form will be tailored to the EVZ requirements.</CardDescription>
        </CardHeader>
      </Card>
    </div>
  );
};

export default EvzPage;