import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const ElectionCivicTechFundPage = () => {
  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Election Civic Tech Fund</h1>
      <Card className="w-full max-w-2xl">
        <CardHeader>
          <CardTitle>Application Form</CardTitle>
          <CardDescription>Application form for the ECTF.</CardDescription>
        </CardHeader>
        <CardContent>
          <form>
            <div className="grid w-full items-center gap-4">
              <div className="flex flex-col space-y-1.5">
                <Label htmlFor="name">Project Name</Label>
                <Input id="name" placeholder="Name of your project" />
              </div>
              <div className="flex flex-col space-y-1.5">
                <Label htmlFor="email">Contact Email</Label>
                <Input id="email" placeholder="Your contact email" type="email" />
              </div>
            </div>
          </form>
        </CardContent>
        <CardFooter className="flex justify-end space-x-2">
          <Button variant="outline">Cancel</Button>
          <Button className="bg-eu-blue hover:bg-eu-blue/90 text-white">Submit Application</Button>
        </CardFooter>
      </Card>
    </div>
  );
};

export default ElectionCivicTechFundPage;