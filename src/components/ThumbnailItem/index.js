import './index.css'

const ThumbnailItem = props => {
  const {details, onClickThumbnail} = props
  const {id, thumbnailUrl} = details

  const clickThumb = () => {
    onClickThumbnail(id)
  }

  return (
    <li>
      <button type="button" onClick={clickThumb} className="thumb-btn">
        <img src={thumbnailUrl} alt="thumbnail" className="thumb-img" />
      </button>
    </li>
  )
}

export default ThumbnailItem
