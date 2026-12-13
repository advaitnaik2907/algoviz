import { Link } from "react-router-dom";
import BrandLogo from "./BrandLogo";
import "./Footer.css";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer-content">

        <div className="site-footer-brand">
          <div className="site-footer-logo">
            <BrandLogo size={34} />
          </div>

          <p>
            Learn algorithms. Understand the logic.
            Visualize every step.
          </p>
        </div>

        <div className="site-footer-links">
          <div>
            <span>EXPLORE</span>

            <Link to="/data-structures">
              Data Structures
            </Link>

            <Link to="/algorithms">
              Algorithms
            </Link>
          </div>

          <div>
            <span>PRACTICE</span>

            <Link to="/quiz">
              Quizzes
            </Link>

            <Link to="/dashboard">
              Dashboard
            </Link>
          </div>
        </div>

      </div>

      <div className="site-footer-bottom">
        <p>
          © 2026 AlgoViz. Built for learning algorithms. <br/>Advait Naik
        </p>

        <p>
          Learn • Visualize • Practice
        </p>
      </div>
    </footer>
  );
}

export default Footer;