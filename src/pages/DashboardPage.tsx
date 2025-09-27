import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";

const DashboardPage = () => {
  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Dashboard</h1>
      <Card>
        <CardHeader>
          <CardTitle>Welcome to GrantBuilder</CardTitle>
          <CardDescription>Your central hub for managing grant applications.</CardDescription>
        </CardHeader>
        <CardContent>
          <p>Select a project or a funding scheme from the sidebar to get started.</p>
        </CardContent>
      </Card>
    </div>
  );
};

export default DashboardPage;