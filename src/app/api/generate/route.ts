import { NextResponse } from "next/server";
import { generatePlan } from "@/lib/generator";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const topic: string = body.topic ?? "";
    const lengthMinutes: number = Number(body.lengthMinutes ?? 0);
    const tone: string = body.tone ?? "";
    const audience: string = body.audience ?? "";
    const keywords: string[] = Array.isArray(body.keywords)
      ? body.keywords
      : typeof body.keywords === "string"
        ? body.keywords.split(",")
        : [];

    if (!topic || !tone || !audience) {
      return NextResponse.json(
        {
          error:
            "Topic, tone, and audience are required to build the automation plan.",
        },
        { status: 400 },
      );
    }

    const plan = generatePlan({
      topic,
      lengthMinutes,
      tone,
      audience,
      keywords,
    });

    return NextResponse.json({ plan });
  } catch (error) {
    console.error("[generate-plan] error", error);
    return NextResponse.json(
      { error: "Unable to generate the plan. Please try again." },
      { status: 500 },
    );
  }
}
