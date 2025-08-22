import CurrentCourseCard from "../../../components/dashboard/learning/CurrentCourseCard";
import LearningStreakCard from "../../../components/dashboard/learning/LearningStreakCard";
import SkillLevelsCard from "../../../components/dashboard/learning/SkillLevelsCard";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../../../components/ui/card";
import { Button } from "../../../components/ui/button";

export default function LearningCenterPage() {
  return (
    <div className="grid auto-rows-max items-start gap-4 md:gap-8">
      {/* Top Row Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <LearningStreakCard />
        <CurrentCourseCard />
        <SkillLevelsCard />
      </div>

      {/* Today's Learning Plan Card */}
      <Card className="bg-gray-800 border-gray-700">
        <CardHeader>
          <CardTitle>Today's Learning Plan</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-3">
          <LearningPlanItem
            time="Morning (30 min)"
            tasks={["Coding Challenge", "Algorithm Practice"]}
            buttonText="Start Now"
          />
          <LearningPlanItem
            time="Afternoon (45 min)"
            tasks={["React Tutorial", "Build Component"]}
            buttonText="Start Later"
            variant="outline"
          />
          <LearningPlanItem
            time="Evening"
            tasks={["Review Notes", "Practice Problems"]}
            buttonText="Plan for Tonight"
            variant="outline"
          />
        </CardContent>
      </Card>

      {/* Recommended Learning Path Card */}
      <Card className="bg-gray-800 border-gray-700">
        <CardHeader>
          <CardTitle>Recommended Learning Path</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center text-center text-sm sm:text-base mb-4">
            <PathStep status="complete" label="HTML/CSS Basics" />
            <PathConnector />
            <PathStep status="complete" label="JavaScript" />
            <PathConnector />
            <PathStep status="progress" label="React" />
            <PathConnector />
            <PathStep status="locked" label="Node.js" />
          </div>
          <div className="flex flex-wrap gap-2 justify-center">
            <Button
              variant="outline"
              className="border-gray-600 hover:bg-gray-700"
            >
              View Full Path
            </Button>
            <Button
              variant="outline"
              className="border-gray-600 hover:bg-gray-700"
            >
              Customize Path
            </Button>
            <Button className="bg-[#FF9933] hover:bg-[#FFB866] text-black">
              Get AI Suggestions
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// Helper component for the learning plan
function LearningPlanItem({ time, tasks, buttonText, variant }) {
  return (
    <div className="p-4 rounded-lg bg-gray-700/50">
      <h3 className="font-semibold">{time}</h3>
      <ul className="list-disc list-inside text-sm text-gray-300 my-2">
        {tasks.map((task) => (
          <li key={task}>{task}</li>
        ))}
      </ul>
      <Button
        variant={variant}
        className={`w-full ${
          variant === "outline" ? "border-gray-600 hover:bg-gray-700" : ""
        }`}
      >
        {buttonText}
      </Button>
    </div>
  );
}

// Helper components for the learning path
function PathStep({ status, label }) {
  const statusClasses = {
    complete: "bg-green-500 border-green-400",
    progress: "bg-yellow-500 border-yellow-400 animate-pulse",
    locked: "bg-gray-600 border-gray-500",
  };
  return (
    <div className="flex flex-col items-center">
      <div
        className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${statusClasses[status]}`}
      >
        {status === "complete" && "✓"}
        {status === "progress" && "⏳"}
        {status === "locked" && "🔒"}
      </div>
      <p className="mt-2 font-medium">{label}</p>
    </div>
  );
}

function PathConnector() {
  return <div className="flex-1 h-0.5 bg-gray-600 mx-2"></div>;
}
