import { useQuiz } from "../contexts/QuizContext";

export default function Question() {
  const { questions } = useQuiz();
  return (
    <div className="question">
      <h4>{questions.question}</h4>
      <Options />
    </div>
  );
}

function Options() {
  const { questions, dispatch, answer, index } = useQuiz();
  const question = questions[index];
  const hasAnswered = answer !== null;

  return (
    <div className="options">
      {question.options.map((option, index) => {
        return (
          <button
            className={`btn btn-option ${index === answer ? "answer" : ""} ${
              hasAnswered
                ? index === question.correctOption
                  ? "correct"
                  : "wrong"
                : ""
            } `}
            disabled={hasAnswered}
            key={index}
            onClick={() => dispatch({ type: "newAnswer", payload: index })}
          >
            {" "}
            {option}{" "}
          </button>
        );
      })}
    </div>
  );
}
