import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../ui/card";
import { Button } from "../../ui/button";
import { Progress } from "../../ui/progress";

export default function CurrentCourseCard() {
  return (
    <Card className="bg-gray-800 border-gray-700">
      <CardHeader>
        <CardTitle>Current Course</CardTitle>
        <CardDescription>React Mastery</CardDescription>
      </CardHeader>
      <CardContent>
        <Progress value={60} className="h-2 mb-2 [&>*]:bg-[#FF9933]" />
        <p className="text-sm text-gray-400 mb-1">Progress: 60%</p>
        <p className="text-sm font-medium text-gray-300 mb-4">
          Next: Understanding Hooks
        </p>
        <Button className="w-full bg-[#FF9933] hover:bg-[#FFB866] text-black">
          Continue Learning
        </Button>
      </CardContent>
    </Card>
  );
}
