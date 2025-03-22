import { useQuiz } from "../contexts/QuizContext";

export default function Progress() {
  const { index, numQuestions, points, allPoints, answer } = useQuiz();

  return (
    <header className="progress">
      <progress
        max={numQuestions}
        value={index + Number(answer !== null)}
      ></progress>
      <p>
        Questions:{" "}
        <strong>
          <span className="num-color">{index + 1}</span>/{numQuestions}
        </strong>
      </p>
      <p>
        <strong>
          <span className="num-color">{points}</span>/{allPoints}
        </strong>
      </p>
    </header>
  );
}
