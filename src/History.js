import React from "react";

function History({ history, clearHistory }) {
  return (
    <div className="min-h-screen flex items-center justify-center
      bg-[radial-gradient(circle_at_top_left,#1e293b,#0f172a)]">

      <div className="bg-white/5 p-10 rounded-xl w-full max-w-4xl text-white">

        <h2 className="text-2xl font-bold mb-4">Translation History</h2>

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

        <button
          onClick={clearHistory}
          className="mt-4 px-6 py-2 bg-red-500/30
            border border-red-400 rounded"
        >
          Clear History
        </button>

      </div>
    </div>
  );
}

export default History;
