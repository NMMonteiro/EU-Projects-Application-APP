import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const Header = () => {
  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6">
      <div className="flex items-center space-x-4">
        <h2 className="font-semibold">My Awesome Project</h2>
        <Badge variant="outline">Draft</Badge>
      </div>
      <div className="flex items-center space-x-2">
        <Button variant="outline">Validate</Button>
        <Button className="bg-eu-blue hover:bg-eu-blue/90">Export</Button>
      </div>
    </header>
  );
};

export default Header;