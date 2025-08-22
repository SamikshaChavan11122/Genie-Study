import React from "react";
import { Mic, Volume2 } from "lucide-react";
import PropTypes from "prop-types";

/**
 * CommandItem Component
 * Displays an individual voice command with description
 *
 * @param {string} command - The voice command text
 * @param {string} description - Description of what the command does
 */
export default function CommandItem({ command, description }) {
  const handleSpeakCommand = () => {
    if ("speechSynthesis" in window) {
      const utterance = new SpeechSynthesisUtterance(command);
      utterance.rate = 0.8;
      utterance.volume = 0.7;
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <div className="group relative flex items-start gap-4 p-5 rounded-xl bg-gray-900/60 border border-gray-800/50 hover:bg-gray-800/80 hover:border-gray-700/50 transition-all duration-300 ease-in-out hover:shadow-lg">
      {/* Microphone Icon */}
      <div className="flex-shrink-0 mt-0.5">
        <div className="p-2 rounded-lg bg-[#FF9933]/10 border border-[#FF9933]/20 group-hover:bg-[#FF9933]/20 transition-colors duration-300">
          <Mic className="h-4 w-4 text-[#FF9933] group-hover:scale-110 transition-transform duration-300" />
        </div>
      </div>

      {/* Command Content */}
      <div className="flex-grow min-w-0">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-grow">
            <p className="font-semibold text-white text-base leading-relaxed mb-1 group-hover:text-gray-100 transition-colors duration-300">
              "{command}"
            </p>
            <p className="text-sm text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors duration-300">
              {description}
            </p>
          </div>

          {/* Audio Preview Button */}
          <button
            onClick={handleSpeakCommand}
            className="flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-1.5 rounded-md hover:bg-gray-700/50 text-gray-400 hover:text-[#FF9933]"
            title="Listen to command pronunciation"
            aria-label={`Listen to pronunciation of: ${command}`}
          >
            <Volume2 className="h-3 w-3" />
          </button>
        </div>
      </div>

      {/* Hover Accent Border */}
      <div className="absolute inset-0 rounded-xl border border-[#FF9933]/0 group-hover:border-[#FF9933]/30 transition-colors duration-300 pointer-events-none" />
    </div>
  );
}

// PropTypes for type checking
CommandItem.propTypes = {
  command: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
};

// Default props
CommandItem.defaultProps = {
  command: "",
  description: "",
};
