import React, { useState } from "react";

function PasswordGen() {
  const [password, setPassword] = useState("");
  const [options, setOptions] = useState({
    num: false,
    lowercase: false,
    upperChar: false,
    specialChar: false,
  });
  const [range, setRange] = useState(8);

  const char_sets = {
    num: "0123456789",
    lowercase: "abcdefghijklmnopqrstuvwxyz",
    upperChar: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
    specialChar: "@#$%^&*",
  };

  function handlePassword() {
    let characters = "";

    Object.keys(options).forEach((key) => {
      if (options[key]) characters += char_sets[key];
    });

    if (characters.length === 0) {
      setPassword("Select at least one option");
      return;
    }

    let newPassword = "";
    for (let i = 0; i < range; i++) {
      const randomIndex = Math.floor(Math.random() * characters.length);
      newPassword += characters[randomIndex];
    }

    setPassword(newPassword);
  }

  function handleOptionChange(key) {
    setOptions((prev) => ({ ...prev, [key]: !prev[key] }));
  }

  return (
    <div style={{ fontFamily: "sans-serif", padding: 20 }}>
      <h2>Password Generator</h2>

      <input
        type="text"
        placeholder="Password"
        value={password}
        readOnly
        style={{ width: "80%", padding: "8px", marginBottom: "10px" }}
      />

      <div>
        <label>
          <input
            type="checkbox"
            checked={options.upperChar}
            onChange={() => handleOptionChange("upperChar")}
          />{" "}
          Capital Letters
        </label>
        <br />
        <label>
          <input
            type="checkbox"
            checked={options.num}
            onChange={() => handleOptionChange("num")}
          />{" "}
          Numbers
        </label>
        <br />
        <label>
          <input
            type="checkbox"
            checked={options.lowercase}
            onChange={() => handleOptionChange("lowercase")}
          />{" "}
          Small Letters
        </label>
        <br />
        <label>
          <input
            type="checkbox"
            checked={options.specialChar}
            onChange={() => handleOptionChange("specialChar")}
          />{" "}
          Special Characters
        </label>
      </div>

      <div style={{ margin: "10px 0" }}>
        <label>
          Length: {range}
          <input
            type="range"
            min={8}
            max={16}
            value={range}
            onChange={(e) => setRange(parseInt(e.target.value))}
            style={{ marginLeft: "10px" }}
          />
        </label>
      </div>

      <button
        onClick={handlePassword}
        style={{
          padding: "10px 20px",
          background: "#007bff",
          color: "#fff",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer",
        }}
      >
        Generate Password
      </button>
    </div>
  );
}

export default PasswordGen;
