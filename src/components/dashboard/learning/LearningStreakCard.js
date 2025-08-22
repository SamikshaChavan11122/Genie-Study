import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Button } from "../../ui/button";
import { Flame } from "lucide-react";

export default function LearningStreakCard() {
  return (
    <Card className="bg-gray-800 border-gray-700 text-center">
      <CardHeader>
        <CardTitle>Learning Streak</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col items-center gap-2">
        <div className="text-6xl font-bold text-[#FF9933]">45</div>
        <div className="text-lg font-medium">DAYS</div>
        <div className="flex text-yellow-400">
          <Flame /> <Flame /> <Flame /> <Flame /> <Flame />
        </div>
        <Button className="w-full mt-4 bg-gray-700 hover:bg-gray-600">
          Keep Going!
        </Button>
      </CardContent>
    </Card>
  );
}
