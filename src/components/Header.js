import { LOGO_URL } from "../utils/constants";

const Header = () => {
  return (
    <div className="nav">
      <img src={LOGO_URL} alt="food-logo" className="logo" />
      <ul className="nav-items">
        <li className="nav-item">Home</li>
        <li className="nav-item">About</li>
        <li className="nav-item">Contact</li>
      </ul>
    </div>
  );
};

export default Header;
