import React from "react";

const Navbar = () => {
  return (
    <div style={styles.navbar}>
      {/* Left */}
      <div style={styles.left}>
        <button style={styles.btn}>File</button>
        <button style={styles.btn}>Edit</button>
        <button style={styles.btn}>View</button>
      </div>

      {/* Center */}
      <div style={styles.center}>
        <h1 style={styles.logo}>Painter</h1>
      </div>

      {/* Right */}
      <div style={styles.right}>
        <button style={styles.btn}>Help</button>
        <button style={styles.btn}>Profile</button>
      </div>
    </div>
  );
};

const styles = {
 navbar: {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100%",
  height: "60px",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  background: "#1e1e2f",
  color: "#fff",
  padding: "0 20px",
  boxShadow: "0 2px 8px rgba(0,0,0,0.3)",
  zIndex: 1000,
},
  left: {
    display: "flex",
    gap: "10px",
  },

  center: {
    position: "absolute",
    left: "50%",
    transform: "translateX(-50%)",
  },

  right: {
    display: "flex",
    gap: "10px",
  },

  logo: {
    margin: 0,
    fontSize: "40px",
    fontWeight: "bold",
  },

  btn: {
    padding: "6px ",
    borderRadius: "1px",
    background: "#201c1cfb",
    color: "white",
    cursor: "pointer",
  },
};

export default Navbar;