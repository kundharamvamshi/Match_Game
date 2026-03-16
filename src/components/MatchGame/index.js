import {useState, useEffect} from 'react'
import TabItem from '../TabItem'
import ThumbnailItem from '../ThumbnailItem'
import ScoreCard from '../ScoreCard'
import './index.css'

const MatchGame = props => {
  const {imagesList, tabsList} = props

  const [activeTabId, setActiveTabId] = useState('FRUIT')
  const [time, setTime] = useState(60)
  const [score, setScore] = useState(0)
  const [randomImg, setRandomImg] = useState('')
  const [isGameOver, setIsGameOver] = useState(false)

  useEffect(() => {
    setRandomImg(imagesList[0].imageUrl)
    if (!isGameOver) {
      const timerId = setInterval(() => {
        setTime(prev => {
          if (prev > 1) {
            return prev - 1
          } else {
            setIsGameOver(true)
            return 0
          }
        })
      }, 1000)

      return () => clearInterval(timerId)
    }
  }, [imagesList, isGameOver])

  const onClickTab = tabId => {
    setActiveTabId(tabId)
  }

  const getRandomImage = () => {
    const randomIndex = Math.floor(Math.random() * imagesList.length)
    return imagesList[randomIndex].imageUrl
  }

  const onClickThumbnail = id => {
    const clicked = imagesList.find(each => each.id === id)
    if (clicked.imageUrl === randomImg) {
      setScore(prev => prev + 1)
      setRandomImg(getRandomImage())
    } else {
      setIsGameOver(true)
    }
  }

  const resetGame = () => {
    setActiveTabId('FRUIT')
    setTime(60)
    setScore(0)
    setRandomImg(imagesList[0].imageUrl)
    setIsGameOver(false)
  }

  const renderGame = () => {
    const filtered = imagesList.filter(each => each.category === activeTabId)

    return (
      <div className="game-section">
        <img src={randomImg} alt="match" className="match-img" />

        <ul className="tabs-list">
          {tabsList.map(each => (
            <TabItem
              key={each.tabId}
              details={each}
              onClickTab={onClickTab}
              isActive={activeTabId === each.tabId}
            />
          ))}
        </ul>

        <ul className="thumb-list">
          {filtered.map(each => (
            <ThumbnailItem
              key={each.id}
              details={each}
              onClickThumbnail={onClickThumbnail}
            />
          ))}
        </ul>
      </div>
    )
  }

  return (
    <div className="app-container">
      <nav className="nav-bar">
        <img
          src="https://assets.ccbp.in/frontend/react-js/match-game-website-logo.png"
          alt="website logo"
          className="logo"
        />

        <ul className="nav-info">
          <li>
            <p className="score-text">Score: </p>
            <p className="score-value">{score}</p>
          </li>
          <li className="timer-section">
            <img
              src="https://assets.ccbp.in/frontend/react-js/match-game-timer-img.png"
              alt="timer"
              className="timer-img"
            />
            <p className="time">{time} sec</p>
          </li>
        </ul>
      </nav>

      {isGameOver ? (
        <ScoreCard score={score} onClickPlayAgain={resetGame} />
      ) : (
        renderGame()
      )}
    </div>
  )
}

export default MatchGame
