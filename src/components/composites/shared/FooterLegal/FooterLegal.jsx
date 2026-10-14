// FooterLegal.jsx
import { Link } from "react-router-dom";

const FooterLegal = () => (
  <div className="flex flex-col items-center gap-2 bg-primary py-8 text-sm text-white">
    <small className="text-sm">
      Copyright © {new Date().getFullYear()} wannatie.com, Inc.
    </small>

    <nav aria-label="Legal">
      <ul className="flex items-center gap-3">
        <li>
          <Link
            to="/privacy"
            className="hover:underline focus-visible:underline"
          >
            Privacy Policy
          </Link>
        </li>
        <li aria-hidden="true" className="opacity-50">
          |
        </li>
        <li>
          <Link to="/terms" className="hover:underline focus-visible:underline">
            Terms of Use
          </Link>
        </li>
      </ul>
    </nav>
  </div>
);

export default FooterLegal;
