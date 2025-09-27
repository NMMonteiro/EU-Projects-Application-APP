import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";

const ProjectProfilePage = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Project Profile</CardTitle>
        <CardDescription>Enter your project data once, use it everywhere.</CardDescription>
      </CardHeader>
      <CardContent>
        <p>This is where the main form for your project data will go.</p>
      </CardContent>
    </Card>
  );
};

export default ProjectProfilePage;