import { useState } from "react"

function App() {
  const [jsonText, setJsonText] = useState('{\n  "name": "Ravindra"\n}')

  const formatJSON = () => {
    try {
      const parsed = JSON.parse(jsonText)
      setJsonText(JSON.stringify(parsed, null, 2))
    } catch (err) {
      alert("Invalid JSON")
    }
  }

  const headerStyle = {
    backgroundColor: "#282c34",
    color: "white",
    padding: "15px",
    textAlign: "center",
    fontSize: "24px",
  }

    const footerStyle = {
    backgroundColor: "#f1f1f1",
    color: "#333",
    padding: "10px",
    textAlign: "center",
    position: "fixed",
    bottom: 0,
    width: "100%",
  }

  const mainStyle ={
    padding: "20px",
    minHeight: " calx(100vh - 100px)",
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>JSON Editor</h1>
      <textarea
        value={jsonText}
        onChange={(e) => setJsonText(e.target.value)}
        rows="20"
        cols="80"
      />
      <br />
      <button onClick={formatJSON}>Format JSON</button>
    </div>
  )
}

export default App
