import './index.css'

const PasswordItem = props => {
  const {passwordListDetails, onDeletePassword, showPasswords} = props
  const {id, website, username, password} = passwordListDetails
  const initial = website ? website[0].toUpperCase() : '?'
  const starImage =
    'https://assets.ccbp.in/frontend/react-js/password-manager-stars-img.png'

  const deletePassword = () => {
    onDeletePassword(id)
  }
  return (
    <li className="password-item">
      <div className="avatar">
        <span className="avatar-text">{initial}</span>
      </div>
      <div className="details">
        <p className="website-text">{website}</p>
        <p className="username-text">{username}</p>
      </div>
      <div className="password-column">
        {showPasswords ? (
          <p className="password-text">{password}</p>
        ) : (
          <img
            className="stars-image"
            src="https://assets.ccbp.in/frontend/react-js/password-manager-stars-img.png"
            alt="stars"
          />
        )}
      </div>
      <button
        type="button"
        className="delete-btn"
        onClick={deletePassword}
        data-testid="delete"
      >
        <img
          className="delete-logo"
          src="https://assets.ccbp.in/frontend/react-js/password-manager-delete-img.png"
          alt="delete"
        />
      </button>
    </li>
  )
}

export default PasswordItem
