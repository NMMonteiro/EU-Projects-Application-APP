import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { projectProfileSchema, ProjectProfileValues } from "@/lib/schemas";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { FormFieldArray } from "@/components/project-profile/FormFieldArray";
import { Separator } from "@/components/ui/separator";
import { toast } from "sonner";
import { Label } from "@/components/ui/label";
import { Sparkles, Loader2, Wand2, Lock, FileText, WandSparkles } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { funds } from "@/lib/constants";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { templates, FormFieldConfig } from "@/lib/templates";

interface SuggestedOutput {
  id: string;
  title: string;
  description: string;
  details: {
    objectives: { value: string }[];
    activities: { value: string }[];
    risks: { value: string }[];
  };
}

const ProjectProfilePage = () => {
  const [sourceFiles, setSourceFiles] = useState<File[]>([]);
  const [sourceUrl, setSourceUrl] = useState<string>("");
  const [isAutofilling, setIsAutofilling] = useState<boolean>(false);
  const [isDetectingFund, setIsDetectingFund] = useState<boolean>(false);
  const [isProfileSaved, setIsProfileSaved] = useState<boolean>(false);
  const [isGeneratingOutputs, setIsGeneratingOutputs] = useState<boolean>(false);
  const [suggestedOutputs, setSuggestedOutputs] = useState<SuggestedOutput[]>([]);
  const [selectedOutput, setSelectedOutput] = useState<string>("");
  const [currentTemplate, setCurrentTemplate] = useState<FormFieldConfig[]>([]);
  const navigate = useNavigate();

  const form = useForm<ProjectProfileValues>({
    resolver: zodResolver(projectProfileSchema),
    defaultValues: {
      title: "",
      funding_scheme: "",
      summary: "",
      objectives: [],
      activities: [],
      partners: [],
      countries: "",
      target_groups: "",
      impact_KPIs: "",
      dissemination: "",
      risks: [],
      ethics: "",
      diversity: "",
    },
  });

  const selectedFund = form.watch("funding_scheme");

  useEffect(() => {
    setCurrentTemplate(templates[selectedFund] || []);
  }, [selectedFund]);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      setSourceFiles(Array.from(event.target.files));
    }
  };

  const handleDetectFund = async () => {
    if (!sourceFiles.length && !sourceUrl) {
      toast.error("Please upload a file or provide a URL first.");
      return;
    }
    setIsDetectingFund(true);
    const toastId = toast.loading("AI is detecting the best fund for you...");
    try {
      const formData = new FormData();
      formData.append('sourceUrl', sourceUrl);
      sourceFiles.forEach((file, index) => {
        formData.append(`file-${index}`, file);
      });

      const { data, error } = await supabase.functions.invoke("detect-fund", {
        body: formData,
      });

      if (error) throw new Error(error.message);
      
      const { detectedFund } = data;
      const fundExists = funds.some(f => f.name === detectedFund);

      if (fundExists) {
        form.setValue("funding_scheme", detectedFund, { shouldValidate: true });
        toast.success(`AI detected the best match: ${detectedFund}`, { id: toastId });
      } else {
        toast.info(detectedFund, { id: toastId, description: "The AI couldn't confidently determine a match." });
      }

    } catch (error) {
      toast.error("Failed to detect fund.", { id: toastId, description: (error as Error).message });
    } finally {
      setIsDetectingFund(false);
    }
  };

  const handleAutofill = async () => {
    if (!sourceFiles.length && !sourceUrl) {
      toast.error("Please upload a file or provide a URL first.");
      return;
    }
    setIsAutofilling(true);
    const toastId = toast.loading("AI is analyzing your documents...");
    try {
      const formData = new FormData();
      formData.append('funding_scheme', form.getValues('funding_scheme'));
      formData.append('sourceUrl', sourceUrl);
      sourceFiles.forEach((file, index) => {
        formData.append(`file-${index}`, file);
      });

      const { data, error } = await supabase.functions.invoke("autofill-profile", {
        body: formData,
      });

      if (error) throw new Error(error.message);
      
      const currentFund = form.getValues("funding_scheme");
      form.reset({ ...data, funding_scheme: currentFund });

      toast.success("Project Profile Auto-filled!", { id: toastId });
    } catch (error) {
      toast.error("Failed to auto-fill profile.", { id: toastId, description: (error as Error).message });
    } finally {
      setIsAutofilling(false);
    }
  };

  const handleGenerateOutputs = async () => {
    setIsGeneratingOutputs(true);
    const toastId = toast.loading("AI is generating detailed project outputs...");
    try {
      const projectProfile = form.getValues();
      const { data, error } = await supabase.functions.invoke("generate-outputs", {
        body: { projectProfile }
      });

      if (error) throw new Error(error.message);
      setSuggestedOutputs(data);
      toast.success("Here are some detailed output ideas!", { id: toastId });
    } catch (error) {
      toast.error("Failed to generate outputs.", { id: toastId, description: (error as Error).message });
    } finally {
      setIsGeneratingOutputs(false);
    }
  };

  const handleOutputSelection = (outputId: string) => {
    setSelectedOutput(outputId);
    const selected = suggestedOutputs.find(o => o.id === outputId);
    if (selected) {
      form.setValue('objectives', selected.details.objectives, { shouldValidate: true });
      form.setValue('activities', selected.details.activities, { shouldValidate: true });
      
      const hasRisksField = currentTemplate.some(f => f.name === 'risks');
      if (hasRisksField) {
        form.setValue('risks', selected.details.risks, { shouldValidate: true });
      }
      
      toast.info("Project details have been updated.", {
        description: "Scroll down to review and edit the new details before generating the application."
      });
    }
  };

  const handleGenerateApplication = async () => {
    const isValid = await form.trigger();
    if (!isValid) {
      toast.error("Please fix the errors in the form before generating the application.");
      return;
    }

    const toastId = toast.loading("AI is generating the full application...");
    try {
      const projectProfile = form.getValues();
      const fullSelectedOutput = suggestedOutputs.find(o => o.id === selectedOutput);

      if (!fullSelectedOutput) {
        throw new Error("Selected output not found.");
      }

      const { data, error } = await supabase.functions.invoke("generate-application", {
        body: { projectProfile, selectedOutput: fullSelectedOutput }
      });

      if (error) throw new Error(error.message);

      toast.success("Application generated!", { id: toastId });
      navigate("/application-preview", { state: { applicationText: data.applicationText } });

    } catch (error) {
      toast.error("Failed to generate application.", { id: toastId, description: (error as Error).message });
    }
  };

  function onSubmit(data: ProjectProfileValues) {
    console.log(data);
    toast.success("Project Profile Saved!", {
      description: "You can now proceed to generate project outputs in Step 3.",
    });
    setIsProfileSaved(true);
  }

  const renderField = (fieldConfig: FormFieldConfig) => {
    switch (fieldConfig.type) {
      case 'text':
        return <FormField key={fieldConfig.name} control={form.control} name={fieldConfig.name} render={({ field }) => (<FormItem><FormLabel>{fieldConfig.label}</FormLabel><FormControl><Input {...field} placeholder={fieldConfig.placeholder} /></FormControl><FormMessage /></FormItem>)} />;
      case 'textarea':
        return <FormField key={fieldConfig.name} control={form.control} name={fieldConfig.name} render={({ field }) => (<FormItem><FormLabel>{fieldConfig.label}</FormLabel><FormControl><Textarea className="resize-y" {...field} /></FormControl><FormMessage /></FormItem>)} />;
      case 'array':
        return <FormFieldArray key={fieldConfig.name} control={form.control} name={fieldConfig.name as "objectives" | "activities" | "risks"} label={fieldConfig.label} placeholder={fieldConfig.placeholder || "New item"} />;
      default:
        return null;
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl">Create Your Project Application</CardTitle>
        <CardDescription>Follow the steps below to generate your funding application using AI.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-8">
        <Form {...form}>
          {/* --- STEP 1: Provide Sources & Select Fund --- */}
          <section>
            <h3 className="text-xl font-semibold">Step 1: Provide Sources & Select Fund</h3>
            <p className="text-muted-foreground text-sm mt-1">Upload documents or provide a URL. Then, select your target fund or let the AI detect it for you.</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
              <div className="space-y-2">
                <Label htmlFor="source-files">Upload Documents (.docx)</Label>
                <Input id="source-files" type="file" multiple onChange={handleFileChange} accept=".doc,.docx" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="source-url">Or provide a URL</Label>
                <Input id="source-url" type="url" placeholder="https://example.com/project-info" value={sourceUrl} onChange={(e) => setSourceUrl(e.target.value)} />
              </div>
            </div>

            <div className="mt-6">
              <Label>Funding Scheme</Label>
              <div className="flex items-center gap-2 mt-2">
                <div className="flex-grow">
                  <FormField 
                    control={form.control} 
                    name="funding_scheme" 
                    render={({ field }) => (
                      <FormItem>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select a funding scheme..." />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {funds.map((fund) => (
                              <SelectItem key={fund.path} value={fund.name}>{fund.name}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )} 
                  />
                </div>
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={handleDetectFund} 
                  disabled={isDetectingFund || (!sourceFiles.length && !sourceUrl)}
                >
                  {isDetectingFund ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <WandSparkles className="mr-2 h-4 w-4" />}
                  Detect Fund
                </Button>
              </div>
            </div>
          </section>

          <Separator />

          {/* --- STEP 2: Generate & Define Your Project --- */}
          <fieldset disabled={!selectedFund}>
            <h3 className="text-xl font-semibold">Step 2: Generate & Define Your Project</h3>
            <p className="text-muted-foreground text-sm mt-1">Use the AI to fill out the application based on your sources, then review and save your profile.</p>
            <Button onClick={handleAutofill} disabled={isAutofilling || (!sourceFiles.length && !sourceUrl)} className="mt-4">
              {isAutofilling ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
              {isAutofilling ? "Analyzing..." : "Auto-fill Profile with AI"}
            </Button>
            
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8 mt-6">
              <FormField control={form.control} name="title" render={({ field }) => (<FormItem><FormLabel>Project Title</FormLabel><FormControl><Input {...field} placeholder="Will be generated by AI..." /></FormControl><FormMessage /></FormItem>)} />
              {currentTemplate.map((fieldConfig) => (
                <div key={fieldConfig.name}>
                  {renderField(fieldConfig)}
                  <Separator className="mt-8"/>
                </div>
              ))}
              <div className="flex justify-end">
                <Button type="submit">Save Profile & Unlock Next Step</Button>
              </div>
            </form>
          </fieldset>
        </Form>

        <Separator />

        {/* --- STEP 3: Generate & Select Project Outputs --- */}
        <section>
          <fieldset disabled={!isProfileSaved}>
            <h3 className="text-xl font-semibold">Step 3: Generate & Select Project Outputs</h3>
            <p className="text-muted-foreground text-sm mt-1">Let the AI suggest detailed project outputs. Selecting one will update the form in Step 2 for your review.</p>
            
            <div className="mt-4">
              {!isProfileSaved ? (
                <div className="flex flex-col items-center justify-center text-center text-muted-foreground p-8 border-2 border-dashed rounded-lg">
                  <Lock className="h-8 w-8 mb-2" />
                  <p className="font-semibold">This step is locked.</p>
                  <p>Please save your project profile in Step 2 to proceed.</p>
                </div>
              ) : suggestedOutputs.length === 0 ? (
                <div className="text-center">
                  <Button onClick={handleGenerateOutputs} disabled={isGeneratingOutputs}>
                    {isGeneratingOutputs ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Wand2 className="mr-2 h-4 w-4" />}
                    {isGeneratingOutputs ? "Generating Ideas..." : "Generate Output Ideas"}
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  <RadioGroup value={selectedOutput} onValueChange={handleOutputSelection}>
                    {suggestedOutputs.map((output) => (
                      <Label key={output.id} htmlFor={output.id} className="flex items-start space-x-4 border rounded-md p-4 hover:bg-accent has-[:checked]:bg-accent has-[:checked]:ring-2 has-[:checked]:ring-ring cursor-pointer">
                        <RadioGroupItem value={output.id} id={output.id} />
                        <div className="flex-1">
                          <p className="font-semibold">{output.title}</p>
                          <p className="text-sm text-muted-foreground">{output.description}</p>
                        </div>
                      </Label>
                    ))}
                  </RadioGroup>
                  <div className="flex justify-between items-center pt-4">
                    <Button variant="outline" onClick={handleGenerateOutputs} disabled={isGeneratingOutputs}>
                      {isGeneratingOutputs ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Wand2 className="mr-2 h-4 w-4" />}
                      {isGeneratingOutputs ? "Regenerating..." : "Regenerate"}
                    </Button>
                    <Button onClick={handleGenerateApplication} disabled={!selectedOutput}>
                      <FileText className="mr-2 h-4 w-4" />
                      Generate Application with Selected Output
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </fieldset>
        </section>
      </CardContent>
    </Card>
  );
};

export default ProjectProfilePage;