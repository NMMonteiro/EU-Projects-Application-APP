import { MadeWithDyad } from "@/components/made-with-dyad";

const DashboardPage = () => {
  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 dark:text-white">Dashboard</h1>
      <p className="text-gray-600 dark:text-gray-300 mt-1">
        Welcome! Manage your projects from here.
      </p>
      
      <div className="mt-6">
        <div className="flex items-center justify-center h-64 border-2 border-dashed rounded-lg">
          <p className="text-gray-500">Your projects will appear here soon.</p>
        </div>
      </div>

      <div className="absolute bottom-4 right-4">
        <MadeWithDyad />
      </div>
    </div>
  );
};

export default DashboardPage;