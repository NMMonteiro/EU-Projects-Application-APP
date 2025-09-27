import { NavLink } from "react-router-dom";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  Home,
  FileText,
  Target,
  Package,
  Settings,
  LifeBuoy,
} from "lucide-react";

const Sidebar = () => {
  const navLinkClasses = ({ isActive }: { isActive: boolean }) =>
    `flex h-9 w-9 items-center justify-center rounded-lg transition-colors md:h-8 md:w-8 ${
      isActive
        ? "bg-primary text-primary-foreground"
        : "text-muted-foreground hover:text-foreground"
    }`;

  return (
    <aside className="fixed inset-y-0 left-0 z-10 hidden w-14 flex-col border-r bg-background sm:flex">
      <nav className="flex flex-col items-center gap-4 px-2 sm:py-5">
        <Tooltip>
          <TooltipTrigger asChild>
            <NavLink to="/" className={navLinkClasses}>
              <Home className="h-5 w-5" />
              <span className="sr-only">Dashboard</span>
            </NavLink>
          </TooltipTrigger>
          <TooltipContent side="right">Dashboard</TooltipContent>
        </Tooltip>
        <Tooltip>
          <TooltipTrigger asChild>
            <NavLink to="/project-profile" className={navLinkClasses}>
              <FileText className="h-5 w-5" />
              <span className="sr-only">Project Profile</span>
            </NavLink>
          </TooltipTrigger>
          <TooltipContent side="right">Project Profile</TooltipContent>
        </Tooltip>
        <Tooltip>
          <TooltipTrigger asChild>
            <NavLink to="/funding-match" className={navLinkClasses}>
              <Target className="h-5 w-5" />
              <span className="sr-only">Funding Match</span>
            </NavLink>
          </TooltipTrigger>
          <TooltipContent side="right">Funding Match</TooltipContent>
        </Tooltip>
      </nav>
      <nav className="mt-auto flex flex-col items-center gap-4 px-2 sm:py-5">
        <span className="text-xs text-muted-foreground">Funds</span>
        <Tooltip>
          <TooltipTrigger asChild>
            <NavLink to="/funds/cif" className={navLinkClasses}>
              <Package className="h-5 w-5" />
              <span className="sr-only">CIF</span>
            </NavLink>
          </TooltipTrigger>
          <TooltipContent side="right">Civic Innovation Fund</TooltipContent>
        </Tooltip>
        <Tooltip>
          <TooltipTrigger asChild>
            <NavLink to="/funds/evz" className={navLinkClasses}>
              <Package className="h-5 w-5" />
              <span className="sr-only">EVZ</span>
            </NavLink>
          </TooltipTrigger>
          <TooltipContent side="right">Stiftung EVZ</TooltipContent>
        </Tooltip>
        <Tooltip>
          <TooltipTrigger asChild>
            <NavLink to="/funds/cerv" className={navLinkClasses}>
              <Package className="h-5 w-5" />
              <span className="sr-only">CERV</span>
            </NavLink>
          </TooltipTrigger>
          <TooltipContent side="right">CERV</TooltipContent>
        </Tooltip>
        <Tooltip>
          <TooltipTrigger asChild>
            <NavLink to="/funds/horizon-europe" className={navLinkClasses}>
              <Package className="h-5 w-5" />
              <span className="sr-only">Horizon Europe</span>
            </NavLink>
          </TooltipTrigger>
          <TooltipContent side="right">Horizon Europe</TooltipContent>
        </Tooltip>
        <Tooltip>
          <TooltipTrigger asChild>
            <NavLink to="/funds/eyf" className={navLinkClasses}>
              <Package className="h-5 w-5" />
              <span className="sr-only">EYF</span>
            </NavLink>
          </TooltipTrigger>
          <TooltipContent side="right">European Youth Foundation</TooltipContent>
        </Tooltip>
        <Tooltip>
          <TooltipTrigger asChild>
            <NavLink to="/funds/election-civic-tech" className={navLinkClasses}>
              <Package className="h-5 w-5" />
              <span className="sr-only">ECTF</span>
            </NavLink>
          </TooltipTrigger>
          <TooltipContent side="right">Election Civic Tech Fund</TooltipContent>
        </Tooltip>
      </nav>
    </aside>
  );
};

export default Sidebar;