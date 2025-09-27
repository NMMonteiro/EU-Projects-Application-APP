import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  FileText,
  Target,
} from "lucide-react";
import { cn } from "@/lib/utils";

const NavItem = ({ to, icon: Icon, children }) => (
  <NavLink
    to={to}
    className={({ isActive }) =>
      cn(
        "flex items-center px-4 py-2 text-gray-300 hover:bg-eu-blue/60 hover:text-white rounded-md transition-colors duration-200",
        isActive ? "bg-eu-blue/80 text-white font-semibold" : ""
      )
    }
  >
    <Icon className="w-5 h-5 mr-3" />
    <span>{children}</span>
  </NavLink>
);

export const Sidebar = () => {
  return (
    <div className="hidden md:flex flex-col w-64 bg-eu-blue text-white">
      <div className="flex items-center justify-center h-16 border-b border-blue-700">
        <h1 className="text-2xl font-bold text-eu-yellow">GrantBuilder</h1>
      </div>
      <div className="flex-1 p-4 overflow-y-auto">
        <nav className="space-y-2">
          <NavItem to="/" icon={LayoutDashboard}>Dashboard</NavItem>
          <NavItem to="/project-profile" icon={FileText}>Project Profile</NavItem>
          <NavItem to="/funding-match" icon={Target}>Funding Match</NavItem>
        </nav>
      </div>
    </div>
  );
};