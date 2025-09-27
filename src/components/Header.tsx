import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { CircleUser, CheckCircle, FileDown } from "lucide-react";

const Header = () => {
  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6">
      <div className="flex items-center gap-4">
        <h1 className="text-xl font-semibold">Project Dashboard</h1>
      </div>
      <div className="ml-auto flex items-center gap-4">
        <Select defaultValue="project-alpha">
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Select a project" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="project-alpha">Project Alpha</SelectItem>
            <SelectItem value="project-beta">Project Beta</SelectItem>
            <SelectItem value="project-gamma">Project Gamma</SelectItem>
          </SelectContent>
        </Select>
        <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
          Status: <span className="text-foreground">Draft</span>
        </div>
        <Button variant="outline" size="sm" className="gap-1">
          <CheckCircle className="h-3.5 w-3.5" />
          Validate
        </Button>
        <Button size="sm" className="gap-1">
          <FileDown className="h-3.5 w-3.5" />
          Export
        </Button>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="outline"
              size="icon"
              className="overflow-hidden rounded-full"
            >
              <CircleUser className="h-5 w-5" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>My Account</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Settings</DropdownMenuItem>
            <DropdownMenuItem>Support</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Logout</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
};

export default Header;