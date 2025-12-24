import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  return (
    <motion.div className="page"
      initial={{ x: 50, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
    >
      <h2>Signin to your PopX account</h2>
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>

      <input className="input" placeholder="Email Address" />
      <input className="input" type="password" placeholder="Password" />

      <button className="button-primary" onClick={() => navigate("/account")}>
        Login
      </button>
    </motion.div>
  );
}
