import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function Welcome() {
  const navigate = useNavigate();

  return (
    <motion.div className="page"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div style={{ marginTop: "480px" }}>
        <h1>Welcome to PopX</h1>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>

        <button className="button-primary" onClick={() => navigate("/register")}>
          Create Account
        </button>

        <div style={{ height: 12 }} />

        <button className="button-secondary" onClick={() => navigate("/login")}>
          Already Registered? Login
        </button>
      </div>
    </motion.div>
  );
}
