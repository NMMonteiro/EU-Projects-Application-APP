import { useLocation, Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Download } from "lucide-react";

const ApplicationPreviewPage = () => {
  const location = useLocation();
  const applicationText = location.state?.applicationText;

  const handleDownload = () => {
    if (!applicationText) return;
    const blob = new Blob([applicationText], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'application.md');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (!applicationText) {
    return (
      <div className="text-center p-8">
        <Card className="max-w-lg mx-auto">
          <CardHeader>
            <CardTitle>No Application Data Found</CardTitle>
            <CardDescription>
              It looks like you've landed here directly. Please generate an application from the Project Profile page first.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild>
              <Link to="/project-profile">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Project Profile
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-wrap justify-between items-center gap-4">
          <div>
            <CardTitle>Generated Application Preview</CardTitle>
            <CardDescription>Review the AI-generated application below. You can download it as a Markdown file.</CardDescription>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" asChild>
              <Link to="/project-profile">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Editor
              </Link>
            </Button>
            <Button onClick={handleDownload}>
              <Download className="mr-2 h-4 w-4" />
              Download (.md)
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <pre className="whitespace-pre-wrap bg-muted p-4 rounded-md font-mono text-sm max-h-[60vh] overflow-auto">
          {applicationText}
        </pre>
      </CardContent>
    </Card>
  );
};

export default ApplicationPreviewPage;