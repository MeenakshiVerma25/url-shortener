import { useState } from "react";
import axios from "axios";

export default function App() {
  const [inputs, setInputs] = useState([""]);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const addInput = () => {
    if (inputs.length < 5) {
      setInputs([...inputs, ""]);
    }
  };

  const removeInput = (index) => {
    if (inputs.length === 1) return;
    const copy = inputs.filter((_, i) => i !== index);
    setInputs(copy);
  };

  const updateInput = (value, index) => {
    const copy = [...inputs];
    copy[index] = value;
    setInputs(copy);
  };

  const shortenUrls = async () => {
    const urls = inputs.filter(u => u.trim());
    if (!urls.length) return alert("Enter at least one URL");

    try {
      setLoading(true);
      const res = await axios.post("http://localhost:5000/shorten", { urls });
      setResults(res.data);
    } catch {
      alert("Backend not running");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center px-4">
      <div className="bg-white/90 p-8 rounded-2xl shadow-2xl w-full max-w-lg">

        <h1 className="text-3xl font-bold text-center mb-6">🔗 URL Shortener</h1>

        {inputs.map((val, i) => (
          <div key={i} className="flex gap-2 mb-3">
            <input
              value={val}
              onChange={e => updateInput(e.target.value, i)}
              placeholder={`Enter URL ${i + 1}`}
              className="flex-1 p-3 border rounded-lg"
            />

            {inputs.length > 1 && (
              <button
                onClick={() => removeInput(i)}
                className="bg-red-500 text-white px-3 rounded-lg hover:bg-red-600"
              >
                ✕
              </button>
            )}
          </div>
        ))}

        {inputs.length < 5 && (
          <button
            onClick={addInput}
            className="text-sm text-purple-600 mb-4"
          >
            + Add another URL
          </button>
        )}

        <button
          onClick={shortenUrls}
          disabled={loading}
          className="bg-purple-600 text-white w-full py-3 rounded-xl hover:opacity-90"
        >
          {loading ? "Processing..." : "Shorten URLs"}
        </button>

        {results.length > 0 && (
          <div className="mt-5">
            <h2 className="font-semibold mb-2">Shortened URLs</h2>
            {results.map((r, i) => (
              <a
                key={i}
                href={r.shortUrl}
                target="_blank"
                rel="noreferrer"
                className="block text-blue-600 mb-1"
              >
                {r.shortUrl}
              </a>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}
