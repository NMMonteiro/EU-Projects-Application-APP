import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  FileText,
  Target,
  Folder,
  Briefcase,
  Users,
  Euro,
  FlaskConical,
  Lightbulb,
} from "lucide-react";
import { cn } from "@/lib/utils";

const funds = [
  { name: "CIF", path: "/funds/cif", icon: Briefcase },
  { name: "EVZ", path: "/funds/evz", icon: Users },
  { name: "CERV", path: "/funds/cerv", icon: Euro },
  { name: "Horizon Europe", path: "/funds/horizon-europe", icon: FlaskConical },
  { name: "EYF", path: "/funds/eyf", icon: Users },
  { name: "Election Civic Tech", path: "/funds/election-civic-tech", icon: Lightbulb },
];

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
          
          <div className="pt-4 mt-4 border-t border-blue-700">
            <h2 className="px-4 text-sm font-semibold text-gray-400 uppercase tracking-wider">Funding Schemes</h2>
            <div className="mt-2 space-y-1">
              {funds.map((fund) => (
                <NavItem key={fund.name} to={fund.path} icon={fund.icon}>{fund.name}</NavItem>
              ))}
            </div>
          </div>
        </nav>
      </div>
    </div>
  );
};