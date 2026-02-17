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
