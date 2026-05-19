"use client";
import {
  ShieldCheckIcon,
  TrophyIcon,
  CheckIcon,
  XMarkIcon,
  ClockIcon,
  InformationCircleIcon,
  DocumentTextIcon,
  MagnifyingGlassIcon,
  EnvelopeOpenIcon,
  ArrowRightIcon,
  ExclamationTriangleIcon,
} from "@heroicons/react/24/outline";

import {
  ShieldCheckIcon as ShieldCheckSolid,
  TrophyIcon as TrophySolid,
} from "@heroicons/react/24/solid";

import { useState } from "react";
import PageLayout from "../components/PageLayout";


const incomeBands = [
  "Under R5 000", "R5 000 - R10 000",
  "R10 000 - R20 000", "R20 000 - R35 000", "R35 000+",
];

const budgetRanges = [
  "Under R1 000", "R1 000 - R2 000",
  "R2 000 - R3 500", "R3 500 - R5 000", "R5 000+",
];

const commonConditions = [
  "Asthma", "Diabetes", "Hypertension", "HIV/AIDS",
  "Heart condition", "Cancer", "Depression/Anxiety",
  "Epilepsy", "Arthritis", "Thyroid condition",
];

const hospitalNetworks = [
  "No preference", "Netcare",
  "Life Healthcare", "Mediclinic", "Government hospital",
];

const schemeColors: Record<string, string> = {
  discovery: "#2d3297",
  bonitas: "#007549",
  momentum: "#e03c31",
};

const schemeNames: Record<string, string> = {
  discovery: "Discovery Health",
  bonitas: "Bonitas",
  momentum: "Momentum Health",
};

interface Recommendation {
  scheme: string;
  plan: string;
  is_top_pick: boolean;
  monthly_cost: string;
  why_it_suits: string;
  key_benefits: string[];
  limitations: string[];
  pmb_note: string;
}

interface CompareResult {
  top_pick: { scheme: string; plan: string; reason: string };
  recommendations: Recommendation[];
  pmb_alert: { has_pmb: boolean; conditions: string[]; message: string };
  waiting_period_note: string;
  disclaimer: string;
}

export default function ComparePage() {
  const [age, setAge] = useState("");
  const [incomeBand, setIncomeBand] = useState("");
  const [familySize, setFamilySize] = useState("1");
  const [selectedConditions, setSelectedConditions] = useState<string[]>([]);
  const [customCondition, setCustomCondition] = useState("");
  const [budget, setBudget] = useState("");
  const [hospitalPreference, setHospitalPreference] = useState("");
  const [result, setResult] = useState<CompareResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const toggleCondition = (condition: string) => {
    setSelectedConditions((prev) =>
      prev.includes(condition)
        ? prev.filter((c) => c !== condition)
        : [...prev, condition]
    );
  };

  const handleSubmit = async () => {
    if (!age || !incomeBand || !budget) {
      setError("Please fill in your age, income and budget.");
      return;
    }
    setError("");
    setLoading(true);
    setResult(null);
    try {
      const allConditions = customCondition
        ? [...selectedConditions, customCondition]
        : selectedConditions;

      const res = await fetch("/api/compare", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          age: parseInt(age),
          income_band: incomeBand,
          family_size: parseInt(familySize),
          chronic_conditions: allConditions,
          budget,
          hospital_preference: hospitalPreference || null,
        }),
      });

      const data = await res.json();
      if (data.success) setResult(data.data);
      else setError(data.error || "Something went wrong.");
    } catch {
      setError("Could not connect to server.");
    } finally {
      setLoading(false);
    }
  };

  const left = (
    <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-6 space-y-6">

      <div>
        <label className="block text-sm font-medium text-sa-black mb-1">Your Age</label>
        <input
          type="number"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          placeholder="e.g. 28"
          min="18" max="100"
          className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sa-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-sa-gold"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-sa-black mb-1">Monthly Income</label>
        <select
          value={incomeBand}
          onChange={(e) => setIncomeBand(e.target.value)}
          className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sa-black focus:outline-none focus:ring-2 focus:ring-sa-gold"
        >
          <option value="">Select income band</option>
          {incomeBands.map((b) => <option key={b} value={b}>{b}</option>)}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-sa-black mb-2">People on this plan</label>
        <div className="flex gap-2">
          {["1", "2", "3", "4", "5+"].map((s) => (
            <button
              key={s}
              onClick={() => setFamilySize(s)}
              className="flex-1 py-3 rounded-xl border text-sm font-medium transition-colors"
              style={{
                backgroundColor: familySize === s ? "#ffb81c" : "white",
                borderColor: familySize === s ? "#ffb81c" : "#e5e7eb",
                color: familySize === s ? "#150f02" : "#6b7280",
              }}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-sa-black mb-2">
          Chronic Conditions
          <span className="text-gray-400 font-normal ml-1">(optional)</span>
        </label>
        <div className="flex flex-wrap gap-2">
          {commonConditions.map((c) => (
            <button
              key={c}
              onClick={() => toggleCondition(c)}
              className="px-3 py-2 rounded-xl text-sm border transition-colors"
              style={{
                backgroundColor: selectedConditions.includes(c) ? "#2d3297" : "white",
                borderColor: selectedConditions.includes(c) ? "#2d3297" : "#e5e7eb",
                color: selectedConditions.includes(c) ? "white" : "#6b7280",
              }}
            >
              {c}
            </button>
          ))}
        </div>
        <input
          type="text"
          value={customCondition}
          onChange={(e) => setCustomCondition(e.target.value)}
          placeholder="Other condition..."
          className="w-full mt-3 border border-gray-200 rounded-xl px-4 py-3 text-sa-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-sa-gold text-sm"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-sa-black mb-1">Monthly Budget</label>
        <select
          value={budget}
          onChange={(e) => setBudget(e.target.value)}
          className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sa-black focus:outline-none focus:ring-2 focus:ring-sa-gold"
        >
          <option value="">Select budget range</option>
          {budgetRanges.map((b) => <option key={b} value={b}>{b}</option>)}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-sa-black mb-1">
          Hospital Preference
          <span className="text-gray-400 font-normal ml-1">(optional)</span>
        </label>
        <select
          value={hospitalPreference}
          onChange={(e) => setHospitalPreference(e.target.value)}
          className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sa-black focus:outline-none focus:ring-2 focus:ring-sa-gold"
        >
          {hospitalNetworks.map((n) => <option key={n} value={n}>{n}</option>)}
        </select>
      </div>

      {error && <p className="text-sa-red text-sm">{error}</p>}

      <button
        onClick={handleSubmit}
        disabled={loading}
        className="w-full font-medium py-3 rounded-xl transition-colors disabled:opacity-50"
        style={{
          backgroundColor: loading ? "#a6b6c7" : "#ffb81c",
          color: "#150f02"
        }}
      >
        {loading ? "Finding your best plan..." : "Find My Plan"}
      </button>
    </div>
  );

const right = result ? (
  <div className="space-y-6">

    {/* PMB Alert */}
    {result.pmb_alert?.has_pmb && (
      <div
        className="rounded-2xl p-5 border flex gap-4"
        style={{ backgroundColor: "#fff8e6", borderColor: "#ffb81c" }}
      >
        <ShieldCheckSolid
          className="w-6 h-6 shrink-0 mt-0.5"
          style={{ color: "#ffb81c" }}
        />
        <div>
          <div className="flex items-center gap-2 mb-1 flex-wrap">
            <span className="text-sm font-bold" style={{ color: "#150f02" }}>
              PMB Protection Applies
            </span>
            {result.pmb_alert.conditions.map((c) => (
              <span
                key={c}
                className="text-xs px-2 py-0.5 rounded-full font-medium"
                style={{ backgroundColor: "#ffb81c", color: "#150f02" }}
              >
                {c}
              </span>
            ))}
          </div>
          <p className="text-sm text-gray-700">{result.pmb_alert.message}</p>
        </div>
      </div>
    )}

    {/* Plan cards — 3 columns */}
    <div className="grid grid-cols-3 gap-4">
      {result.recommendations.map((rec) => (
        <div
          key={`${rec.scheme}-${rec.plan}`}
          className="bg-white rounded-2xl border shadow-sm overflow-hidden flex flex-col"
          style={{
            borderColor: rec.is_top_pick
              ? schemeColors[rec.scheme]
              : "#f3f4f6",
          }}
        >
          {/* Card header */}
          <div
            className="px-5 py-4"
            style={{
              backgroundColor: rec.is_top_pick
                ? schemeColors[rec.scheme]
                : "#f9fafb",
            }}
          >
            {rec.is_top_pick && (
              <div className="flex items-center gap-1.5 mb-2">
                <TrophySolid
                  className="w-3.5 h-3.5"
                  style={{ color: "#ffb81c" }}
                />
                <span
                  className="text-xs font-bold"
                  style={{ color: "#ffb81c" }}
                >
                  TOP PICK
                </span>
              </div>
            )}
            <p
              className="text-xs font-semibold uppercase tracking-widest mb-0.5"
              style={{
                color: rec.is_top_pick
                  ? "rgba(255,255,255,0.6)"
                  : "#9ca3af",
              }}
            >
              {schemeNames[rec.scheme]}
            </p>
            <h3
              className="text-base font-bold"
              style={{ color: rec.is_top_pick ? "white" : "#150f02" }}
            >
              {rec.plan}
            </h3>
            <p
              className="text-xs mt-1"
              style={{
                color: rec.is_top_pick
                  ? "rgba(255,255,255,0.7)"
                  : "#6b7280",
              }}
            >
              {rec.monthly_cost}
            </p>
          </div>

          {/* Card body */}
          <div className="px-5 py-4 space-y-4 flex-1">

            {/* Why it suits */}
            <p className="text-xs text-gray-600 leading-relaxed">
              {rec.why_it_suits}
            </p>

            {/* Benefits */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-2">
                Key Benefits
              </p>
              <ul className="space-y-1.5">
                {rec.key_benefits.map((b, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckIcon
                      className="w-3.5 h-3.5 shrink-0 mt-0.5"
                      style={{ color: "#007549" }}
                    />
                    <span className="text-xs text-gray-700">{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Limitations */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-2">
                Limitations
              </p>
              <ul className="space-y-1.5">
                {rec.limitations.map((l, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <XMarkIcon
                      className="w-3.5 h-3.5 shrink-0 mt-0.5"
                      style={{ color: "#e03c31" }}
                    />
                    <span className="text-xs text-gray-500">{l}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* PMB note */}
            <div
              className="rounded-xl px-3 py-2.5 flex gap-2"
              style={{ backgroundColor: "#f0fdf4" }}
            >
              <ShieldCheckIcon
                className="w-3.5 h-3.5 shrink-0 mt-0.5"
                style={{ color: "#007549" }}
              />
              <p className="text-xs text-gray-600">{rec.pmb_note}</p>
            </div>
          </div>
        </div>
      ))}
    </div>

    {/* Waiting period */}
    <div className="rounded-2xl p-5 border border-gray-100 bg-gray-50 flex gap-3">
      <ClockIcon className="w-5 h-5 shrink-0 text-gray-400 mt-0.5" />
      <div>
        <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-1">
          Waiting Periods
        </p>
        <p className="text-sm text-gray-600">{result.waiting_period_note}</p>
      </div>
    </div>

    {/* Disclaimer */}
    <p className="text-xs text-gray-400 text-center px-4">
      {result.disclaimer}
    </p>

  </div>
) : null;

 return (
  <PageLayout
    title="Find Your Plan"
    subtitle="Tell us about yourself and we'll find the best plan for your needs and budget."
    accent="#ffb81c"
    left={left}
    right={right}
    hasAnswer={!!result}
    layout="bottom"  
  />
);
}