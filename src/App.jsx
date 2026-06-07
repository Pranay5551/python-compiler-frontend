import { useState } from "react";
import Editor from "@monaco-editor/react";
import axios from "axios";

const STARTER_CODE = `# Write your Python code here
print("Hello, World!")`;

export default function App() {
  const [code, setCode] = useState(STARTER_CODE);
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const runCode = async () => {
    setLoading(true);
    setOutput("");
    setError("");

    try {
      const response = await axios.post("https://python-compiler-backend-production.up.railway.app/run", { code });
      if (response.data.error) {
        setError(response.data.error);
      } else {
        setOutput(response.data.output);
      }
    } catch (err) {
      setError("Could not connect to the backend. Make sure it's running.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white flex flex-col">
      
      {/* Header */}
      <header className="bg-gray-900 border-b border-gray-700 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-2xl">🐍</span>
          <h1 className="text-xl font-bold text-white">Python Compiler</h1>
        </div>
        <button
          onClick={runCode}
          disabled={loading}
          className="bg-green-500 hover:bg-green-400 disabled:bg-green-800 disabled:cursor-not-allowed text-white font-semibold px-6 py-2 rounded-lg transition-colors duration-200 flex items-center gap-2"
        >
          {loading ? (
            <>
              <span className="animate-spin">⟳</span> Running...
            </>
          ) : (
            <>▶ Run</>
          )}
        </button>
      </header>

      {/* Main Layout */}
      <div className="flex flex-1 overflow-hidden">

        {/* Editor Panel */}
        <div className="flex-1 flex flex-col border-r border-gray-700">
          <div className="bg-gray-800 px-4 py-2 text-sm text-gray-400 font-medium">
            main.py
          </div>
          <div className="flex-1">
            <Editor
              height="100%"
              defaultLanguage="python"
              value={code}
              onChange={(val) => setCode(val)}
              theme="vs-dark"
              options={{
                fontSize: 15,
                minimap: { enabled: false },
                scrollBeyondLastLine: false,
                padding: { top: 16 },
              }}
            />
          </div>
        </div>

        {/* Output Panel */}
        <div className="w-2/5 flex flex-col bg-gray-950">
          <div className="bg-gray-800 px-4 py-2 text-sm text-gray-400 font-medium">
            Output
          </div>
          <div className="flex-1 p-4 overflow-auto font-mono text-sm">
            {!output && !error && !loading && (
              <p className="text-gray-600">Run your code to see output here...</p>
            )}
            {output && (
              <pre className="text-green-400 whitespace-pre-wrap">{output}</pre>
            )}
            {error && (
              <pre className="text-red-400 whitespace-pre-wrap">{error}</pre>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}