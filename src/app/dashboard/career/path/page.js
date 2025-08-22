import CareerStepCard from "../../../../components/dashboard/career/CareerStepCard";

// Sample data for the career path
const careerPath = [
  {
    title: "Skill Building",
    description: "Master foundational skills in frontend development.",
    status: "complete",
    duration: "3-4 Months",
  },
  {
    title: "Portfolio Development",
    description: "Build 3-5 high-quality projects to showcase your skills.",
    status: "progress",
    duration: "1-2 Months",
  },
  {
    title: "Internship",
    description: "Gain real-world experience through a 3-6 month internship.",
    status: "planned",
    duration: "3-6 Months",
  },
  {
    title: "Full-Time Job",
    description: "Land your first full-time role as a Frontend Developer.",
    status: "planned",
    duration: "1-2 Months",
  },
];

export default function MyCareerPathPage() {
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-3xl font-bold">My Career Path</h1>
        <p className="text-gray-400">
          Your personalized roadmap to becoming a Frontend Developer.
        </p>
      </div>

      <div className="space-y-8 relative">
        <div className="space-y-8">
          {careerPath.map((step, index) => (
            <CareerStepCard
              key={index}
              {...step}
              isLast={index === careerPath.length - 1}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
