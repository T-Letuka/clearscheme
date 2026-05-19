"use client";

import { useState } from "react";
import PageLayout from "../components/PageLayout";
import ReactMarkdown from "react-markdown";

const plansByScheme: Record<string, string[]> = {
  discovery: ["KeyCare Core", "Coastal Core", "Executive"],
  bonitas: ["BonStart", "BonEssential", "BonComplete"],
  momentum: ["Ingwe", "Evolve", "Summit"],
};

const schemeNames: Record<string, string> = {
  discovery: "Discovery Health",
  bonitas: "Bonitas",
  momentum: "Momentum Health",
};

export default function MemberPage() {
  const [scheme, setScheme] = useState("");
  const [plan, setPlan] = useState("");
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async () => {
    if (!scheme || !plan || !question) {
      setError("Please select a scheme, plan and enter your question.");
      return;
    }
    setError("");
    setLoading(true);
    setAnswer("");
    try {
      const res = await fetch("/api/explain", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ scheme, plan, question }),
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

  const left = (
    <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-6 space-y-5">

      {/* Scheme */}
      <div>
        <label className="block text-sm font-medium text-sa-black mb-1">Your Scheme</label>
        <select
          value={scheme}
          onChange={(e) => { setScheme(e.target.value); setPlan(""); setAnswer(""); }}
          className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sa-black focus:outline-none focus:ring-2 focus:ring-sa-blue"
        >
          <option value="">Select a scheme</option>
          {Object.entries(schemeNames).map(([key, name]) => (
            <option key={key} value={key}>{name}</option>
          ))}
        </select>
      </div>

      {/* Plan */}
      {scheme && (
        <div>
          <label className="block text-sm font-medium text-sa-black mb-1">Your Plan</label>
          <select
            value={plan}
            onChange={(e) => { setPlan(e.target.value); setAnswer(""); }}
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sa-black focus:outline-none focus:ring-2 focus:ring-sa-blue"
          >
            <option value="">Select a plan</option>
            {plansByScheme[scheme].map((p) => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
        </div>
      )}

      {/* Question */}
      {plan && (
        <div>
          <label className="block text-sm font-medium text-sa-black mb-1">Your Question</label>
          <textarea
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="e.g. Am I covered for an MRI? What is my GP limit?"
            rows={4}
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sa-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-sa-blue resize-none"
          />
        </div>
      )}

      {error && <p className="text-sa-red text-sm">{error}</p>}

      {plan && (
        <button
          onClick={handleSubmit}
          disabled={loading}
          className="w-full text-white font-medium py-3 rounded-xl transition-colors disabled:opacity-50"
          style={{ backgroundColor: loading ? "#a6b6c7" : "#2d3297" }}
        >
          {loading ? "Checking your benefits..." : "Ask ClearScheme"}
        </button>
      )}
    </div>
  );

  const right = (
    <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-6 h-full">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-2.5 h-2.5 rounded-full bg-sa-blue" />
        <span className="text-xs font-semibold uppercase tracking-widest text-sa-blue">
          Your Answer
        </span>
        {scheme && plan && (
          <span className="text-md text-gray-400 ml-auto">
            {schemeNames[scheme]} — {plan}
          </span>
        )}
      </div>
     <div className="prose prose-sm max-w-none text-gray-700">
  <ReactMarkdown>{answer}</ReactMarkdown>
</div>
      <p className="text-xs text-gray-400 mt-6 pt-4 border-t border-gray-100">
        ClearScheme provides guidance only. Always verify with your scheme directly.
      </p>
    </div>
  );

  return (
    <PageLayout
      title="Understand Your Benefits"
      subtitle="Ask anything about your plain in plain English."
      accent="#2d3297"
      left={left}
      right={right}
      hasAnswer={!!answer}
    />
  );
}