"use client";

import { ToolInvocation } from "ai";
import { useState } from "react";

interface QuestionItemProps {
  toolInvocation: ToolInvocation;
  onSubmitAnswer: (answer: string, correct: boolean) => void;
}

export default function QuestionItem({
  toolInvocation,
  onSubmitAnswer,
}: QuestionItemProps) {
  console.log(toolInvocation.args);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [hasSubmitted, setHasSubmitted] = useState(false);

  const handleAnswerClick = (answer: string) => {
    const isCorrect = answer == toolInvocation.args.correctAnswer;
    setSelectedAnswer(answer);
    setHasSubmitted(true);
    onSubmitAnswer(answer, isCorrect);
  };

  const getButtonStyle = (option: string) => {
    if (!hasSubmitted || selectedAnswer !== option) {
      return "bg-blue-500 hover:bg-blue-600";
    }

    if (option === toolInvocation.args.correctAnswer) {
      return "bg-green-500 hover:bg-green-600";
    }

    return "bg-red-500 hover:bg-red-600";
  };

  return (
    <div className="mt-4 p-4 border-2 border-gray-300 dark:border-zinc-600 rounded-lg">
      <h2 className="text-lg font-semibold mb-3">
        {toolInvocation.args.question}
      </h2>
      <div className="flex gap-3">
        <button
          className={`px-4 py-2 ${getButtonStyle(
            toolInvocation.args.option1
          )} text-white rounded-lg transition-colors`}
          onClick={() => handleAnswerClick(toolInvocation.args.option1)}
          disabled={hasSubmitted}
        >
          {toolInvocation.args.option1}
        </button>
        <button
          className={`px-4 py-2 ${getButtonStyle(
            toolInvocation.args.option2
          )} text-white rounded-lg transition-colors`}
          onClick={() => handleAnswerClick(toolInvocation.args.option2)}
          disabled={hasSubmitted}
        >
          {toolInvocation.args.option2}
        </button>
      </div>
      {hasSubmitted && (
        <p
          className={`mt-4 text-sm ${
            selectedAnswer === toolInvocation.args.correctAnswer
              ? "text-green-600"
              : "text-red-600"
          }`}
        >
          {selectedAnswer === toolInvocation.args.correctAnswer
            ? "✓ Richtig!"
            : "✗ Falsch - die richtige Antwort ist: " +
              toolInvocation.args.correctAnswer}
        </p>
      )}
    </div>
  );
}
