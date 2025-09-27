import { MadeWithDyad } from "@/components/made-with-dyad";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const DashboardPage = () => {
  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 dark:text-white">Dashboard</h1>
      <p className="text-gray-600 dark:text-gray-300 mt-1">Welcome back! Here's an overview of your projects.</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
        <Card>
          <CardHeader>
            <CardTitle>Project Alpha</CardTitle>
          </CardHeader>
          <CardContent>
            <p>Status: <span className="font-semibold text-yellow-600">Draft</span></p>
            <p className="mt-2 text-sm text-gray-500">Next Deadline: CIF Fund - 31 Oct 2024</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Project Beta</CardTitle>
          </CardHeader>
          <CardContent>
            <p>Status: <span className="font-semibold text-green-600">Submitted</span></p>
            <p className="mt-2 text-sm text-gray-500">Submitted to: EVZ Fund</p>
          </CardContent>
        </Card>
      </div>
      <div className="absolute bottom-4 right-4">
        <MadeWithDyad />
      </div>
    </div>
  );
};

export default DashboardPage;