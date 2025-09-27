import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { FileDown, CheckCircle } from "lucide-react";

export function TopBar() {
  return (
    <header className="flex items-center justify-between p-2 border-b bg-card text-card-foreground z-10">
      <div className="flex items-center gap-4">
        <h1 className="text-lg font-bold text-primary">GrantBuilder</h1>
        <Select defaultValue="project-alpha">
          <SelectTrigger className="w-[200px]">
            <SelectValue placeholder="Select a project" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="project-alpha">Project Alpha</SelectItem>
            <SelectItem value="project-beta">Project Beta</SelectItem>
          </SelectContent>
        </Select>
        <Badge variant="outline">Draft</Badge>
      </div>
      <div className="flex items-center gap-2">
        <Button variant="outline" size="sm">
          <CheckCircle className="mr-2 h-4 w-4" />
          Validate
        </Button>
        <Button size="sm">
          <FileDown className="mr-2 h-4 w-4" />
          Export
        </Button>
      </div>
    </header>
  );
}