import { useQuiz } from "../contexts/QuizContext";

export default function EndScreen() {
  const { points, allPoints, highScore, dispatch } = useQuiz();
  const percentage = Math.round((points / allPoints) * 100);
  let emoji;
  if (percentage === 100) emoji = "🥇";
  if (percentage >= 80 && percentage < 100) emoji = "🎉";
  if (percentage >= 50 && percentage < 80) emoji = "🙃";
  if (percentage >= 0 && percentage < 50) emoji = "🤨";
  if (percentage === 0) emoji = "🤦‍♂️";
  return (
    <>
      <div className="result">
        <p>
          <span>{emoji}</span> You scored {points} out of {allPoints} points (
          {percentage}%)
        </p>
      </div>
      <p className="highscore">( Highscore: {highScore} points )</p>
      <button
        className="btn "
        style={{ margin: "auto" }}
        onClick={() => dispatch({ type: "restart" })}
      >
        Restart Quiz 💥
      </button>
    </>
  );
}
