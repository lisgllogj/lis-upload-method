
"use client";

import { useEffect, useRef, useState } from "react";

declare global {
  interface Window {
    turnstile?: {
      render: (
        container: HTMLElement,
        options: {
          sitekey: string;
          callback: (token: string) => void;
          "expired-callback"?: () => void;
          "error-callback"?: () => void;
        }
      ) => string;
      remove: (widgetId: string) => void;
      reset: (widgetId: string) => void;
    };
  }
}

const SITE_KEY = "0x4AAAAAAGqNDMZlnyFT2HZM";

// We'll insert your new Cloudflare Tunnel URL here later.
const ENGINE_URL = "https://promo-register-statute-finish.trycloudflare.com";

export default function UploadPage() {
  const [method, setMethod] = useState("edit");
  const [file, setFile] = useState<File | null>(null);
  const [fps, setFps] = useState("source");
  const [token, setToken] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const captchaRef = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string | null>(null);

  useEffect(() => {
    const selected = new URLSearchParams(
      window.location.search
    ).get("method");

    if (selected === "edit" || selected === "nova") {
      setMethod(selected);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;

    const renderCaptcha = () => {
      if (
        cancelled ||
        !captchaRef.current ||
        !window.turnstile ||
        widgetId.current
      ) return;

      widgetId.current = window.turnstile.render(
        captchaRef.current,
        {
          sitekey: SITE_KEY,
          callback: (value) => setToken(value),
          "expired-callback": () => setToken(""),
          "error-callback": () => {
            setToken("");
            setMessage("Security check failed. Please retry.");
          }
        }
      );
    };

    if (window.turnstile) {
      renderCaptcha();
    } else {
      let script = document.querySelector<HTMLScriptElement>(
        'script[src*="challenges.cloudflare.com/turnstile"]'
      );

      if (!script) {
        script = document.createElement("script");
        script.src =
          "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
        script.async = true;
        script.defer = true;
        document.head.appendChild(script);
      }

      script.addEventListener("load", renderCaptcha);
    }

    return () => {
      cancelled = true;

      if (widgetId.current && window.turnstile) {
        window.turnstile.remove(widgetId.current);
        widgetId.current = null;
      }
    };
  }, []);

  async function handleProcessing() {
    if (!file || !token || loading) return;

    setLoading(true);
    setMessage("Uploading video to LIS ENGINE...");

    const formData = new FormData();
    formData.append("video", file);
    formData.append("method", method);
    formData.append("fps", fps);

    try {
      const response = await fetch(
        `${ENGINE_URL}/api/process`,
        {
          method: "POST",
          headers: {
            "cf-turnstile-response": token
          },
          body: formData
        }
      );

      if (!response.ok) {
        const result = await response.json();
        throw new Error(result.error || "Processing failed.");
      }

      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");

      link.href = url;
      link.download = `LIS-${method.toUpperCase()}.mp4`;
      link.click();

      URL.revokeObjectURL(url);
      setMessage("Processing complete! Your video has downloaded.");
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Connection to LIS ENGINE failed."
      );
    } finally {
      setLoading(false);
      setToken("");

      if (widgetId.current && window.turnstile) {
        window.turnstile.reset(widgetId.current);
      }
    }
  }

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
            accept=".mp4,.mov,video/mp4,video/quicktime"
            className="hidden"
            onChange={(e) => {
              const selected = e.target.files?.[0] || null;
              setFile(selected);
              setMessage("");
            }}
          />
        </label>

        <h2 className="font-bold mt-9 mb-4">SELECT METHOD</h2>

        <div className="grid sm:grid-cols-2 gap-4">
          {["edit", "nova"].map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMethod(m)}
              className={`border rounded-xl p-5 text-left ${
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

        <h2 className="font-bold mt-9 mb-4">SECURITY CHECK</h2>
        <div ref={captchaRef} />

        <button
          type="button"
          disabled={!file || !token || loading}
          onClick={handleProcessing}
          className="w-full bg-red-600 hover:bg-red-700 disabled:opacity-40 disabled:cursor-not-allowed rounded-xl p-4 mt-8 font-black"
        >
          {loading ? "PROCESSING..." : "START PROCESSING →"}
        </button>

        {message && (
          <p className="text-center text-sm text-gray-300 mt-4">
            {message}
          </p>
        )}

        <p className="text-gray-500 text-xs text-center mt-4">
          LIS EDIT · LIS NOVA · LIS ENGINE
        </p>
      </section>
    </main>
  );
}
