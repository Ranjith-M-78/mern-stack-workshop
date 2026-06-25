import "./header.css";
import logo from "./assets/Amazon-logo.jpg";

function Header() {
  return (
    <>
      <div className="topheader">
        <marquee scrollamount="10">
          <h3>PLACE YOUR ORDER NOW!!!</h3>
        </marquee>
      </div>
      <div className="header-box">
        <div className="logo-circle">
          <img src={logo} alt="Company logo" />
        </div>
        <div className="cart">
          <button type="button">cart</button>
        </div>
        <div className="search-box">
          <input type="text" placeholder="Search..." />
          <button type="button">Search</button>
        </div>

        <div className="login">
        <button>Login</button>

      </div>
      </div>
    </>
  );
}
export default Header;