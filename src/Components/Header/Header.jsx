
import React from "react";
import HAL_logo from "../assets/HAL_logo.svg";
import "../Styles/Header.css";

export default function Header() {
  return (
    <div className="header">

      <div className="header-logo">
        <img src={HAL_logo} alt="HAL Logo" />
      </div>

      <div className="header-title">
        <h2>HAL OpCenter</h2>
      </div>

      <div className="header-user">
        <span>Cooper</span>
      </div>

    </div>
  );
}
