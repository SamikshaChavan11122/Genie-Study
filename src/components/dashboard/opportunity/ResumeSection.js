import { Button } from "../../ui/button";
import { PlusCircle, ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";

export default function ResumeSection({
  title,
  children,
  onAdd,
  collapsible = false,
  defaultExpanded = true,
}) {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);

  const handleAddClick = () => {
    if (onAdd) {
      onAdd();
    } else {
      // Default behavior - could trigger a modal or form
      console.log(`Add new ${title.toLowerCase()} entry`);
    }
  };

  const toggleExpanded = () => {
    if (collapsible) {
      setIsExpanded(!isExpanded);
    }
  };

  return (
    <div className="mb-10">
      <div className="flex justify-between items-center mb-6 pb-3 border-b border-gradient-to-r from-transparent via-gray-600 to-transparent">
        <div className="flex items-center gap-3">
          <h2
            className={`text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent ${
              collapsible ? "cursor-pointer select-none" : ""
            }`}
            onClick={toggleExpanded}
          >
            {title}
          </h2>
          {collapsible && (
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleExpanded}
              className="h-8 w-8 p-0 hover:bg-gray-700 text-gray-400 hover:text-white"
            >
              {isExpanded ? (
                <ChevronUp className="h-4 w-4" />
              ) : (
                <ChevronDown className="h-4 w-4" />
              )}
            </Button>
          )}
        </div>

        {isExpanded && (
          <Button
            variant="ghost"
            onClick={handleAddClick}
            className="hover:bg-blue-600/20 hover:text-blue-300 transition-all duration-300 group border border-transparent hover:border-blue-600/30"
          >
            <PlusCircle className="h-4 w-4 mr-2 group-hover:rotate-90 transition-transform duration-300" />
            <span className="text-sm font-medium">
              Add{" "}
              {title.slice(0, -1).toLowerCase() === "experience"
                ? "Experience"
                : "Entry"}
            </span>
          </Button>
        )}
      </div>

      {/* Animated content container */}
      <div
        className={`transition-all duration-300 ease-in-out ${
          isExpanded
            ? "opacity-100 max-h-none"
            : "opacity-0 max-h-0 overflow-hidden"
        }`}
      >
        <div className="space-y-5">{children}</div>
      </div>

      {/* Visual separator for sections */}
      <div className="mt-8 h-px bg-gradient-to-r from-transparent via-gray-700 to-transparent"></div>
    </div>
  );
}
