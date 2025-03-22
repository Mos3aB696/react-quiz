export default function Question({ question, dispatch, answer }) {
  console.log(question);
  return (
    <div className="question">
      <h4>{question.question}</h4>
      <Options question={question} dispatch={dispatch} answer={answer} />
    </div>
  );
}

function Options({ question, dispatch, answer }) {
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
