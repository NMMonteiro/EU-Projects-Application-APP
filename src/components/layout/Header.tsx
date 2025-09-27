import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { ChevronDown } from "lucide-react";

export const Header = () => {
  return (
    <div className="md:pl-64">
      <div className="flex items-center justify-between bg-white border-b border-gray-200 px-4 py-3">
        {/* Project Switcher */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="flex items-center text-lg font-semibold">
              My Awesome Project <ChevronDown className="ml-2 h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuLabel>Switch Project</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Project Alpha</DropdownMenuItem>
            <DropdownMenuItem>Project Beta</DropdownMenuItem>
            <DropdownMenuItem>+ New Project</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Actions */}
        <div className="flex items-center space-x-4">
          <Badge variant="outline">Draft</Badge>
          <Button variant="outline">Validate</Button>
          <Button className="bg-eu-blue hover:bg-eu-blue/90 text-white">Export</Button>
        </div>
      </div>
    </div>
  );
};