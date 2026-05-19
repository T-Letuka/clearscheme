"use client";

import { useState } from "react";
import PageLayout from "../components/PageLayout";
import ReactMarkdown from "react-markdown";

const schemeNames: Record<string, string> = {
  discovery: "Discovery Health",
  bonitas: "Bonitas",
  momentum: "Momentum Health",
};

const plansByScheme: Record<string, string[]> = {
  discovery: ["KeyCare Core", "Coastal Core", "Executive"],
  bonitas: ["BonStart", "BonEssential", "BonComplete"],
  momentum: ["Ingwe", "Evolve", "Summit"],
};

export default function ClaimsPage() {
  const [scheme, setScheme] = useState("");
  const [plan, setPlan] = useState("");
  const [rejectionContent, setRejectionContent] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async () => {
    if (!rejectionContent) {
      setError("Please paste your rejection letter.");
      return;
    }
    setError("");
    setLoading(true);
    setAnswer("");
    try {
      const res = await fetch("/api/claims", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          rejection_content: rejectionContent,
          scheme: scheme || null,
          plan: plan || null,
        }),
      });
      const data = await res.json();
      if (data.success) setAnswer(data.answer);
      else setError(data.error || "Something went wrong.");
    } catch {
      setError("Could not connect to server.");
    } finally {
      setLoading(false);
    }
  };

  const appealIndex = answer.indexOf("## APPEAL LETTER");
  const explanation = appealIndex > -1 ? answer.slice(0, appealIndex).trim() : answer;
  const appealLetter = appealIndex > -1 ? answer.slice(appealIndex).trim() : null;

  const left = (
    <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-6 space-y-5">

      {/* Scheme — optional */}
      <div>
        <label className="block text-sm font-medium text-sa-black mb-1">
          Your Scheme <span className="text-gray-400 font-normal">(optional)</span>
        </label>
        <select
          value={scheme}
          onChange={(e) => { setScheme(e.target.value); setPlan(""); }}
          className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sa-black focus:outline-none focus:ring-2 focus:ring-sa-green"
        >
          <option value="">Select a scheme</option>
          {Object.entries(schemeNames).map(([key, name]) => (
            <option key={key} value={key}>{name}</option>
          ))}
        </select>
      </div>

      {/* Plan — optional */}
      {scheme && (
        <div>
          <label className="block text-sm font-medium text-sa-black mb-1">
            Your Plan <span className="text-gray-400 font-normal">(optional)</span>
          </label>
          <select
            value={plan}
            onChange={(e) => setPlan(e.target.value)}
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sa-black focus:outline-none focus:ring-2 focus:ring-sa-green"
          >
            <option value="">Select a plan</option>
            {plansByScheme[scheme].map((p) => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
        </div>
      )}

      {/* Rejection letter */}
      <div>
        <label className="block text-sm font-medium text-sa-black mb-1">
          Paste Your Rejection Letter
        </label>
        <textarea
          value={rejectionContent}
          onChange={(e) => setRejectionContent(e.target.value)}
          placeholder="Paste the full content of your rejection letter or email here..."
          rows={10}
          className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sa-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-sa-green resize-none text-sm"
        />
      </div>

      {error && <p className="text-sa-red text-sm">{error}</p>}

      <button
        onClick={handleSubmit}
        disabled={loading}
        className="w-full text-white font-medium py-3 rounded-xl transition-colors disabled:opacity-50"
        style={{ backgroundColor: loading ? "#a6b6c7" : "#007549" }}
      >
        {loading ? "Analysing your rejection..." : "Translate My Rejection"}
      </button>
    </div>
  );

  const right = (
    <div className="space-y-4">
      {/* Explanation */}
      <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-6">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-2.5 h-2.5 rounded-full bg-sa-green" />
          <span className="text-xs font-semibold uppercase tracking-widest text-sa-green">
            What This Means
          </span>
        </div>
       
           <div className="prose prose-sm max-w-none text-gray-700">
            <ReactMarkdown>{explanation}</ReactMarkdown>
        </div>
      </div>

      {/* Appeal letter */}
      {appealLetter && (
        <div className="bg-green-50 border border-green-100 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-sa-gold" />
              <span className="text-xs font-semibold uppercase tracking-widest text-sa-black">
                Your Appeal Letter
              </span>
            </div>
            <button
              onClick={() => navigator.clipboard.writeText(appealLetter)}
              className="text-xs font-medium border border-gray-200 rounded-lg px-3 py-1 hover:border-sa-green transition-colors text-gray-600"
            >
              Copy Letter
            </button>
          </div>
          <div className="text-gray-700 leading-relaxed whitespace-pre-wrap text-sm">
            {appealLetter}
          </div>
        </div>
      )}

      <p className="text-xs text-gray-400 text-center">
        ClearScheme provides guidance only. Consult a healthcare rights 
        advisor for complex disputes.
      </p>
    </div>
  );

  return (
    <PageLayout
      title="Understand Your Rejection"
      subtitle="Paste your rejection letter we'll decode it and fight your corner."
      accent="#007549"
      left={left}
      right={right}
      hasAnswer={!!answer}
    />
  );
}