import { useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Printer, Download, Loader2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { supabase } from "@/integrations/supabase/client";

const ApplicationPreviewPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const applicationText = location.state?.applicationText;
  const contentRef = useRef<HTMLDivElement>(null);
  const [isDownloading, setIsDownloading] = useState(false);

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

  const handleDownloadDocx = async () => {
    if (!contentRef.current) {
      toast.error("Preview content not found. Cannot generate document.");
      return;
    }
    setIsDownloading(true);
    const toastId = toast.loading("Generating professional DOCX file...");

    try {
      let htmlContent = contentRef.current.innerHTML;

      // Inject professional styling for the DOCX output
      htmlContent = htmlContent.replace(/<h1>/g, '<h1 style="font-size: 22pt; color: #2E74B5; border-bottom: 1px solid #2E74B5; padding-bottom: 5px; margin-bottom: 16px;">');
      htmlContent = htmlContent.replace(/<h2>/g, '<h2 style="font-size: 16pt; color: #2E74B5; margin-top: 24px; margin-bottom: 12px;">');
      htmlContent = htmlContent.replace(/<h3>/g, '<h3 style="font-size: 14pt; color: #44546A; margin-top: 20px; margin-bottom: 8px;">');
      htmlContent = htmlContent.replace(/<p>/g, '<p style="line-height: 1.5; margin-bottom: 12px;">');
      htmlContent = htmlContent.replace(/<ul>/g, '<ul style="list-style-type: disc; margin-left: 40px;">');
      htmlContent = htmlContent.replace(/<li>/g, '<li style="line-height: 1.5; margin-bottom: 6px;">');
      htmlContent = htmlContent.replace(/<strong>/g, '<strong style="font-weight: bold;">');

      const styledHtml = `<div style="font-family: 'Times New Roman', Times, serif; font-size: 12pt;">${htmlContent}</div>`;

      const { data, error } = await supabase.functions.invoke("generate-docx", {
        body: { html: styledHtml },
        responseType: 'blob'
      });

      if (error) throw error;

      const blob = data;
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'application.docx';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);

      toast.success("DOCX file downloaded successfully!", { id: toastId });
    } catch (error) {
      console.error("Error downloading DOCX:", error);
      toast.error("Failed to generate DOCX file.", {
        id: toastId,
        description: (error as Error).message || "Please try again.",
      });
    } finally {
      setIsDownloading(false);
    }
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
            <Button onClick={handleDownloadDocx} disabled={isDownloading}>
              {isDownloading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Download className="mr-2 h-4 w-4" />}
              Download (.docx)
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div ref={contentRef} className="prose prose-sm sm:prose-base max-w-none">
             <Markdown remarkPlugins={[remarkGfm]}>{applicationText}</Markdown>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ApplicationPreviewPage;