import { useState, useEffect, useCallback, useRef } from "react";

function App() {
  const [length, setLength] = useState(16);
  const [numberAllowed, setNumberAllowed] = useState(true);
  const [charAllowed, setCharAllowed] = useState(false);
  const [password, setPassword] = useState("");

  const passwordRef = useRef(null);

  const generatePassword = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

    if (numberAllowed) str += "0123456789";
    if (charAllowed) str += "!@#$%^&*()_+";

    for (let i = 1; i <= length; i++) {
      const char = Math.floor(Math.random() * str.length);
      pass += str.charAt(char);
    }

    setPassword(pass);
  }, [length, numberAllowed, charAllowed]);

  useEffect(() => {
    generatePassword();
  }, [length, numberAllowed, charAllowed, generatePassword]);

  const copyPasswordToClipboard = () => {
    passwordRef.current.select();
    window.navigator.clipboard.writeText(password);
  };

  return (
    <div
      style={{
        backgroundColor: "#000",
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          background: "#1f2937",
          padding: "20px",
          borderRadius: "10px",
          width: "400px",
        }}
      >
        <h2 style={{ color: "white", textAlign: "center" }}>
          Password Generator
        </h2>

        <div style={{ display: "flex", marginBottom: "15px" }}>
          <input
            type="text"
            value={password}
            ref={passwordRef}
            readOnly
            style={{
              flex: 1,
              padding: "8px",
              borderRadius: "5px 0 0 5px",
              border: "none",
            }}
          />
          <button
            onClick={copyPasswordToClipboard}
            style={{
              background: "#2563eb",
              color: "white",
              border: "none",
              padding: "8px 12px",
              borderRadius: "0 5px 5px 0",
              cursor: "pointer",
            }}
          >
            Copy
          </button>
        </div>

        <div style={{ color: "white" }}>
          <input
            type="range"
            min={6}
            max={32}
            value={length}
            onChange={(e) => setLength(e.target.value)}
          />
          <span> Length ({length})</span>
        </div>

        <div style={{ color: "white", marginTop: "10px" }}>
          <input
            type="checkbox"
            checked={numberAllowed}
            onChange={() => setNumberAllowed((prev) => !prev)}
          />
          <label> Numbers</label>
        </div>

        <div style={{ color: "white" }}>
          <input
            type="checkbox"
            checked={charAllowed}
            onChange={() => setCharAllowed((prev) => !prev)}
          />
          <label> Characters</label>
        </div>
      </div>
    </div>
  );
}

export default App;
