import React from "react";
import UserForm from "./components/UserForm";
import "./App.css";

export default function App() {
  return (
    <div style={{ display: "flex", justifyContent: "center", marginTop: "50px" }}>
      <UserForm />
    </div>
  );
}
