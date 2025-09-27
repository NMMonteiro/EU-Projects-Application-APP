import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";

const ProjectProfile = () => {
  return (
    <div>
      <Card>
        <CardHeader>
          <CardTitle>Project Profile</CardTitle>
          <CardDescription>
            Enter your core project data here. This information will be used to auto-populate the various funding application forms.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p>Form fields for project idea, objectives, partners, budget, etc., will go here.</p>
        </CardContent>
      </Card>
    </div>
  );
};

export default ProjectProfile;