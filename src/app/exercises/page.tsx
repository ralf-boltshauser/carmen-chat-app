"use client";

import { useEffect, useRef, useState } from "react";

// Exercise type definition
type Exercise = {
  question: string;
  option1: string;
  option2: string;
  correctAnswer: string;
};

// Message type for chat interface
type Message = {
  id: string;
  type: "question" | "answer";
  content: Exercise | string;
};

// Array of exercises
const allExercises: Exercise[] = [
  {
    question: "Der Kleine / kleine lacht.",
    option1: "Kleine",
    option2: "kleine",
    correctAnswer: "Kleine",
  },
  {
    question: "Die schnelle Katze rennt.",
    option1: "Schnelle",
    option2: "schnelle",
    correctAnswer: "schnelle",
  },
  {
    question: "Das Neue fasziniert.",
    option1: "Neue",
    option2: "neue",
    correctAnswer: "Neue",
  },
  {
    question: "Die junge Frau tanzt.",
    option1: "Junge",
    option2: "junge",
    correctAnswer: "junge",
  },
  {
    question: "Der Alte erzählt Geschichten.",
    option1: "Alte",
    option2: "alte",
    correctAnswer: "Alte",
  },
  {
    question: "Das schöne Haus steht am See.",
    option1: "Schöne",
    option2: "schöne",
    correctAnswer: "schöne",
  },
  {
    question: "Der Rote lacht.",
    option1: "Rote",
    option2: "rote",
    correctAnswer: "Rote",
  },
  {
    question: "Die kluge Schülerin lernt.",
    option1: "Kluge",
    option2: "kluge",
    correctAnswer: "kluge",
  },
  {
    question: "Das Unbekannte überrascht mich.",
    option1: "Unbekannte",
    option2: "unbekannte",
    correctAnswer: "Unbekannte",
  },
  {
    question: "Der Dunkle bleibt geheimnisvoll.",
    option1: "Dunkle",
    option2: "dunkle",
    correctAnswer: "Dunkle",
  },
  {
    question: "Die frische Brise belebt.",
    option1: "Frische",
    option2: "frische",
    correctAnswer: "frische",
  },
  {
    question: "Das Interessante wird enthüllt.",
    option1: "Interessante",
    option2: "interessante",
    correctAnswer: "Interessante",
  },
  {
    question: "Der Falsche wurde entlarvt.",
    option1: "Falsche",
    option2: "falsche",
    correctAnswer: "Falsche",
  },
  {
    question: "Die kleine Blume erblüht.",
    option1: "Kleine",
    option2: "kleine",
    correctAnswer: "kleine",
  },
  {
    question: "Der Starke triumphiert.",
    option1: "Starke",
    option2: "starke",
    correctAnswer: "Starke",
  },
  {
    question: "Das Gewöhnliche erscheint plötzlich besonders.",
    option1: "Gewöhnliche",
    option2: "gewöhnliche",
    correctAnswer: "Gewöhnliche",
  },
  {
    question: "Die laute Musik stört.",
    option1: "Laute",
    option2: "laute",
    correctAnswer: "laute",
  },
  {
    question: "Der Wundersame zeigt sich.",
    option1: "Wundersame",
    option2: "wundersame",
    correctAnswer: "Wundersame",
  },
  {
    question: "Die neue Idee inspiriert.",
    option1: "Neue",
    option2: "neue",
    correctAnswer: "neue",
  },
  {
    question: "Das Gute triumphiert.",
    option1: "Gute",
    option2: "gute",
    correctAnswer: "Gute",
  },
];

// Function to get random exercises
const getRandomExercises = (count: number) => {
  const shuffled = [...allExercises].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
};

export default function ExercisePage() {
  // Initialize with the first exercise by default
  const [exercises, setExercises] = useState<Exercise[]>([allExercises[0]]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [isInitialized, setIsInitialized] = useState(false);

  // Initialize random exercises after first render
  useEffect(() => {
    if (!isInitialized) {
      const initialExercises = getRandomExercises(5);
      setExercises(initialExercises);
      setMessages([
        {
          id: "initial",
          type: "question",
          content: initialExercises[0],
        },
      ]);
      setIsInitialized(true);
    }
  }, [isInitialized]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleOptionClick = (option: string, exercise: Exercise) => {
    const isCorrect = option === exercise.correctAnswer;
    const nextIndex = currentExerciseIndex + 1;

    // Add the answer message
    setMessages((prev) => [
      ...prev,
      {
        id: `answer-${currentExerciseIndex}`,
        type: "answer",
        content: `${option} - ${
          isCorrect
            ? "Richtig! 👏"
            : "Leider falsch. Die richtige Antwort ist: " +
              exercise.correctAnswer
        }`,
      },
    ]);

    // If we're near the end of current exercises, get more
    if (nextIndex >= exercises.length - 2) {
      const newExercises = getRandomExercises(5);
      setExercises((prev) => [...prev, ...newExercises]);
    }

    // Add the next question
    setCurrentExerciseIndex(nextIndex);
    setMessages((prev) => [
      ...prev,
      {
        id: `question-${nextIndex}`,
        type: "question",
        content: exercises[nextIndex],
      },
    ]);
  };

  if (!isInitialized) {
    return null;
  }

  return (
    <div className="flex flex-col w-full max-w-md py-24 mx-auto stretch">
      <div className="mb-16 space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${
              message.type === "answer" ? "justify-end" : "justify-start"
            }`}
          >
            <div
              className={`max-w-[80%] rounded-lg px-4 py-2 whitespace-pre-wrap ${
                message.type === "answer"
                  ? "bg-blue-500 text-white rounded-br-none"
                  : "bg-gray-200 dark:bg-zinc-700 rounded-bl-none"
              }`}
            >
              {message.type === "question" ? (
                <div className="space-y-4">
                  <p className="text-lg">
                    {(message.content as Exercise).question}
                  </p>
                  <div className="space-y-2">
                    <button
                      className="w-full p-2 text-left rounded-lg border bg-white hover:bg-gray-100 text-gray-800"
                      onClick={() =>
                        handleOptionClick(
                          (message.content as Exercise).option1,
                          message.content as Exercise
                        )
                      }
                    >
                      {(message.content as Exercise).option1}
                    </button>
                    <button
                      className="w-full p-2 text-left rounded-lg border bg-white hover:bg-gray-100 text-gray-800"
                      onClick={() =>
                        handleOptionClick(
                          (message.content as Exercise).option2,
                          message.content as Exercise
                        )
                      }
                    >
                      {(message.content as Exercise).option2}
                    </button>
                  </div>
                </div>
              ) : (
                <p className="text-lg">{message.content as string}</p>
              )}
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>
    </div>
  );
}
