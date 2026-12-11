
"use client";

import { useEffect, useState } from "react";

export default function UploadPage() {
  const [method, setMethod] = useState("edit");
  const [file, setFile] = useState<File | null>(null);
  const [quality, setQuality] = useState("18");
  const [fps, setFps] = useState("source");

  // Select LIS EDIT or LIS NOVA from the homepage link.
  useEffect(() => {
    const selected = new URLSearchParams(window.location.search).get("method");

    if (selected === "edit" || selected === "nova") {
      setMethod(selected);
    }
  }, []);

  const handleProcessing = () => {
    if (!file) return;

    alert(
      `File: ${file.name}\nMethod: LIS ${method.toUpperCase()}\nQuality: ${quality}\nFPS: ${fps}\n\nServer processing is not connected yet.`
    );
  };

  return (
    <main className="min-h-screen bg-[#0d0b0d] text-white p-6">
      <a href="/" className="font-black text-xl">
        LIS <span className="text-red-500">UPLOAD</span>
      </a>

      <section className="max-w-3xl mx-auto py-12">
        <h1 className="text-4xl font-black">
          UPLOAD YOUR <span className="text-red-500">VIDEO.</span>
        </h1>

        <p className="text-gray-400 mt-3">
          Choose your video and configure your processing method.
        </p>

        <label className="block border border-dashed border-red-600 rounded-xl p-10 text-center mt-8 cursor-pointer hover:bg-red-950/20">
          <span className="text-3xl text-red-500">＋</span>

          <p className="font-bold mt-3">
            {file ? file.name : "Choose your video"}
          </p>

          <p className="text-gray-500 text-sm mt-2">
            MP4 or MOV · Maximum 500 MB
          </p>

          <input
            type="file"
            accept="video/mp4,video/quicktime"
            className="hidden"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
          />
        </label>

        <h2 className="font-bold mt-9 mb-4">SELECT METHOD</h2>

        <div className="grid sm:grid-cols-2 gap-4">
          {["edit", "nova"].map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMethod(m)}
              className={`border rounded-xl p-5 text-left transition ${
                method === m
                  ? "border-red-500 bg-red-950/30"
                  : "border-gray-800 bg-[#191619]"
              }`}
            >
              <b className="text-xl">LIS {m.toUpperCase()}</b>

              <p className="text-gray-400 text-sm mt-3">
                Independent quality encoding method.
              </p>

              {method === m && (
                <p className="text-red-500 text-xs font-bold mt-3">
                  SELECTED
                </p>
              )}
            </button>
          ))}
        </div>

        <h2 className="font-bold mt-9 mb-4">SETTINGS</h2>

        <label className="block text-gray-400 text-sm">
          Quality

          <select
            value={quality}
            onChange={(e) => setQuality(e.target.value)}
            className="w-full bg-[#191619] border border-gray-700 rounded-lg p-3 mt-2 text-white"
          >
            <option value="16">Very high</option>
            <option value="18">High</option>
            <option value="20">Balanced</option>
            <option value="23">Smaller file</option>
          </select>
        </label>

        <label className="block text-gray-400 text-sm mt-5">
          FPS

          <select
            value={fps}
            onChange={(e) => setFps(e.target.value)}
            className="w-full bg-[#191619] border border-gray-700 rounded-lg p-3 mt-2 text-white"
          >
            <option value="source">Preserve source</option>
            <option value="30">30 FPS</option>
            <option value="60">60 FPS</option>
          </select>
        </label>

        <button
          type="button"
          disabled={!file}
          onClick={handleProcessing}
          className="w-full bg-red-600 hover:bg-red-700 disabled:opacity-40 disabled:cursor-not-allowed rounded-xl p-4 mt-8 font-black"
        >
          START PROCESSING →
        </button>

        <p className="text-gray-500 text-xs text-center mt-4">
          LIS EDIT · LIS NOVA · LIS ENGINE
        </p>
      </section>
    </main>
  );
}
