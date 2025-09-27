import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

const ProjectProfilePage = () => {
  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Project Profile</h1>
      <Card>
        <CardHeader>
          <CardTitle>Project Profile</CardTitle>
          <CardDescription>This is where you will define your core project data.</CardDescription>
        </CardHeader>
      </Card>
    </div>
  );
};

export default ProjectProfilePage;