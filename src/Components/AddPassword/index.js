import {Component} from 'react'
import {v4 as uuidv4} from 'uuid'
import PasswordItem from '../PasswordItem'
import './index.css'

class AddPassword extends Component {
  state = {
    website: '',
    username: '',
    password: '',
    searchInput: '',
    showPasswords: false,
    passwordsList: [],
  }

  onChangeWebsite = event => {
    this.setState({website: event.target.value})
  }

  onChangePassword = event => {
    this.setState({password: event.target.value})
  }

  onChangeUsername = event => {
    this.setState({username: event.target.value})
  }

  onSearchChange = event => {
    this.setState({searchInput: event.target.value})
  }

  onToggleShowPasswords = event => {
    this.setState({showPasswords: event.target.checked})
  }

  onDeletePassword = id => {
    this.setState(prevState => ({
      passwordsList: prevState.passwordsList.filter(eachId => eachId.id !== id),
    }))
  }

  onAddPassword = event => {
    event.preventDefault()
    const {website, username, password} = this.state
    if (website !== '' && username !== '' && password !== '') {
      const newPassword = {
        id: uuidv4(),
        website,
        username,
        password,
      }
      this.setState(prevState => ({
        passwordsList: [...prevState.passwordsList, newPassword],
        website: '',
        username: '',
        password: '',
      }))
    }
  }

  render() {
    const {
      website,
      username,
      password,
      passwordsList,
      searchInput,
      showPasswords,
    } = this.state
    const passwordsCount = passwordsList.length
    const filterSearchResults = passwordsList.filter(item =>
      item.website.toLowerCase().includes(searchInput.toLowerCase()),
    )
    return (
      <div className="add-password-container">
        <img
          className="app-logo"
          src="https://assets.ccbp.in/frontend/react-js/password-manager-logo-img.png"
          alt="app logo"
        />
        <div className="add-password-card">
          <div className="form-section">
            <h2 className="form-title">Add New Password</h2>
            <form onSubmit={this.onAddPassword} className="password-form">
              <div className="input-field">
                <img
                  className="input-icon"
                  src="https://assets.ccbp.in/frontend/react-js/password-manager-website-img.png"
                  alt="website"
                />
                <input
                  type="text"
                  placeholder="Enter Website"
                  value={website}
                  onChange={this.onChangeWebsite}
                />
              </div>

              <div className="input-field">
                <img
                  className="input-icon"
                  src="https://assets.ccbp.in/frontend/react-js/password-manager-username-img.png "
                  alt="username"
                />
                <input
                  type="text"
                  placeholder="Enter Username"
                  value={username}
                  onChange={this.onChangeUsername}
                />
              </div>

              <div className="input-field">
                <img
                  className="input-icon"
                  src="https://assets.ccbp.in/frontend/react-js/password-manager-password-img.png "
                  alt="password"
                />
                <input
                  type="password"
                  placeholder="Enter Password"
                  value={password}
                  onChange={this.onChangePassword}
                />
              </div>

              <button type="submit" className="add-btn">
                Add
              </button>
            </form>
          </div>

          <div className="image-section">
            <img
              src="https://assets.ccbp.in/frontend/react-js/password-manager-sm-img.png"
              alt="password manager"
              className="illustration"
            />
          </div>
        </div>
        <br />
        <div className="passwords-display">
          <div className="passwords-header">
            <div className="passwords-count-container">
              <h1 className="your-passwords-heading">Your Passwords</h1>
              <p className="passwords-count">{passwordsCount}</p>
            </div>
            <div className="search-box">
              <img
                className="search-icon"
                src="https://assets.ccbp.in/frontend/react-js/password-manager-search-img.png"
                alt="search"
              />
              <input
                type="search"
                placeholder="Search by website"
                className="search-input"
                onChange={this.onSearchChange}
                value={searchInput}
              />
            </div>
          </div>
          <label className="show-checkbox">
            <input
              type="checkbox"
              checked={showPasswords}
              onChange={this.onToggleShowPasswords}
            />
            <span>Show Passwords</span>
          </label>
          {filterSearchResults.length === 0 ? (
            <div className="no-passwords">
              <img
                src="https://assets.ccbp.in/frontend/react-js/no-passwords-img.png"
                alt="no passwords"
                className="no-passwords-img"
                data-testid="delete"
              />
              <p>No Passwords</p>
            </div>
          ) : (
            <ul className="passwords-list">
              {filterSearchResults.map(eachItem => (
                <PasswordItem
                  key={eachItem.id}
                  passwordListDetails={eachItem}
                  onDeletePassword={this.onDeletePassword}
                  showPasswords={showPasswords}
                />
              ))}
            </ul>
          )}
        </div>
      </div>
    )
  }
}

export default AddPassword
