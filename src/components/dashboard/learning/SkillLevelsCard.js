import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../ui/card";
import { Button } from "../../ui/button";
import { Progress } from "../../ui/progress";

function SkillBar({ skill, value }) {
  return (
    <div>
      <p className="text-sm font-medium text-gray-300 mb-1">{skill}</p>
      <Progress value={value} className="h-2 [&>*]:bg-[#FF9933]" />
    </div>
  );
}

export default function SkillLevelsCard() {
  return (
    <Card className="bg-gray-800 border-gray-700">
      <CardHeader>
        <CardTitle>Skill Levels</CardTitle>
        <CardDescription>Your current proficiency.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <SkillBar skill="Python" value={90} />
        <SkillBar skill="JavaScript" value={70} />
        <SkillBar skill="React" value={40} />
        <SkillBar skill="Node.js" value={15} />
        <Button
          variant="outline"
          className="w-full mt-2 border-gray-600 hover:bg-gray-700"
        >
          Take Skill Test
        </Button>
      </CardContent>
    </Card>
  );
}
