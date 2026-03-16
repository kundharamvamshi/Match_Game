import './index.css'

const ScoreCard = props => {
  const {score, onClickPlayAgain} = props

  return (
    <div className="score-card">
      <img
        src="https://assets.ccbp.in/frontend/react-js/match-game-trophy.png"
        alt="trophy"
        className="trophy"
      />

      <p className="your-score">Your Score</p>
      <p className="final-score">{score}</p>

      <button type="button" className="play-btn" onClick={onClickPlayAgain}>
        <img
          src="https://assets.ccbp.in/frontend/react-js/match-game-play-again-img.png"
          alt="reset"
          className="reset-icon"
        />
        Play Again
      </button>
    </div>
  )
}

export default ScoreCard
