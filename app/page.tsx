"use client";

import { demoCases } from "./demoCases";
import { demoSoapOutputs } from "./demoSoapOutputs";
import {
  AlertTriangle,
  CheckCircle2,
  Clipboard,
  Copy,
  FileText,
  Loader2,
  RotateCcw,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { useMemo, useState } from "react";

type SoapNote = {
  subjective: string;
  objective: string;
  assessment: string;
  plan: string;
  missing_information: string[];
  safety_flags: string[];
};

const emptyNote: SoapNote = {
  subjective: "",
  objective: "",
  assessment: "",
  plan: "",
  missing_information: [],
  safety_flags: [],
};

function formatList(items: string[]) {
  return items.length ? items.join("\n") : "";
}

function parseList(value: string) {
  return value
    .split("\n")
    .map((item) => item.replace(/^[-*]\s*/, "").trim())
    .filter(Boolean);
}

export default function Home() {
  const [transcript, setTranscript] = useState("");
  const [note, setNote] = useState<SoapNote>(emptyNote);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const [selectedDemoTitle, setSelectedDemoTitle] = useState("");

  const hasNote = useMemo(
    () =>
      Boolean(
        note.subjective ||
          note.objective ||
          note.assessment ||
          note.plan ||
          note.missing_information.length ||
          note.safety_flags.length,
      ),
    [note],
  );

  const soapText = useMemo(
    () => `Subjective
${note.subjective || "Not documented."}

Objective
${note.objective || "Not documented."}

Assessment
${note.assessment || "Not documented."}

Plan
${note.plan || "Not documented."}

Missing Information
${note.missing_information.length ? note.missing_information.map((item) => `- ${item}`).join("\n") : "- None identified."}

Clinical Red Flags
${note.safety_flags.length ? note.safety_flags.map((item) => `- ${item}`).join("\n") : "- None identified."}`,
    [note],
  );

  async function generateSoapNote() {
    setError("");
    setCopied(false);

    if (!transcript.trim()) {
      setError("Paste a synthetic or de-identified transcript before generating.");
      return;
    }

    setIsLoading(true);
    try {
      const demoOutput = selectedDemoTitle
        ? demoSoapOutputs[selectedDemoTitle]
        : undefined;

      if (demoOutput) {
        await new Promise((resolve) => window.setTimeout(resolve, 350));
        setNote({
          ...demoOutput,
          missing_information: [...demoOutput.missing_information],
          safety_flags: [...demoOutput.safety_flags],
        });
        return;
      }

      const response = await fetch("/api/generate-soap", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ transcript }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data?.error ?? "Unable to generate the SOAP note.");
      }

      setNote(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setIsLoading(false);
    }
  }

  async function copySoapNote() {
    setCopied(false);
    await navigator.clipboard.writeText(soapText);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  }

  function clearAll() {
    setTranscript("");
    setNote(emptyNote);
    setError("");
    setCopied(false);
    setSelectedDemoTitle("");
  }

  function updateNote<K extends keyof SoapNote>(key: K, value: SoapNote[K]) {
    setNote((current) => ({ ...current, [key]: value }));
  }

  return (
    <main className="min-h-screen px-4 py-5 text-ink sm:px-6 lg:px-8">
      <div className="mx-auto flex min-h-[calc(100vh-2.5rem)] max-w-[1500px] flex-col overflow-hidden rounded-lg border border-stone-200 bg-white shadow-panel">
        <header className="flex flex-col gap-4 border-b border-stone-200 bg-white px-5 py-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-4">
            <div className="grid h-11 w-11 place-items-center rounded-lg bg-clinical-900 text-white shadow-sm">
              <span className="text-lg font-semibold tracking-[0.04em]">N</span>
            </div>
            <div>
              <h1 className="text-2xl font-semibold tracking-normal">NODE</h1>
              <p className="text-sm text-stone-500">Clinician review workspace</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-sm text-stone-600">
            <span className="inline-flex items-center gap-2 rounded-md border border-clinical-100 bg-clinical-50 px-3 py-2">
              <ShieldCheck className="h-4 w-4 text-clinical-700" />
              No transcripts or generated notes are stored by this app.
            </span>
          </div>
        </header>

        <section className="grid flex-1 gap-0 bg-stone-50/70 lg:grid-cols-[minmax(360px,0.42fr)_minmax(560px,0.58fr)]">
          <aside className="flex min-h-[680px] flex-col border-b border-stone-200 bg-white lg:border-b-0 lg:border-r">
            <div className="border-b border-stone-200 px-5 py-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h2 className="flex items-center gap-2 text-base font-semibold">
                    <Clipboard className="h-4 w-4 text-clinical-700" />
                    Conversation Transcript
                  </h2>
                  <p className="mt-1 text-sm leading-5 text-stone-500">
                    Use synthetic or de-identified clinical conversations only.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-1 flex-col gap-4 p-5">
              <div className="rounded-lg border border-stone-200 bg-[#f7f2ea] p-3">
                <label
                  htmlFor="demo-scenarios"
                  className="mb-1 block text-xs font-medium text-stone-600"
                >
                  Demo Scenarios
                </label>
                <select
                  id="demo-scenarios"
                  value={selectedDemoTitle}
                  onChange={(event) => {
                    const title = event.target.value;
                    setSelectedDemoTitle(title);
                    if (title === "") return;

                    const selectedDemoCase = demoCases.find(
                      (demoCase) => demoCase.title === title,
                    );
                    if (!selectedDemoCase) return;

                    setTranscript(selectedDemoCase.transcript);
                  }}
                  className="w-full rounded-md border border-stone-300 bg-white px-2 py-2 text-sm text-stone-800 outline-none transition focus:border-clinical-500 focus:ring-2 focus:ring-clinical-100"
                >
                  <option value="">Select a demo case</option>
                  {demoCases.map((demoCase) => (
                    <option key={demoCase.title} value={demoCase.title}>
                      {demoCase.title}
                    </option>
                  ))}
                </select>
                <p className="mt-2 text-xs text-stone-500">
                  Demo Mode: This scenario uses pre-generated SOAP outputs for
                  demonstration. Custom transcripts use live AI generation when API
                  access is configured.
                </p>
              </div>

              <textarea
                value={transcript}
                onChange={(event) => {
                  setSelectedDemoTitle("");
                  setTranscript(event.target.value);
                }}
                placeholder="Paste a synthetic or de-identified transcript here..."
                className="min-h-[420px] flex-1 resize-none rounded-lg border border-stone-200 bg-stone-50 p-4 text-sm leading-6 text-ink outline-none transition placeholder:text-stone-400 focus:border-clinical-500 focus:bg-white focus:ring-4 focus:ring-clinical-100"
              />

              {error ? (
                <div
                  role="alert"
                  className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm leading-5 text-red-800"
                >
                  <div className="flex items-start gap-2">
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{error}</span>
                  </div>
                </div>
              ) : null}

              <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
                <button
                  type="button"
                  onClick={generateSoapNote}
                  disabled={isLoading}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-clinical-700 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-clinical-900 focus:outline-none focus:ring-2 focus:ring-clinical-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {isLoading ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Sparkles className="h-4 w-4" />
                  )}
                  {isLoading ? "Generating SOAP Note" : "Generate SOAP Note"}
                </button>
                <button
                  type="button"
                  onClick={clearAll}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-stone-200 bg-white px-4 py-3 text-sm font-semibold text-stone-700 transition hover:border-stone-300 hover:bg-stone-50 focus:outline-none focus:ring-2 focus:ring-clinical-500 focus:ring-offset-2"
                >
                  <RotateCcw className="h-4 w-4" />
                  Clear
                </button>
              </div>
            </div>
          </aside>

          <section className="flex min-h-[680px] flex-col">
            <div className="flex flex-col gap-3 border-b border-stone-200 bg-white px-5 py-4 xl:flex-row xl:items-center xl:justify-between">
              <div>
                <h2 className="flex items-center gap-2 text-base font-semibold">
                  <FileText className="h-4 w-4 text-clinical-700" />
                  SOAP Note Review
                </h2>
                <p className="mt-1 text-sm leading-5 text-stone-500">
                  Edit every section before adding it to the clinical record.
                </p>
              </div>
              <button
                type="button"
                onClick={copySoapNote}
                disabled={!hasNote}
                className="inline-flex min-h-10 items-center justify-center gap-2 rounded-md border border-stone-200 bg-white px-4 py-2 text-sm font-semibold text-stone-700 transition hover:border-clinical-100 hover:bg-clinical-50 focus:outline-none focus:ring-2 focus:ring-clinical-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {copied ? (
                  <CheckCircle2 className="h-4 w-4 text-clinical-700" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
                {copied ? "Copied" : "Copy SOAP Note"}
              </button>
            </div>

            <div className="grid flex-1 gap-4 p-5 xl:grid-cols-[minmax(0,1fr)_300px]">
              <div className="grid gap-4 md:grid-cols-2">
                <SoapSection
                  title="Subjective"
                  value={note.subjective}
                  placeholder="Patient-reported symptoms, history, medications, context..."
                  onChange={(value) => updateNote("subjective", value)}
                />
                <SoapSection
                  title="Objective"
                  value={note.objective}
                  placeholder="Observed findings, vitals, exam details, documented data..."
                  onChange={(value) => updateNote("objective", value)}
                />
                <SoapSection
                  title="Assessment"
                  value={note.assessment}
                  placeholder="Confirmed findings and suspected clinical impressions..."
                  onChange={(value) => updateNote("assessment", value)}
                />
                <SoapSection
                  title="Plan"
                  value={note.plan}
                  placeholder="Treatment plan, follow-up, education, testing, referrals..."
                  onChange={(value) => updateNote("plan", value)}
                />
              </div>

              <div className="grid gap-4 content-start">
                <ListSection
                  title="Missing Information"
                  tone="neutral"
                  value={formatList(note.missing_information)}
                  placeholder="One item per line..."
                  onChange={(value) =>
                    updateNote("missing_information", parseList(value))
                  }
                />
                <ListSection
                  title="Clinical Red Flags"
                  tone="warning"
                  value={formatList(note.safety_flags)}
                  placeholder="Urgent concerns or red flags..."
                  onChange={(value) => updateNote("safety_flags", parseList(value))}
                />
              </div>
            </div>
          </section>
        </section>

        <footer className="grid gap-3 border-t border-stone-200 bg-white px-5 py-4 text-sm leading-5 text-stone-600 lg:grid-cols-2">
          <p>
            <strong className="font-semibold text-ink">For documentation support only.</strong>{" "}
            Requires clinician review.
          </p>
          <p>
            <strong className="font-semibold text-ink">Privacy guardrail.</strong>{" "}
            Use synthetic or de-identified transcripts only. Nothing is stored.
          </p>
        </footer>
      </div>
    </main>
  );
}

function SoapSection({
  title,
  value,
  placeholder,
  onChange,
}: {
  title: string;
  value: string;
  placeholder: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="flex min-h-[240px] flex-col rounded-lg border border-stone-200 bg-white shadow-sm">
      <span className="border-b border-stone-100 px-4 py-3 text-sm font-bold text-ink">
        {title}
      </span>
      <textarea
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="min-h-[190px] flex-1 resize-none rounded-b-lg bg-white px-4 py-3 text-sm leading-6 text-ink outline-none placeholder:text-stone-400 focus:ring-4 focus:ring-clinical-100"
      />
    </label>
  );
}

function ListSection({
  title,
  value,
  placeholder,
  tone,
  onChange,
}: {
  title: string;
  value: string;
  placeholder: string;
  tone: "neutral" | "warning";
  onChange: (value: string) => void;
}) {
  const warning = tone === "warning";

  return (
    <label
      className={`flex min-h-[230px] flex-col rounded-lg border bg-white shadow-sm ${
        warning ? "border-caution-100" : "border-stone-200"
      }`}
    >
      <span
        className={`flex items-center gap-2 border-b px-4 py-3 text-sm font-bold ${
          warning
            ? "border-caution-100 text-caution-600"
            : "border-stone-100 text-ink"
        }`}
      >
        {warning ? <AlertTriangle className="h-4 w-4" /> : null}
        {title}
      </span>
      <textarea
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className={`min-h-[180px] flex-1 resize-none rounded-b-lg px-4 py-3 text-sm leading-6 text-ink outline-none placeholder:text-stone-400 focus:ring-4 ${
          warning ? "bg-caution-50/35 focus:ring-caution-100" : "bg-white focus:ring-clinical-100"
        }`}
      />
    </label>
  );
}
