import React from "react";
import YearIcon from "../../src/assets/2025-icon.png";

export default function Footer() {
  return (
    <div className='footer' style={{ marginRight: "100px" }}>
      <img
        src={YearIcon}
        alt='2025'
        className='year-icon'
        style={{ marginRight: "60px", marginBottom: "-7px" }}
      />
      <p className='footer-text' style={{ marginRight: "60px" }}>
        All Rights Reserved. Reproduction without permission is prohibited
        <br />
        Made with Illustrator | Photoshop | Figma
      </p>
    </div>
  );
}
