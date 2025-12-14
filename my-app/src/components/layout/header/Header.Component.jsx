import Logo from "../../common/Logo";
import Navigation from "./Navigation";
import { useNavigate } from "react-router-dom";
import "./Header.css";

const HeaderComponent = ({ activeTab }) => {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <header className="header">
      <div className="header-content">
        <Logo />
        <Navigation activeTab={activeTab} />
        <button className="logout-btn" onClick={logout}>
          Sign me out
        </button>
      </div>
    </header>
  );
};

export default HeaderComponent;
