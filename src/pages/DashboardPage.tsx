import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";

const DashboardPage = () => {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Welcome!</CardTitle>
            <CardDescription>Your grant application hub.</CardDescription>
          </CardHeader>
          <CardContent>
            <p>Use the sidebar to navigate. Start by filling out your Project Profile.</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default DashboardPage;