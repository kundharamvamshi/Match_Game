import './index.css'

const TabItem = props => {
  const {details, onClickTab, isActive} = props
  const {tabId, displayText} = details

  const tabClick = () => {
    onClickTab(tabId)
  }

  return (
    <li>
      <button
        type="button"
        onClick={tabClick}
        className={`tab-btn ${isActive ? 'active-tab' : ''}`}
      >
        {displayText}
      </button>
    </li>
  )
}

export default TabItem
