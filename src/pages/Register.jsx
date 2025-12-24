import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();

  return (
    <motion.div className="page" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <h2>Create your PopX account</h2>

      <input className="input" placeholder="Full Name" />
      <input className="input" placeholder="Phone number" />
      <input className="input" placeholder="Email address" />
      <input className="input" placeholder="Password" />
      <input className="input" placeholder="Company name" />

      <p>Are you an Agency?</p>
      <label><input type="radio" name="agency" /> Yes</label>
      <label style={{ marginLeft: 20 }}><input type="radio" name="agency" /> No</label>

      <div style={{ marginTop: 20 }}>
        <button className="button-primary" onClick={() => navigate("/account")}>
          Create Account
        </button>
      </div>
    </motion.div>
  );
}
