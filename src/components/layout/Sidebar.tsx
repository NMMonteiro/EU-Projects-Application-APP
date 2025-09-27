import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  FileText,
  Target,
  Coins,
  Briefcase,
  BookOpen,
  FlaskConical,
  Users,
  Vote,
} from "lucide-react";
import { cn } from "@/lib/utils";

const navigation = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard },
  { name: "Project Profile", href: "/project-profile", icon: FileText },
  { name: "Funding Match", href: "/funding-match", icon: Target },
];

const funds = [
  { name: "CIF", href: "/funds/cif", icon: Coins },
  { name: "EVZ", href: "/funds/evz", icon: Briefcase },
  { name: "CERV", href: "/funds/cerv", icon: BookOpen },
  { name: "Horizon Europe", href: "/funds/horizon-europe", icon: FlaskConical },
  { name: "EYF", href: "/funds/eyf", icon: Users },
  { name: "Election Civic Tech", href: "/funds/election-civic-tech", icon: Vote },
];

export const Sidebar = () => {
  const NavItem = ({ item }: { item: { name: string; href: string; icon: React.ElementType } }) => (
    <NavLink
      to={item.href}
      end={item.href === "/"}
      className={({ isActive }) =>
        cn(
          "flex items-center px-3 py-2 text-sm font-medium rounded-md",
          isActive
            ? "bg-eu-blue text-white"
            : "text-gray-700 hover:bg-gray-200"
        )
      }
    >
      <item.icon className="mr-3 h-5 w-5" aria-hidden="true" />
      {item.name}
    </NavLink>
  );

  return (
    <div className="hidden md:flex md:w-64 md:flex-col md:fixed md:inset-y-0">
      <div className="flex flex-col flex-grow border-r border-gray-200 bg-white pt-5 overflow-y-auto">
        <div className="flex items-center flex-shrink-0 px-4">
          <h1 className="text-2xl font-bold text-eu-blue">GrantBuilder</h1>
        </div>
        <div className="mt-5 flex-grow flex flex-col">
          <nav className="flex-1 px-2 pb-4 space-y-1">
            {navigation.map((item) => (
              <NavItem key={item.name} item={item} />
            ))}
            <div className="pt-4">
              <p className="px-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Funding Schemes
              </p>
              <div className="mt-2 space-y-1">
                {funds.map((item) => (
                  <NavItem key={item.name} item={item} />
                ))}
              </div>
            </div>
          </nav>
        </div>
      </div>
    </div>
  );
};