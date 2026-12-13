import { useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Smile, Frown } from "lucide-react";

interface GameQuestionProps {
  num1: number;
  num2: number;
  questionPart: string;
  options: number[];
  isCorrect: boolean | null;
  selectedAnswer: number | null;
  isGameActive: boolean;
  onOptionClick: (value: number) => void;
  getSuccessMessage: () => { text: string; icon: string };
  getEncouragementMessage: () => { text: string; icon: string };
}

export function GameQuestion({
  num1,
  num2,
  questionPart,
  options,
  isCorrect,
  selectedAnswer,
  isGameActive,
  onOptionClick,
  getSuccessMessage,
  getEncouragementMessage,
}: GameQuestionProps) {
  const correctAnswer = (() => {
    switch (questionPart) {
      case "first":
        return num1;
      case "second":
        return num2;
      case "result":
        return num1 * num2;
      default:
        return num1 * num2;
    }
  })();

  /* One message per answer: icon and text from the same entry, not a new pick at every render */
  const message = useMemo(
    () => (isCorrect === null ? null : isCorrect ? getSuccessMessage() : getEncouragementMessage()),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [isCorrect, num1, num2, questionPart],
  );
  /* The chosen number; a wrong one is struck through, beside the right one in green */
  const chosen = (
    <span className={`w-24 ${isCorrect === false ? "line-through decoration-red-400 text-red-300" : ""}`}>
      {selectedAnswer !== null ? selectedAnswer : "?"}
    </span>
  );

  return (
    <div className="text-center">
      <div className="text-4xl font-bold mb-6 text-white flex items-center justify-center gap-4">
        {questionPart === "first" ? (
          <div className="flex items-center gap-2">
            {chosen}
            {isCorrect === false && (
              <span className="text-green-500">{correctAnswer}</span>
            )}
          </div>
        ) : (
          <span>{num1}</span>
        )}
        <span>×</span>
        {questionPart === "second" ? (
          <div className="flex items-center gap-2">
            {chosen}
            {isCorrect === false && (
              <span className="text-green-500">{correctAnswer}</span>
            )}
          </div>
        ) : (
          <span>{num2}</span>
        )}
        <span>=</span>
        {questionPart === "result" ? (
          <div className="flex items-center gap-2">
            {chosen}
            {isCorrect === false && (
              <span className="text-green-500">{correctAnswer}</span>
            )}
          </div>
        ) : (
          <span>{num1 * num2}</span>
        )}
      </div>
      
      <div className="grid grid-cols-5 gap-1 md:gap-3">
        {options.map((option) => (
          <Button
            key={option}
            onClick={() => onOptionClick(option)}
            disabled={isCorrect !== null}
            variant="outline"
            className={`w-full h-auto p-0 text-xl md:text-2xl font-bold aspect-square select-none active:scale-95 touch-manipulation ${
              selectedAnswer === option
                ? isCorrect === true
                  ? "bg-green-500 hover:bg-green-600"
                  : isCorrect === false
                  ? "bg-red-500 hover:bg-red-600"
                  : "bg-white/20"
                : "bg-white/20"
            } hover:bg-white/30 text-white`}
          >
            {option}
          </Button>
        ))}
      </div>

      <div className="min-h-[32px] mt-4">
        {isCorrect !== null && (
          <div className={`flex items-center justify-center gap-2 text-xl font-bold ${isCorrect ? "text-green-400" : "text-amber-400"}`}>
            {isCorrect ? (
              <>
                <Smile className="w-6 h-6" />
                <span className="animate-bounce">
                  {message?.icon} {message?.text}
                </span>
              </>
            ) : (
              <>
                <Frown className="w-6 h-6" />
                <span>
                  {message?.icon} {message?.text}
                </span>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}