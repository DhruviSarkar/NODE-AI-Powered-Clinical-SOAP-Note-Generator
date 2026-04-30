import { NextResponse } from "next/server";

const SYSTEM_INSTRUCTION = `You are a Lead Health Informatics Specialist.
Your task is to transform a doctor-patient conversation transcript into a structured, clinician-reviewable SOAP note.

Rules:
1. Use professional, concise clinical language.
2. Do not hallucinate or invent information.
3. If information is missing, add it to missing_information.
4. Clearly distinguish confirmed findings from suspected impressions.
5. Identify urgent safety concerns or red flags.
6. Return only valid JSON.

Return this JSON structure:
{
  "subjective": "string",
  "objective": "string",
  "assessment": "string",
  "plan": "string",
  "missing_information": ["string"],
  "safety_flags": ["string"]
}`;

const soapSchema = {
  type: "object",
  additionalProperties: false,
  properties: {
    subjective: { type: "string" },
    objective: { type: "string" },
    assessment: { type: "string" },
    plan: { type: "string" },
    missing_information: {
      type: "array",
      items: { type: "string" },
    },
    safety_flags: {
      type: "array",
      items: { type: "string" },
    },
  },
  required: [
    "subjective",
    "objective",
    "assessment",
    "plan",
    "missing_information",
    "safety_flags",
  ],
};

type SoapNote = {
  subjective: string;
  objective: string;
  assessment: string;
  plan: string;
  missing_information: string[];
  safety_flags: string[];
};

function extractOutputText(response: unknown) {
  if (
    response &&
    typeof response === "object" &&
    "output_text" in response &&
    typeof response.output_text === "string"
  ) {
    return response.output_text;
  }

  const output = (response as { output?: unknown[] })?.output;
  if (!Array.isArray(output)) return "";

  return output
    .flatMap((item) => {
      const content = (item as { content?: unknown[] })?.content;
      return Array.isArray(content) ? content : [];
    })
    .map((contentItem) => {
      if (
        contentItem &&
        typeof contentItem === "object" &&
        "text" in contentItem &&
        typeof contentItem.text === "string"
      ) {
        return contentItem.text;
      }
      return "";
    })
    .join("");
}

function normalizeSoapNote(value: unknown): SoapNote | null {
  if (!value || typeof value !== "object") return null;
  const note = value as Partial<SoapNote>;
  const strings = [
    note.subjective,
    note.objective,
    note.assessment,
    note.plan,
  ];

  if (strings.some((item) => typeof item !== "string")) return null;
  if (!Array.isArray(note.missing_information)) return null;
  if (!Array.isArray(note.safety_flags)) return null;

  return {
    subjective: note.subjective ?? "",
    objective: note.objective ?? "",
    assessment: note.assessment ?? "",
    plan: note.plan ?? "",
    missing_information: note.missing_information.filter(
      (item): item is string => typeof item === "string",
    ),
    safety_flags: note.safety_flags.filter(
      (item): item is string => typeof item === "string",
    ),
  };
}

export async function POST(request: Request) {
  if (!process.env.OPENAI_API_KEY) {
    return NextResponse.json(
      { error: "OPENAI_API_KEY is not configured." },
      { status: 500 },
    );
  }

  let transcript = "";
  try {
    const body = (await request.json()) as { transcript?: unknown };
    transcript = typeof body.transcript === "string" ? body.transcript.trim() : "";
  } catch {
    return NextResponse.json({ error: "Invalid JSON request body." }, { status: 400 });
  }

  if (!transcript) {
    return NextResponse.json(
      { error: "Transcript is required." },
      { status: 400 },
    );
  }

  if (transcript.length > 30000) {
    return NextResponse.json(
      { error: "Transcript is too long. Please keep it under 30,000 characters." },
      { status: 413 },
    );
  }

  try {
    const openaiResponse = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL ?? "gpt-4.1-mini",
        input: [
          {
            role: "system",
            content: SYSTEM_INSTRUCTION,
          },
          {
            role: "user",
            content: `Transcript:\n${transcript}`,
          },
        ],
        text: {
          format: {
            type: "json_schema",
            name: "soap_note",
            strict: true,
            schema: soapSchema,
          },
        },
      }),
    });

    const data = await openaiResponse.json();

    if (!openaiResponse.ok) {
      return NextResponse.json(
        {
          error:
            data?.error?.message ??
            "OpenAI request failed. Please check your configuration.",
        },
        { status: openaiResponse.status },
      );
    }

    const outputText = extractOutputText(data);
    const parsed = JSON.parse(outputText);
    const note = normalizeSoapNote(parsed);

    if (!note) {
      return NextResponse.json(
        { error: "The generated response did not match the SOAP note schema." },
        { status: 502 },
      );
    }

    return NextResponse.json(note);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Unable to generate SOAP note right now." },
      { status: 500 },
    );
  }
}
