import { useState, useEffect, useRef } from "react";
import {
  ArrowLeft,
  Bot,
  User,
  Send,
  Sparkles,
  CheckCircle,
  Target,
  TrendingUp,
  Clock,
  Award,
  RotateCcw,
} from "lucide-react";

// Mock UI components since we can't import from custom paths
const Button = ({
  children,
  variant = "default",
  className = "",
  onClick,
  ...props
}) => {
  const baseStyles =
    "inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2";
  const variants = {
    default:
      "bg-orange-500 text-white hover:bg-orange-600 focus:ring-orange-500",
    outline:
      "border border-gray-600 text-gray-400 hover:text-white hover:border-orange-500 bg-transparent",
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${className}`}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  );
};

const Progress = ({ value, className = "" }) => (
  <div className={`bg-gray-700 rounded-full h-2 overflow-hidden ${className}`}>
    <div
      className="bg-orange-500 h-full transition-all duration-300 ease-out"
      style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
    />
  </div>
);

const Badge = ({ children, variant = "default", className = "" }) => {
  const baseStyles =
    "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium";
  const variants = {
    default: "bg-orange-500/20 text-orange-500 border border-orange-500/30",
    outline: "bg-gray-800 text-gray-400 border border-gray-600",
  };

  return (
    <span className={`${baseStyles} ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
};

// Enhanced questions with more comprehensive options
const questions = [
  {
    id: 1,
    text: "Hello! I'm your AI Career Advisor. Let's find the perfect career path for you. What type of work environment excites you most?",
    category: "Work Style",
    options: [
      {
        text: "Building digital products (apps, websites, software)",
        tags: ["technical", "creative", "building"],
        weight: {
          "Frontend Developer": 3,
          "Backend Developer": 3,
          "Mobile App Developer": 3,
        },
      },
      {
        text: "Analyzing data to uncover insights and patterns",
        tags: ["analytical", "data", "insights"],
        weight: {
          "Data Scientist": 4,
          "Business Analyst": 3,
          "Machine Learning Engineer": 4,
        },
      },
      {
        text: "Designing beautiful and intuitive user experiences",
        tags: ["creative", "design", "user-focused"],
        weight: { "UI/UX Designer": 4, "Frontend Developer": 2 },
      },
      {
        text: "Leading teams and driving product strategy",
        tags: ["leadership", "strategy", "management"],
        weight: { "Product Manager": 4, "Business Analyst": 2 },
      },
      {
        text: "Protecting systems and ensuring cybersecurity",
        tags: ["security", "technical", "protection"],
        weight: { "Cybersecurity Analyst": 4, "DevOps Engineer": 2 },
      },
      {
        text: "Marketing and growing business through digital channels",
        tags: ["marketing", "growth", "communication"],
        weight: { "Digital Marketing Specialist": 4, "Business Analyst": 1 },
      },
    ],
  },
  {
    id: 2,
    text: "Excellent choice! Now, which skills are you most interested in developing or already have experience with?",
    category: "Skills & Interests",
    options: [
      {
        text: "Programming languages (JavaScript, Python, Java)",
        tags: ["coding", "technical", "programming"],
        weight: {
          "Frontend Developer": 4,
          "Backend Developer": 4,
          "Data Scientist": 3,
          "Mobile App Developer": 4,
        },
      },
      {
        text: "Data analysis and machine learning techniques",
        tags: ["data", "ml", "analytics"],
        weight: {
          "Data Scientist": 4,
          "Machine Learning Engineer": 4,
          "Business Analyst": 3,
        },
      },
      {
        text: "Visual design and user research methodologies",
        tags: ["design", "research", "visual"],
        weight: { "UI/UX Designer": 4, "Frontend Developer": 2 },
      },
      {
        text: "Cloud platforms and infrastructure management",
        tags: ["cloud", "infrastructure", "devops"],
        weight: {
          "Cloud Architect": 4,
          "DevOps Engineer": 4,
          "Backend Developer": 2,
        },
      },
      {
        text: "Digital marketing and SEO optimization",
        tags: ["marketing", "seo", "digital"],
        weight: { "Digital Marketing Specialist": 4, "Business Analyst": 1 },
      },
      {
        text: "Business strategy and project management",
        tags: ["strategy", "management", "business"],
        weight: { "Product Manager": 4, "Business Analyst": 4 },
      },
    ],
  },
  {
    id: 3,
    text: "Great! What's your preferred work style and environment?",
    category: "Work Environment",
    options: [
      {
        text: "Remote work with flexible schedule",
        tags: ["remote", "flexible", "autonomous"],
        weight: {
          "Frontend Developer": 2,
          "Data Scientist": 3,
          "Digital Marketing Specialist": 3,
        },
      },
      {
        text: "Collaborative team environment with regular meetings",
        tags: ["collaborative", "team", "meetings"],
        weight: {
          "Product Manager": 3,
          "UI/UX Designer": 3,
          "Business Analyst": 2,
        },
      },
      {
        text: "Mix of independent work and team collaboration",
        tags: ["hybrid", "balanced", "versatile"],
        weight: {
          "Backend Developer": 3,
          "DevOps Engineer": 3,
          "Machine Learning Engineer": 3,
        },
      },
      {
        text: "Fast-paced startup environment with quick decisions",
        tags: ["startup", "fast-paced", "agile"],
        weight: {
          "Frontend Developer": 2,
          "Product Manager": 3,
          "Digital Marketing Specialist": 3,
        },
      },
    ],
  },
  {
    id: 4,
    text: "What kind of impact do you want to make in your career?",
    category: "Career Goals",
    options: [
      {
        text: "Create products that millions of people use daily",
        tags: ["impact", "scale", "user-focused"],
        weight: {
          "Frontend Developer": 3,
          "Product Manager": 4,
          "Mobile App Developer": 3,
        },
      },
      {
        text: "Solve complex problems with data-driven solutions",
        tags: ["problem-solving", "data-driven", "analytical"],
        weight: {
          "Data Scientist": 4,
          "Machine Learning Engineer": 4,
          "Business Analyst": 3,
        },
      },
      {
        text: "Make technology more accessible and user-friendly",
        tags: ["accessibility", "user-experience", "design"],
        weight: { "UI/UX Designer": 4, "Frontend Developer": 2 },
      },
      {
        text: "Build secure and scalable systems",
        tags: ["security", "scalability", "infrastructure"],
        weight: {
          "DevOps Engineer": 4,
          "Cybersecurity Analyst": 4,
          "Cloud Architect": 4,
        },
      },
      {
        text: "Drive business growth through strategic initiatives",
        tags: ["business-growth", "strategy", "leadership"],
        weight: {
          "Product Manager": 4,
          "Digital Marketing Specialist": 3,
          "Business Analyst": 3,
        },
      },
    ],
  },
  {
    id: 5,
    text: "Finally, what's your current experience level and learning preference?",
    category: "Experience Level",
    options: [
      {
        text: "Complete beginner, eager to learn from scratch",
        tags: ["beginner", "learning", "entry-level"],
        weight: {
          "Frontend Developer": 2,
          "Digital Marketing Specialist": 3,
          "UI/UX Designer": 2,
        },
      },
      {
        text: "Some experience, looking to specialize further",
        tags: ["intermediate", "specialization", "growth"],
        weight: {
          "Backend Developer": 3,
          "Data Scientist": 3,
          "DevOps Engineer": 3,
        },
      },
      {
        text: "Experienced professional seeking advanced roles",
        tags: ["experienced", "advanced", "leadership"],
        weight: {
          "Cloud Architect": 4,
          "Machine Learning Engineer": 3,
          "Product Manager": 4,
        },
      },
      {
        text: "Career changer with transferable skills",
        tags: ["career-change", "transferable", "adaptable"],
        weight: {
          "Business Analyst": 3,
          "Digital Marketing Specialist": 2,
          "Cybersecurity Analyst": 2,
        },
      },
    ],
  },
];

// Enhanced career matching algorithm
const getRecommendation = (answers) => {
  const scores = {
    "Frontend Developer": 0,
    "Backend Developer": 0,
    "Data Scientist": 0,
    "UI/UX Designer": 0,
    "Product Manager": 0,
    "DevOps Engineer": 0,
    "Mobile App Developer": 0,
    "Cybersecurity Analyst": 0,
    "Cloud Architect": 0,
    "Machine Learning Engineer": 0,
    "Digital Marketing Specialist": 0,
    "Business Analyst": 0,
  };

  // Calculate scores based on weighted answers
  Object.values(answers).forEach((answer) => {
    if (answer.weight) {
      Object.entries(answer.weight).forEach(([career, weight]) => {
        if (scores.hasOwnProperty(career)) {
          scores[career] += weight;
        }
      });
    }
  });

  // Find top 3 recommendations
  const sortedCareers = Object.entries(scores)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 3);

  return {
    primary: sortedCareers[0],
    alternatives: sortedCareers.slice(1),
    scores: scores,
  };
};

// Career descriptions for recommendations
const careerDescriptions = {
  "Frontend Developer": {
    description:
      "Perfect for creative problem-solvers who want to build user interfaces",
    nextSteps: [
      "Learn React or Vue.js",
      "Build a portfolio website",
      "Practice CSS and JavaScript",
    ],
    salary: "₹4-8 LPA",
    growth: "95%",
  },
  "Backend Developer": {
    description: "Ideal for logical thinkers who enjoy building robust systems",
    nextSteps: [
      "Master a backend language (Node.js/Python)",
      "Learn database design",
      "Understand API development",
    ],
    salary: "₹5-9 LPA",
    growth: "88%",
  },
  "Data Scientist": {
    description:
      "Great for analytical minds who love discovering insights from data",
    nextSteps: [
      "Learn Python and SQL",
      "Study statistics and ML",
      "Work on data projects",
    ],
    salary: "₹6-15 LPA",
    growth: "120%",
  },
  "UI/UX Designer": {
    description:
      "Perfect for creative professionals who want to improve user experiences",
    nextSteps: [
      "Master design tools (Figma)",
      "Learn user research methods",
      "Build a design portfolio",
    ],
    salary: "₹3-7 LPA",
    growth: "85%",
  },
  "Product Manager": {
    description:
      "Ideal for strategic thinkers who want to drive product vision",
    nextSteps: [
      "Learn product management frameworks",
      "Develop analytical skills",
      "Practice stakeholder management",
    ],
    salary: "₹8-20 LPA",
    growth: "76%",
  },
  "DevOps Engineer": {
    description:
      "Great for technical professionals who enjoy automation and infrastructure",
    nextSteps: [
      "Learn containerization (Docker)",
      "Master cloud platforms",
      "Practice CI/CD pipelines",
    ],
    salary: "₹6-12 LPA",
    growth: "110%",
  },
  "Mobile App Developer": {
    description: "Perfect for developers who want to create mobile experiences",
    nextSteps: [
      "Learn React Native or Flutter",
      "Master mobile UI patterns",
      "Build and publish apps",
    ],
    salary: "₹4-10 LPA",
    growth: "105%",
  },
  "Cybersecurity Analyst": {
    description: "Ideal for professionals who want to protect digital assets",
    nextSteps: [
      "Learn security frameworks",
      "Get certified (CEH, CISSP)",
      "Practice ethical hacking",
    ],
    salary: "₹5-12 LPA",
    growth: "92%",
  },
  "Cloud Architect": {
    description:
      "Great for experienced professionals who design scalable systems",
    nextSteps: [
      "Master AWS/Azure/GCP",
      "Learn infrastructure as code",
      "Design distributed systems",
    ],
    salary: "₹10-25 LPA",
    growth: "115%",
  },
  "Machine Learning Engineer": {
    description: "Perfect for those who want to build intelligent systems",
    nextSteps: [
      "Master Python and ML libraries",
      "Learn MLOps practices",
      "Build ML models",
    ],
    salary: "₹8-18 LPA",
    growth: "135%",
  },
  "Digital Marketing Specialist": {
    description: "Ideal for creative minds who want to drive business growth",
    nextSteps: [
      "Learn SEO and SEM",
      "Master analytics tools",
      "Create campaign strategies",
    ],
    salary: "₹3-8 LPA",
    growth: "78%",
  },
  "Business Analyst": {
    description:
      "Great for analytical thinkers who bridge business and technology",
    nextSteps: [
      "Learn business analysis techniques",
      "Master data visualization",
      "Understand agile methodologies",
    ],
    salary: "₹4-10 LPA",
    growth: "82%",
  },
};

export default function CareerAdvisor({ onBack }) {
  const [messages, setMessages] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [isFinished, setIsFinished] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [recommendations, setRecommendations] = useState(null);
  const chatEndRef = useRef(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const progress =
    ((currentQuestionIndex + Object.keys(answers).length) / questions.length) *
    100;

  useEffect(() => {
    setMessages([
      {
        sender: "ai",
        text: questions[0].text,
        options: questions[0].options,
        category: questions[0].category,
      },
    ]);
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleOptionSelect = (option, questionId) => {
    const newMessages = [...messages, { sender: "user", text: option.text }];
    setMessages(newMessages);

    const newAnswers = { ...answers, [questionId]: option };
    setAnswers(newAnswers);

    const nextQuestionIndex = currentQuestionIndex + 1;

    if (nextQuestionIndex < questions.length) {
      setCurrentQuestionIndex(nextQuestionIndex);
      const nextQuestion = questions[nextQuestionIndex];

      setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          {
            sender: "ai",
            text: nextQuestion.text,
            options: nextQuestion.options,
            category: nextQuestion.category,
          },
        ]);
      }, 800);
    } else {
      setIsFinished(true);
      setIsLoading(true);

      setTimeout(() => {
        const recommendation = getRecommendation(newAnswers);
        setRecommendations(recommendation);
        setIsLoading(false);

        const primaryCareer = recommendation.primary[0];
        const confidence = Math.min(95, (recommendation.primary[1] / 20) * 100);

        setMessages((prev) => [
          ...prev,
          {
            sender: "ai",
            text: `🎉 **Analysis Complete!** Based on your responses, I'm ${confidence.toFixed(
              0
            )}% confident that **${primaryCareer}** would be an excellent career fit for you!`,
            isRecommendation: true,
            recommendations: recommendation,
          },
        ]);
      }, 2000);
    }
  };

  const resetQuiz = () => {
    setMessages([]);
    setCurrentQuestionIndex(0);
    setAnswers({});
    setIsFinished(false);
    setIsLoading(false);
    setRecommendations(null);

    setTimeout(() => {
      setMessages([
        {
          sender: "ai",
          text: questions[0].text,
          options: questions[0].options,
          category: questions[0].category,
        },
      ]);
    }, 300);
  };

  const goToPreviousQuestion = () => {
    if (currentQuestionIndex > 0 || isFinished) {
      const prevIndex = isFinished
        ? questions.length - 1
        : currentQuestionIndex - 1;
      const prevQuestionId = questions[prevIndex].id;

      // Remove the last user message and AI message
      const filteredMessages = messages.slice(0, -2);
      setMessages(filteredMessages);

      // Remove the answer for the current question
      const updatedAnswers = { ...answers };
      delete updatedAnswers[
        questions[currentQuestionIndex]?.id ||
          questions[questions.length - 1].id
      ];
      setAnswers(updatedAnswers);

      // Reset states
      setCurrentQuestionIndex(prevIndex);
      setIsFinished(false);
      setIsLoading(false);
      setRecommendations(null);

      // Add the previous question back
      setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          {
            sender: "ai",
            text: questions[prevIndex].text,
            options: questions[prevIndex].options,
            category: questions[prevIndex].category,
          },
        ]);
      }, 300);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 p-4">
      <div className="bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 rounded-2xl p-8 w-full max-w-4xl mx-auto shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-orange-500/20 border border-orange-500/30 rounded-xl">
              <Bot className="h-8 w-8 text-orange-500" />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-white">
                AI Career Advisor
              </h2>
              <p className="text-gray-400">
                Discover your perfect career match
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              onClick={onBack}
              className="border-gray-600 text-gray-400 hover:text-white hover:border-orange-500"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Main
            </Button>
            {(currentQuestionIndex > 0 || isFinished) && (
              <Button
                variant="outline"
                onClick={goToPreviousQuestion}
                className="border-gray-600 text-gray-400 hover:text-white hover:border-orange-500"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Previous
              </Button>
            )}
            {isFinished && (
              <Button
                variant="outline"
                onClick={resetQuiz}
                className="border-gray-600 text-gray-400 hover:text-white hover:border-orange-500"
              >
                <RotateCcw className="h-4 w-4 mr-2" />
                Start Over
              </Button>
            )}
          </div>
        </div>

        {/* Progress Bar */}
        {!isFinished && (
          <div className="mb-8">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium text-gray-300">
                Question {Math.min(currentQuestionIndex + 1, questions.length)}{" "}
                of {questions.length}
              </span>
              <span className="text-sm text-orange-500 font-semibold">
                {Math.round(progress)}% Complete
              </span>
            </div>
            <Progress value={progress} className="h-2 bg-gray-700" />
          </div>
        )}

        {/* Loading State */}
        {isLoading && (
          <div className="flex flex-col items-center justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mb-4"></div>
            <p className="text-gray-400">Analyzing your responses...</p>
          </div>
        )}

        {/* Chat Area */}
        <div className="h-[500px] overflow-y-auto pr-4 space-y-6 mb-6 bg-gray-900/30 rounded-xl p-6 border border-gray-700">
          {messages.map((msg, index) => (
            <div
              key={index}
              className={`flex items-start gap-4 ${
                msg.sender === "user" ? "justify-end" : ""
              }`}
            >
              {msg.sender === "ai" && (
                <div className="flex-shrink-0 p-2 bg-orange-500/20 border border-orange-500/30 rounded-xl">
                  <Bot className="h-5 w-5 text-orange-500" />
                </div>
              )}

              <div
                className={`max-w-lg rounded-2xl p-6 ${
                  msg.sender === "ai"
                    ? "bg-gray-800 border border-gray-600 text-gray-100"
                    : "bg-orange-500 text-white"
                }`}
              >
                {msg.category && (
                  <Badge className="mb-3 bg-orange-500/20 text-orange-500 border-orange-500/30">
                    {msg.category}
                  </Badge>
                )}

                <p
                  className="text-lg leading-relaxed"
                  dangerouslySetInnerHTML={{
                    __html: msg.text
                      .replace(
                        /\*\*(.*?)\*\*/g,
                        "<strong class='text-orange-500'>$1</strong>"
                      )
                      .replace(/🎉/g, "<span class='text-2xl'>🎉</span>"),
                  }}
                />

                {msg.sender === "ai" && msg.options && !isFinished && (
                  <div className="mt-6 space-y-3">
                    {msg.options.map((option, i) => (
                      <button
                        key={i}
                        onClick={() =>
                          handleOptionSelect(
                            option,
                            questions[currentQuestionIndex].id
                          )
                        }
                        className="w-full text-left px-4 py-4 bg-gray-700 hover:bg-gray-600 rounded-xl transition-all duration-200 text-white border border-gray-600 hover:border-orange-500 hover:shadow-lg group"
                      >
                        <div className="flex items-start justify-between">
                          <span className="flex-1 font-medium group-hover:text-orange-500 transition-colors">
                            {option.text}
                          </span>
                          <ArrowLeft className="h-4 w-4 text-gray-400 group-hover:text-orange-500 transition-colors rotate-180" />
                        </div>
                        {option.tags && (
                          <div className="flex flex-wrap gap-1 mt-2">
                            {option.tags.map((tag, tagIndex) => (
                              <Badge
                                key={tagIndex}
                                variant="outline"
                                className="text-xs bg-gray-800 text-gray-400 border-gray-600"
                              >
                                {tag}
                              </Badge>
                            ))}
                          </div>
                        )}
                      </button>
                    ))}
                  </div>
                )}

                {msg.isRecommendation && recommendations && (
                  <div className="mt-6 space-y-4">
                    <div className="bg-gray-900/50 rounded-xl p-4 border border-gray-600">
                      <h3 className="text-xl font-bold text-orange-500 mb-3 flex items-center gap-2">
                        <Target className="h-5 w-5" />
                        Your Top Career Match
                      </h3>
                      <div className="space-y-3">
                        <div className="text-2xl font-bold text-white">
                          {recommendations.primary[0]}
                        </div>
                        <p className="text-gray-300">
                          {
                            careerDescriptions[recommendations.primary[0]]
                              ?.description
                          }
                        </p>
                        <div className="grid grid-cols-2 gap-4 mt-4">
                          <div className="flex items-center gap-2">
                            <TrendingUp className="h-4 w-4 text-green-400" />
                            <span className="text-sm text-gray-400">
                              Salary:
                            </span>
                            <span className="text-white font-medium">
                              {
                                careerDescriptions[recommendations.primary[0]]
                                  ?.salary
                              }
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Award className="h-4 w-4 text-blue-400" />
                            <span className="text-sm text-gray-400">
                              Growth:
                            </span>
                            <span className="text-green-400 font-medium">
                              {
                                careerDescriptions[recommendations.primary[0]]
                                  ?.growth
                              }
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="bg-gray-900/30 rounded-xl p-4 border border-gray-600">
                      <h4 className="font-semibold text-gray-200 mb-2 flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-400" />
                        Next Steps to Get Started:
                      </h4>
                      <ul className="space-y-1 text-sm text-gray-300">
                        {careerDescriptions[
                          recommendations.primary[0]
                        ]?.nextSteps.map((step, i) => (
                          <li key={i} className="flex items-center gap-2">
                            <div className="w-1.5 h-1.5 rounded-full bg-orange-500"></div>
                            {step}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {recommendations.alternatives.length > 0 && (
                      <div className="bg-gray-900/30 rounded-xl p-4 border border-gray-600">
                        <h4 className="font-semibold text-gray-200 mb-2">
                          Alternative Career Paths:
                        </h4>
                        <div className="space-y-2">
                          {recommendations.alternatives.map(
                            ([career, score], i) => (
                              <div
                                key={i}
                                className="flex items-center justify-between"
                              >
                                <span className="text-gray-300">{career}</span>
                                <Badge
                                  variant="outline"
                                  className="text-xs bg-gray-800 text-gray-400 border-gray-600"
                                >
                                  {Math.round(
                                    (score / recommendations.primary[1]) * 100
                                  )}
                                  % match
                                </Badge>
                              </div>
                            )
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {msg.sender === "user" && (
                <div className="flex-shrink-0 p-2 bg-orange-500/20 border border-orange-500/30 rounded-xl">
                  <User className="h-5 w-5 text-orange-500" />
                </div>
              )}
            </div>
          ))}
          <div ref={chatEndRef} />
        </div>
      </div>
    </div>
  );
}
