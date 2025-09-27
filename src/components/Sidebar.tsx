import { NavLink } from 'react-router-dom';
import { Home, FileText, Target, Euro, Beaker, Users, Vote } from 'lucide-react';
import { cn } from '@/lib/utils';

const navigation = [
  { name: 'Dashboard', href: '/', icon: Home },
  { name: 'Project Profile', href: '/project-profile', icon: FileText },
  { name: 'CIF', href: '/funds/cif', icon: Euro },
  { name: 'EVZ', href: '/funds/evz', icon: Users },
  { name: 'CERV', href: '/funds/cerv', icon: Target },
  { name: 'Horizon Europe', href: '/funds/horizon-europe', icon: Beaker },
  { name: 'EYF', href: '/funds/eyf', icon: Users },
  { name: 'Election Civic Tech', href: '/funds/election-civic-tech', icon: Vote },
];

const Sidebar = () => {
  return (
    <div className="w-64 bg-white border-r border-gray-200 flex flex-col">
      <div className="h-16 flex items-center justify-center border-b bg-eu-blue text-white">
        <h1 className="text-xl font-bold">GrantBuilder</h1>
      </div>
      <nav className="flex-1 px-2 py-4 space-y-1">
        {navigation.map((item) => (
          <NavLink
            key={item.name}
            to={item.href}
            className={({ isActive }) =>
              cn(
                'group flex items-center px-2 py-2 text-sm font-medium rounded-md',
                isActive
                  ? 'bg-primary/10 text-primary'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              )
            }
          >
            <item.icon className="mr-3 h-6 w-6" aria-hidden="true" />
            {item.name}
          </NavLink>
        ))}
      </nav>
    </div>
  );
};

export default Sidebar;