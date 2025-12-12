import { Search, ShoppingBasket } from "lucide-react";

const HeaderComponent = () => {
  return (
    <div>
      <header className="header-section">
        <p className="logo">HappyEats.</p>
        <nav className="nav-section">
          <ul className="nav-items">
            <li className="nav-item">home</li>
            <li className="nav-item">menu</li>
            <li className="nav-item">mobile app</li>
            <li className="nav-item">Contact us</li>
          </ul>
        </nav>

        <div className="icon-section">
          <Search className="icon"/>
          <ShoppingBasket className="icon" />
          <button className="sign-in-button">sign in</button>
        </div>
      </header>
    </div>
  )
}

export default HeaderComponent
