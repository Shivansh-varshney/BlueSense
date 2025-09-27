import React, { useState, createContext, useContext } from "react";
export const AuthContext = createContext(undefined);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLogin, setIsLogin] = useState(true);

  // signup
  const signup = (e, enteredRole, enteredEmail, enteredPassword) => {
    e.preventDefault();
    // Check if user exists
    if (localStorage.getItem(email)) {
      if (email === enteredEmail) {
        alert("User already exists!");
        return;
      } else {
        setEmail(enteredEmail);
      }
    }
    // Save user credentials (⚠️ stored as plain text)
    localStorage.setItem('email', enteredEmail);
    localStorage.setItem('password', enteredPassword);
    localStorage.setItem('role', enteredRole);
    setUser({
      'email': enteredEmail,
      'password': enteredPassword,
      'role': enteredRole
    })
    alert("Signup successful!");
    setIsLogin(true);
  };

  // login
  const login = (e, enteredEmail, enteredPassword) => {
    e.preventDefault();
    const email = localStorage.getItem("email");
    if (!email) {
      alert("User not found!");
      return;
    }
    const storedPassword = localStorage.getItem("password");
    const storedRole = localStorage.getItem("role");
    if (storedPassword === enteredPassword && email === enteredEmail) {
      alert("Login successful!");
      setUser({
        'email': enteredEmail,
        'password': enteredPassword,
        'role': storedRole
      })
    } else {
      alert("Incorrect password!");
      return false
    }
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, signup }} >
      {children}
    </AuthContext.Provider>
  );
};