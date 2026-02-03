import { useState } from "react";
import jsPDF from "jspdf";
import html2pdf from "html2pdf.js";

import {
  BrowserRouter,
  Routes,
  Route,
  useNavigate
} from "react-router-dom";


/* ---------------- HISTORY PAGE ---------------- */

function HistoryPage({ history, clearHistory }) {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center
      bg-[radial-gradient(circle_at_top_left,#1e293b,#0f172a)]">

      <div className="bg-white/5 p-10 rounded-xl w-full max-w-5xl text-white">

        <h2 className="text-3xl font-semibold mb-6">
          Translation History
        </h2>

        {history.length === 0 ? (
          <p>No history yet</p>
        ) : (
          history.map((item, index) => (
            <div
              key={index}
              className="mb-3 p-3 bg-white/10 rounded"
            >
              <p><b>Input:</b> {item.input}</p>
              <p><b>Output:</b> {item.output}</p>
            </div>
          ))
        )}

        <div className="flex gap-4 mt-6">

          <button
            onClick={() => navigate("/")}
            className="px-6 py-2 rounded bg-sky-500/20 border border-sky-400"
          >
            Back
          </button>

          <button
            onClick={clearHistory}
            className="px-6 py-2 rounded bg-red-500/30 border border-red-400"
          >
            Clear History
          </button>

        </div>

      </div>
    </div>
  );
}

/* ---------------- MAIN APP ---------------- */

function TranslatorApp({ history, setHistory }) {

  const [text, setText] = useState("");
  const [language, setLanguage] = useState("hi");
  const [translatedText, setTranslatedText] = useState("");
  const [loading, setLoading] = useState(false);
 

  const navigate = useNavigate();

  // ---------- TRANSLATE ----------
  const translateText = async () => {
    if (!text) return alert("Enter text");

    setLoading(true);
    setTranslatedText("");

    const url =
      `https://free-google-translator.p.rapidapi.com/external-api/free-google-translator?from=en&to=${language}&query=${encodeURIComponent(text)}`;

    try {
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "x-rapidapi-key": process.env.REACT_APP_API_KEY,
          "x-rapidapi-host": "free-google-translator.p.rapidapi.com"
        }
      });

      const data = await response.json();

      setTranslatedText(data.translation);

      setHistory(prev => [
        ...prev,
        { input: text, output: data.translation }
      ]);

    } catch {
      setTranslatedText("Translation failed");
    }

    setLoading(false);
  };

  // ---------- PDF ----------
const downloadPDF = () => {
  const element = document.getElementById("pdf-text");

  const options = {
    margin: 15,
    filename: "translation.pdf",
    image: { type: "jpeg", quality: 0.98 },
    html2canvas: { scale: 2 },
    jsPDF: { unit: "mm", format: "a4", orientation: "portrait" }
  };

  html2pdf().set(options).from(element).save();
};




  const languages = [
  // Indian Languages
  { code: "hi", name: "Hindi" },
  { code: "kn", name: "Kannada" },
  { code: "ta", name: "Tamil" },
  { code: "te", name: "Telugu" },
  { code: "ml", name: "Malayalam" },
  { code: "mr", name: "Marathi" },
  { code: "gu", name: "Gujarati" },
  { code: "pa", name: "Punjabi" },
  { code: "bn", name: "Bengali" },
  { code: "ur", name: "Urdu" },
  { code: "or", name: "Odia" },
  { code: "as", name: "Assamese" },

  // Popular Global Languages
  { code: "en", name: "English" },
  { code: "fr", name: "French" },
  { code: "es", name: "Spanish" },
  { code: "de", name: "German" },
  { code: "it", name: "Italian" },
  { code: "pt", name: "Portuguese" },
  { code: "ru", name: "Russian" },
  { code: "ar", name: "Arabic" },
  { code: "ja", name: "Japanese" },
  { code: "ko", name: "Korean" },
  { code: "zh", name: "Chinese" },

  // European Languages
  { code: "nl", name: "Dutch" },
  { code: "pl", name: "Polish" },
  { code: "sv", name: "Swedish" },
  { code: "el", name: "Greek" },
  { code: "cs", name: "Czech" },
  { code: "ro", name: "Romanian" },
  { code: "hu", name: "Hungarian" },
  { code: "fi", name: "Finnish" },
  { code: "no", name: "Norwegian" },
  { code: "da", name: "Danish" },

  // Asian / Others
  { code: "tr", name: "Turkish" },
  { code: "th", name: "Thai" },
  { code: "vi", name: "Vietnamese" },
  { code: "id", name: "Indonesian" },
  { code: "ms", name: "Malay" }
];


  return (
    <div className="min-h-screen flex items-center justify-center
      bg-[radial-gradient(circle_at_top_left,#1e293b,#0f172a)]">

      <div className="bg-white/5 backdrop-blur-xl
        border border-white/10
        rounded-2xl shadow-2xl
        px-12 py-8
        w-full max-w-6xl">

        <h1 className="text-3xl font-semibold text-white mb-8 text-center">
          Text Translator 🌍
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          {/* LEFT */}
          <div>

            <textarea
              className="w-full p-3 rounded bg-white/10 text-white mb-3"
              rows="6"
              placeholder="Enter English text"
              value={text}
              onChange={e => setText(e.target.value)}
            />

            <select
  className="w-full p-3 rounded bg-white text-black mb-4"
  value={language}
  onChange={(e) => setLanguage(e.target.value)}
>
  {languages.map((lang) => (
    <option key={lang.code} value={lang.code}>
      {lang.name}
    </option>
  ))}
</select>


            <div className="flex gap-4">

              <button
                onClick={translateText}
                className="w-1/2 py-3 rounded-full
                  bg-sky-500/20 text-white border border-sky-400">
                {loading ? "Translating..." : "Translate"}
              </button>

              <button
                onClick={() => navigate("/history")}
                className="w-1/2 py-3 rounded-full
                  bg-emerald-500/20 text-white border border-emerald-400">
                History
              </button>

            </div>

          </div>

          {/* RIGHT */}
          <div>

{translatedText ? (
  <div
    className="p-4 rounded-lg bg-white/10 text-white h-full"
  >

    {/* TEXT ONLY FOR PDF */}
    <div id="pdf-text">
      <p className="mb-4 whitespace-pre-line">
        {translatedText}
      </p>
    </div>

    {/* SCREEN BUTTONS (NOT IN PDF) */}
    <div className="flex gap-4 justify-center">

      <button
        onClick={() =>
          navigator.clipboard.writeText(translatedText)
        }
        className="px-4 py-2 bg-sky-500/20 rounded
        hover:bg-sky-500/30 transition"
      >
        📋 Copy
      </button>

      <button
        onClick={downloadPDF}
        className="px-4 py-2 bg-emerald-500/20 rounded
        hover:bg-emerald-500/30 transition"
      >
        📄 PDF
      </button>

    </div>

  </div>
) : (
  <div className="text-white/50 text-center mt-10">
    Translation will appear here
  </div>
)}


          </div>

        </div>

      </div>
    </div>
  );
}

/* ---------------- ROOT ---------------- */

export default function App() {

  const [history, setHistory] = useState([]);

  return (
    <BrowserRouter>

      <Routes>

        <Route
        path="/"
        element={
           <TranslatorApp
           history={history}setHistory={setHistory}
    />
  }
/>


        <Route
          path="/history"
          element={
            <HistoryPage
              history={history}
              clearHistory={() => setHistory([])}
            />
          }
        />

      </Routes>

    </BrowserRouter>
  );
}
