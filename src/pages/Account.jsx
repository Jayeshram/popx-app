import { motion } from "framer-motion";

export default function Account() {
  return (
    <motion.div className="page"
      initial={{ y: 30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
    >
      <h2>Account Settings</h2>

      <div style={{ display: "flex", gap: 16, marginTop: 20 }}>
        <img src="https://i.pravatar.cc/100" width="56" height="56" />
        <div>
          <strong>Marry Doe</strong>
          <p>Marry@gmail.com</p>
        </div>
      </div>

      <p style={{ marginTop: 16 }}>
        Lorem Ipsum Dolor Sit Amet, Consectetur Sadipscing Elitr.
      </p>
    </motion.div>
  );
}
