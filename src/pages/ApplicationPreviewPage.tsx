import { useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Printer } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useEffect } from "react";
import { toast } from "sonner";
import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

const ApplicationPreviewPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const applicationText = location.state?.applicationText;

  useEffect(() => {
    if (!applicationText) {
      toast.error("No application data found.", {
        description: "Please go back and generate an application first.",
      });
      navigate("/");
    }
  }, [applicationText, navigate]);

  const handlePrint = () => {
    window.print();
  };

  if (!applicationText) {
    return (
      <div className="flex flex-col items-center justify-center h-screen">
        <p>Redirecting...</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-4 sm:p-6 lg:p-8">
      <Button variant="outline" onClick={() => navigate(-1)} className="mb-4">
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back to Profile
      </Button>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Generated Application Preview</CardTitle>
          <div className="flex items-center gap-2">
            <Button onClick={handlePrint} variant="outline">
              <Printer className="mr-2 h-4 w-4" />
              Print
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="prose prose-sm sm:prose-base max-w-none">
             <Markdown remarkPlugins={[remarkGfm]}>{applicationText}</Markdown>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ApplicationPreviewPage;