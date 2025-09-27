import { useLocation, Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Download, FileText, Loader2 } from "lucide-react";
import { marked } from 'marked';
import { useEffect, useState } from "react";
import { toast } from "sonner";

const ApplicationPreviewPage = () => {
  const location = useLocation();
  const applicationText = location.state?.applicationText || "";
  const [applicationHtml, setApplicationHtml] = useState("");
  const [isDownloadingDocx, setIsDownloadingDocx] = useState(false);

  useEffect(() => {
    if (applicationText) {
      const html = marked.parse(applicationText) as string;
      setApplicationHtml(html);
    }
  }, [applicationText]);

  const handleDownloadMd = () => {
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

  const handleDownloadDocx = async () => {
    if (!applicationHtml) return;
    setIsDownloadingDocx(true);
    const toastId = toast.loading("Generating DOCX file...");

    try {
      const response = await fetch("https://ooooojzimskwtqvjpuid.supabase.co/functions/v1/generate-docx", {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ html: applicationHtml }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to generate DOCX file.");
      }

      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'application.docx');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      toast.success("DOCX file downloaded!", { id: toastId });

    } catch (error) {
      console.error("Error downloading DOCX:", error);
      toast.error("Download failed.", { id: toastId, description: (error as Error).message });
    } finally {
      setIsDownloadingDocx(false);
    }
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
            <CardDescription>Review the AI-generated application below. You can download it as a Markdown or DOCX file.</CardDescription>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" asChild>
              <Link to="/project-profile">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Editor
              </Link>
            </Button>
            <Button onClick={handleDownloadMd} variant="secondary">
              <Download className="mr-2 h-4 w-4" />
              Download (.md)
            </Button>
            <Button onClick={handleDownloadDocx} disabled={isDownloadingDocx}>
              {isDownloadingDocx ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <FileText className="mr-2 h-4 w-4" />
              )}
              {isDownloadingDocx ? "Generating..." : "Download (.docx)"}
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div 
          className="prose dark:prose-invert max-w-none bg-muted p-6 rounded-md max-h-[60vh] overflow-auto"
          dangerouslySetInnerHTML={{ __html: applicationHtml }}
        />
      </CardContent>
    </Card>
  );
};

export default ApplicationPreviewPage;