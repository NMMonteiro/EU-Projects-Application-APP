import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";

const ProjectProfile = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Project Profile</CardTitle>
        <CardDescription>Define your core project data here. This information will be reused across all funding applications.</CardDescription>
      </CardHeader>
      <CardContent>
        <p>Forms for Project Idea, Objectives, Activities, Partners, Budget, etc., will be built here.</p>
      </CardContent>
    </Card>
  );
};

export default ProjectProfile;