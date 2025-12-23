import {FiSearch, FiHeart, FiShoppingBag, FiUser, FiMenu} from 'react-icons/fi'

const Header = () => (
  <header className="header">
    <div className="header-top">
      <div className="menu-icon">
        <FiMenu />
      </div>
      <div className="logo">LOGO</div>
      <div className="header-icons">
        <FiSearch /> <FiHeart /> <FiShoppingBag />{' '}
        <FiUser className="desktop-only" />
      </div>
    </div>
    <nav className="nav-bar desktop-only">
      <span>SHOP</span>
      <span>SKILLS</span>
      <span>STORIES</span>
      <span>ABOUT</span>
      <span>CONTACT US</span>
    </nav>
  </header>
)

export default Header
