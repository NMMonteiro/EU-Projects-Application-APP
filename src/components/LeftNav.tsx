import { NavLink } from "react-router-dom";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  FileText,
  Target,
  Coins,
  Briefcase,
  Handshake,
  Users,
  Shield,
  Rocket,
} from "lucide-react";

const navItems = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard },
  { to: "/project-profile", label: "Project Profile", icon: FileText },
  { to: "/funding-match", label: "Funding Match", icon: Target },
];

const fundItems = [
  { to: "/funds/cif", label: "CIF", icon: Coins },
  { to: "/funds/evz", label: "EVZ", icon: Briefcase },
  { to: "/funds/cerv", label: "CERV", icon: Handshake },
  { to: "/funds/horizon-europe", label: "Horizon Europe", icon: Rocket },
  { to: "/funds/eyf", label: "EYF", icon: Users },
  { to: "/funds/ectf", label: "Election Civic Tech", icon: Shield },
];

export function LeftNav() {
  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    cn(
      "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary",
      isActive && "bg-muted text-primary font-semibold"
    );

  return (
    <nav className="flex flex-col h-full p-2 bg-muted/40 border-r">
      <div className="flex-1">
        <p className="px-3 py-2 text-xs font-semibold text-muted-foreground uppercase">Main</p>
        {navItems.map((item) => (
          <NavLink key={item.to} to={item.to} className={navLinkClass} end>
            <item.icon className="h-4 w-4" />
            {item.label}
          </NavLink>
        ))}
        <p className="px-3 pt-4 pb-2 text-xs font-semibold text-muted-foreground uppercase">Funding Schemes</p>
        {fundItems.map((item) => (
          <NavLink key={item.to} to={item.to} className={navLinkClass}>
            <item.icon className="h-4 w-4" />
            {item.label}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}