import { useState } from "react";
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
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { FormFieldArray } from "@/components/project-profile/FormFieldArray";
import { Separator } from "@/components/ui/separator";
import { toast } from "sonner";
import { Label } from "@/components/ui/label";
import { Sparkles, Loader2, Wand2, Lock } from "lucide-react";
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

interface SuggestedOutput {
  id: string;
  title: string;
  description: string;
}

const ProjectProfilePage = () => {
  const [sourceFiles, setSourceFiles] = useState<File[]>([]);
  const [sourceUrl, setSourceUrl] = useState<string>("");
  const [isAutofilling, setIsAutofilling] = useState<boolean>(false);
  const [isProfileSaved, setIsProfileSaved] = useState<boolean>(false);
  const [isGeneratingOutputs, setIsGeneratingOutputs] = useState<boolean>(false);
  const [suggestedOutputs, setSuggestedOutputs] = useState<SuggestedOutput[]>([]);
  const [selectedOutput, setSelectedOutput] = useState<string>("");

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      setSourceFiles(Array.from(event.target.files));
    }
  };

  const form = useForm<ProjectProfileValues>({
    resolver: zodResolver(projectProfileSchema),
    defaultValues: {
      title: "",
      funding_scheme: "",
      summary: "",
      objectives: [{ value: "" }],
      activities: [{ value: "" }],
      partners: [],
      countries: "",
      target_groups: "",
      impact_KPIs: "",
      dissemination: "",
      risks: [{ value: "" }],
      ethics: "",
      diversity: "",
    },
  });

  const handleAutofill = async () => {
    if (!sourceFiles.length && !sourceUrl) {
      toast.error("Please upload a file or provide a URL first.");
      return;
    }
    setIsAutofilling(true);
    const toastId = toast.loading("AI is analyzing your documents...");
    try {
      const { data, error } = await supabase.functions.invoke("autofill-profile");
      if (error) throw new Error(error.message);
      form.reset(data);
      toast.success("Project Profile Auto-filled!", { id: toastId });
    } catch (error) {
      toast.error("Failed to auto-fill profile.", { id: toastId, description: (error as Error).message });
    } finally {
      setIsAutofilling(false);
    }
  };

  const handleGenerateOutputs = async () => {
    setIsGeneratingOutputs(true);
    const toastId = toast.loading("AI is generating project output ideas...");
    try {
      const { data, error } = await supabase.functions.invoke("generate-outputs");
      if (error) throw new Error(error.message);
      setSuggestedOutputs(data);
      toast.success("Here are some output ideas!", { id: toastId });
    } catch (error) {
      toast.error("Failed to generate outputs.", { id: toastId, description: (error as Error).message });
    } finally {
      setIsGeneratingOutputs(false);
    }
  };

  const handleGenerateApplication = () => {
    toast.info("Coming Soon!", {
      description: "The final step will be to generate the full application document.",
    });
  };

  function onSubmit(data: ProjectProfileValues) {
    console.log(data);
    toast.success("Project Profile Saved!", {
      description: "You can now proceed to generate project outputs in Step 3.",
    });
    setIsProfileSaved(true);
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl">Create Your Project Application</CardTitle>
        <CardDescription>Follow the steps below to generate your funding application using AI.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-8">
        {/* --- STEP 1 --- */}
        <section>
          <h3 className="text-xl font-semibold">Step 1: Provide Source Information</h3>
          <p className="text-muted-foreground text-sm mt-1">Upload documents or provide a URL. The AI will use this to help fill out your profile.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
            <div className="space-y-2">
              <Label htmlFor="source-files">Upload Documents (PDF, Word)</Label>
              <Input id="source-files" type="file" multiple onChange={handleFileChange} accept=".pdf,.doc,.docx" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="source-url">Or provide a URL</Label>
              <Input id="source-url" type="url" placeholder="https://example.com/project-info" value={sourceUrl} onChange={(e) => setSourceUrl(e.target.value)} />
            </div>
          </div>
          <Button onClick={handleAutofill} disabled={isAutofilling} className="mt-4">
            {isAutofilling ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
            {isAutofilling ? "Analyzing..." : "Auto-fill Profile with AI"}
          </Button>
        </section>

        <Separator />

        {/* --- STEP 2 --- */}
        <section>
          <h3 className="text-xl font-semibold">Step 2: Define Your Project</h3>
          <p className="text-muted-foreground text-sm mt-1">Review the auto-filled information or enter your project details manually, then save.</p>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8 mt-4">
              <FormField control={form.control} name="title" render={({ field }) => (<FormItem><FormLabel>Project Title</FormLabel><FormControl><Input {...field} placeholder="Will be generated by AI..." /></FormControl><FormMessage /></FormItem>)} />
              <FormField control={form.control} name="funding_scheme" render={({ field }) => (<FormItem><FormLabel>Funding Scheme</FormLabel><Select onValueChange={field.onChange} defaultValue={field.value}><FormControl><SelectTrigger><SelectValue placeholder="Select a funding scheme" /></SelectTrigger></FormControl><SelectContent>{funds.map((fund) => (<SelectItem key={fund.path} value={fund.name}>{fund.name}</SelectItem>))}</SelectContent></Select><FormMessage /></FormItem>)} />
              <FormField control={form.control} name="summary" render={({ field }) => (<FormItem><FormLabel>Project Summary</FormLabel><FormControl><Textarea className="resize-y" {...field} /></FormControl><FormMessage /></FormItem>)} />
              <Separator />
              <FormFieldArray control={form.control} name="objectives" label="Objectives" placeholder="Objective" />
              <Separator />
              <FormFieldArray control={form.control} name="activities" label="Activities / Workplan" placeholder="Activity" />
              <Separator />
              <FormField control={form.control} name="target_groups" render={({ field }) => (<FormItem><FormLabel>Target Groups</FormLabel><FormControl><Textarea className="resize-y" {...field} /></FormControl><FormMessage /></FormItem>)} />
              <FormField control={form.control} name="impact_KPIs" render={({ field }) => (<FormItem><FormLabel>Impact & KPIs</FormLabel><FormControl><Textarea className="resize-y" {...field} /></FormControl><FormMessage /></FormItem>)} />
              <FormField control={form.control} name="dissemination" render={({ field }) => (<FormItem><FormLabel>Dissemination Plan</FormLabel><FormControl><Textarea className="resize-y" {...field} /></FormControl><FormMessage /></FormItem>)} />
              <Separator />
              <FormFieldArray control={form.control} name="risks" label="Risks" placeholder="Potential risk" />
              <Separator />
              <FormField control={form.control} name="ethics" render={({ field }) => (<FormItem><FormLabel>Ethics Considerations</FormLabel><FormControl><Textarea className="resize-y" {...field} /></FormControl><FormMessage /></FormItem>)} />
              <FormField control={form.control} name="diversity" render={({ field }) => (<FormItem><FormLabel>Diversity & Inclusion</FormLabel><FormControl><Textarea className="resize-y" {...field} /></FormControl><FormMessage /></FormItem>)} />
              <div className="flex justify-end">
                <Button type="submit">Save Profile & Unlock Next Step</Button>
              </div>
            </form>
          </Form>
        </section>

        <Separator />

        {/* --- STEP 3 --- */}
        <section>
          <fieldset disabled={!isProfileSaved}>
            <h3 className="text-xl font-semibold">Step 3: Generate & Select Project Outputs</h3>
            <p className="text-muted-foreground text-sm mt-1">Let the AI suggest concrete project outputs based on your profile.</p>
            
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
                  <RadioGroup value={selectedOutput} onValueChange={setSelectedOutput}>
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