import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";

const Dashboard = () => {
  return (
    <div>
      <Card>
        <CardHeader>
          <CardTitle>Welcome to the EU Grant Application Builder</CardTitle>
          <CardDescription>
            Manage your projects and funding applications from one place.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p>
            Use the navigation on the left to get started. Begin by filling out your core project data in the "Project Profile" section.
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

export default Dashboard;