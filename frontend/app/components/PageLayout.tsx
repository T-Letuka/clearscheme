"use client";

interface PageLayoutProps {
  title: string;
  subtitle: string;
  accent: string;
  left: React.ReactNode;
  right: React.ReactNode;
  hasAnswer: boolean;
  layout?: "side" | "bottom";
}

export default function PageLayout({
  title,
  subtitle,
  accent,
  left,
  right,
  hasAnswer,
  layout = "side",
}: PageLayoutProps) {
  return (
    <main className="min-h-screen bg-white">
      {/* SA flag strip */}
      <div className="h-8 w-full" style={{ background: `linear-gradient(to right, #2d3297, #007549, #ffb81c, #e03c31)` }} />

      {/* Nav */}
      <nav className="flex items-center justify-between px-8 py-4 border-b border-gray-100">
        <a href="/" className="font-bold text-xl" style={{ color: "#2d3297" }}>ClearScheme</a>
        <div className="flex gap-2">
          <a href="/member" className="text-sm text-gray-500 hover:text-sa-blue px-3 py-2 rounded-lg transition-colors">Benefits</a>
          <a href="/claims" className="text-sm text-gray-500 hover:text-sa-blue px-3 py-2 rounded-lg transition-colors">Claims</a>
          <a href="/compare" className="text-sm text-gray-500 hover:text-sa-blue px-3 py-2 rounded-lg transition-colors">Compare</a>
        </div>
      </nav>

      {/* Page header */}
      <div className="px-8 py-8 border-b border-gray-100">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: accent }} />
            <span className="text-xs font-semibold uppercase tracking-widest text-gray-400">
              ClearScheme
            </span>
          </div>
          <h1 className="text-3xl font-bold" style={{ color: "#150f02" }}>{title}</h1>
          <p className="text-gray-500 mt-1">{subtitle}</p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-8 py-8">

        {/* Side by side layout */}
        {layout === "side" && (
          <div className={`grid gap-8 transition-all duration-300 ${
            hasAnswer ? "grid-cols-2" : "grid-cols-1 max-w-2xl mx-auto"
          }`}>
            <div>{left}</div>
            {hasAnswer && <div>{right}</div>}
          </div>
        )}

        {/* Bottom layout — form centered, cards full width below */}
        {layout === "bottom" && (
          <div className="space-y-8">
            <div className={`transition-all duration-300 ${
              hasAnswer ? "max-w-2xl" : "max-w-2xl mx-auto"
            }`}>
              {left}
            </div>
            {hasAnswer && (
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: accent }} />
                  <h2 className="text-lg font-bold" style={{ color: "#150f02" }}>
                    Your Recommendations
                  </h2>
                </div>
                {right}
              </div>
            )}
          </div>
        )}

      </div>
    </main>
  );
}