import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";

export const Header = () => {
  return (
    <header className="flex items-center justify-between h-16 px-6 bg-white border-b">
      <div className="flex items-center space-x-4">
        <Select defaultValue="project-1">
          <SelectTrigger className="w-[280px]">
            <SelectValue placeholder="Select a project" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="project-1">Project Alpha: Democratic Resilience</SelectItem>
            <SelectItem value="project-2">Project Beta: Youth Engagement</SelectItem>
          </SelectContent>
        </Select>
        <Badge variant="outline">Draft</Badge>
      </div>
      <div className="flex items-center space-x-2">
        <Button variant="outline">Validate</Button>
        <Button>Export</Button>
      </div>
    </header>
  );
};