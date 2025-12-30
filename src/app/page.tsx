'use client';

import { useEffect, useState } from "react";
import { GenerationResult } from "@/lib/generator";

type FormState = {
  topic: string;
  lengthMinutes: number;
  tone: string;
  audience: string;
  keywords: string;
};

const DEFAULT_FORM: FormState = {
  topic: "AI powered YouTube content machine",
  lengthMinutes: 18,
  tone: "High-energy authority",
  audience: "creator-operators scaling automation-first channels",
  keywords: "automation,scalability,long-form,content flywheel",
};

export default function Home() {
  const [form, setForm] = useState<FormState>(DEFAULT_FORM);
  const [plan, setPlan] = useState<GenerationResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);

  const handleChange = (field: keyof FormState) => (value: string | number) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setLoading(true);
    setCopied(false);

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic: form.topic,
          lengthMinutes: form.lengthMinutes,
          tone: form.tone,
          audience: form.audience,
          keywords: form.keywords.split(",").map((kw) => kw.trim()),
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error ?? "Failed to generate plan.");
      }

      const data = await response.json();
      setPlan(data.plan);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setPlan(null);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    if (!plan) return;
    try {
      await navigator.clipboard.writeText(formatPlanForClipboard(plan));
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch (copyError) {
      setError(
        copyError instanceof Error
          ? copyError.message
          : "Failed to copy plan to clipboard.",
      );
    }
  };

  useEffect(() => {
    if (!plan) {
      setDownloadUrl(null);
      return;
    }

    const blob = new Blob([formatPlanForClipboard(plan)], {
      type: "text/plain",
    });
    const url = URL.createObjectURL(blob);
    setDownloadUrl(url);

    return () => {
      URL.revokeObjectURL(url);
    };
  }, [plan]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-950 text-zinc-50">
      <header className="relative overflow-hidden border-b border-zinc-800/50 py-16">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(59,130,246,0.18),transparent_60%)]" />
        <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-6 px-6">
          <div className="inline-flex max-w-fit items-center gap-2 rounded-full border border-zinc-800/60 bg-zinc-900/70 px-4 py-1 text-xs font-medium uppercase tracking-[0.2em] text-zinc-400">
            Youtube Automation Agent
          </div>
          <h1 className="text-4xl font-semibold leading-tight sm:text-5xl lg:max-w-3xl">
            Design a long-form YouTube video pipeline that scales on autopilot.
          </h1>
          <p className="max-w-2xl text-lg text-zinc-400">
            Feed the agent a topic, audience, and tone. It outputs a fully
            automated workflow with scripts, tooling stacks, and publishing ops
            so your long-form content becomes a repeatable growth engine.
          </p>
          <div className="flex flex-wrap items-center gap-3 text-sm text-zinc-500">
            <span className="rounded-full border border-zinc-800/80 bg-zinc-900/60 px-3 py-1">
              AI-native blueprint
            </span>
            <span className="rounded-full border border-zinc-800/80 bg-zinc-900/60 px-3 py-1">
              Long-form focus
            </span>
            <span className="rounded-full border border-zinc-800/80 bg-zinc-900/60 px-3 py-1">
              Ready for automation
            </span>
          </div>
        </div>
      </header>

      <main className="mx-auto grid w-full max-w-6xl gap-8 px-6 py-12 lg:grid-cols-[380px_minmax(0,1fr)]">
        <section className="space-y-6 rounded-3xl border border-zinc-800/60 bg-zinc-950/60 p-6 shadow-[0_0_40px_rgba(59,130,246,0.08)]">
          <header className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-zinc-500">
              Input signals
            </p>
            <h2 className="text-2xl font-semibold text-white">
              Define the mission
            </h2>
            <p className="text-sm text-zinc-400">
              Dial in the outcome and tone. The agent orchestrates research,
              scripting, visuals, and distribution around your intent.
            </p>
          </header>

          <form className="space-y-5" onSubmit={handleSubmit}>
            <fieldset className="space-y-2">
              <label className="block text-sm font-medium text-zinc-200">
                Core topic
              </label>
              <input
                required
                value={form.topic}
                onChange={(event) =>
                  handleChange("topic")(event.currentTarget.value)
                }
                placeholder="Full automation system for..."
                className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-3 text-sm text-zinc-100 focus:outline-none focus:ring-2 focus:ring-blue-500/60"
              />
            </fieldset>

            <fieldset className="space-y-2">
              <label className="block text-sm font-medium text-zinc-200">
                Audience
              </label>
              <input
                required
                value={form.audience}
                onChange={(event) =>
                  handleChange("audience")(event.currentTarget.value)
                }
                placeholder="Who are we serving?"
                className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-3 text-sm text-zinc-100 focus:outline-none focus:ring-2 focus:ring-blue-500/60"
              />
            </fieldset>

            <div className="grid gap-5 sm:grid-cols-2">
              <fieldset className="space-y-2">
                <label className="block text-sm font-medium text-zinc-200">
                  Runtime target (minutes)
                </label>
                <input
                  type="number"
                  min={5}
                  max={90}
                  value={form.lengthMinutes}
                  onChange={(event) =>
                    handleChange("lengthMinutes")(
                      Number(event.currentTarget.value),
                    )
                  }
                  className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-3 text-sm text-zinc-100 focus:outline-none focus:ring-2 focus:ring-blue-500/60"
                />
              </fieldset>

              <fieldset className="space-y-2">
                <label className="block text-sm font-medium text-zinc-200">
                  Narrative tone
                </label>
                <input
                  required
                  value={form.tone}
                  onChange={(event) =>
                    handleChange("tone")(event.currentTarget.value)
                  }
                  placeholder="High-energy authority, documentary, etc."
                  className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-3 text-sm text-zinc-100 focus:outline-none focus:ring-2 focus:ring-blue-500/60"
                />
              </fieldset>
            </div>

            <fieldset className="space-y-2">
              <label className="block text-sm font-medium text-zinc-200">
                Priority keywords
              </label>
              <textarea
                value={form.keywords}
                onChange={(event) =>
                  handleChange("keywords")(event.currentTarget.value)
                }
                placeholder="Comma separated keywords to weave into copy"
                rows={3}
                className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-3 text-sm text-zinc-100 focus:outline-none focus:ring-2 focus:ring-blue-500/60"
              />
              <p className="text-xs text-zinc-500">
                Used for SEO, narrative callbacks, and automation triggers.
              </p>
            </fieldset>

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-3 rounded-xl bg-blue-500 px-4 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-500/60 disabled:cursor-not-allowed disabled:bg-blue-500/60"
            >
              {loading ? "Generating..." : "Activate Agent"}
            </button>
          </form>

          {error && (
            <p className="rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-200">
              {error}
            </p>
          )}

          {plan && (
            <div className="flex flex-wrap items-center gap-3 text-sm">
              <button
                onClick={handleCopy}
                className="rounded-xl border border-blue-400/60 bg-blue-500/10 px-4 py-2 font-medium text-blue-300 transition hover:bg-blue-500/20"
              >
                {copied ? "Copied!" : "Copy plan"}
              </button>

              {downloadUrl && (
                <a
                  href={downloadUrl}
                  download={`youtube-automation-${Date.now()}.txt`}
                  className="rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-2 font-medium text-zinc-100 transition hover:border-zinc-500"
                >
                  Download as .txt
                </a>
              )}
            </div>
          )}
        </section>

        <section className="space-y-8">
          {!plan && !loading && (
            <div className="rounded-3xl border border-zinc-800/60 bg-zinc-950/30 p-10 text-center text-zinc-500">
              <p className="text-lg font-medium text-zinc-300">
                Generate your first long-form blueprint.
              </p>
              <p className="mt-3 text-sm text-zinc-500">
                The agent will synthesize storyline chapters, automation
                workflows, production notes, and an SEO launch kit optimized for
                YouTube&apos;s recommendation flywheel.
              </p>
            </div>
          )}

          {plan && (
            <>
              <SectionCard
                title="Strategic Overview"
                eyebrow="Launch summary"
                description={plan.overview}
                items={[
                  { label: "Hook", content: plan.hook },
                  { label: "Promise", content: plan.promise },
                ]}
              />

              <ChapterGrid chapters={plan.chapters} />

              <SectionCard
                title="Automation Pipeline"
                eyebrow="Repeatable workflow"
                description="Phase-by-phase breakdown of how the agent orchestrates your long-form pipeline."
                renderContent={() => (
                  <div className="grid gap-4">
                    {plan.automationPipeline.map((stage) => (
                      <div
                        key={stage.stage}
                        className="rounded-2xl border border-zinc-800 bg-zinc-950/60 p-5"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h3 className="text-lg font-semibold text-white">
                            {stage.stage}
                          </h3>
                          <span className="rounded-full border border-blue-400/40 bg-blue-500/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-blue-300">
                            {stage.toolingIdeas[0]}
                          </span>
                        </div>
                        <p className="mt-2 text-sm text-zinc-400">
                          {stage.objective}
                        </p>
                        <div className="mt-4 grid gap-3 text-sm">
                          <div>
                            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
                              Automation tasks
                            </p>
                            <ul className="mt-1 space-y-1 text-zinc-300">
                              {stage.tasks.map((task) => (
                                <li key={task} className="leading-snug">
                                  • {task}
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
                              Tool stack
                            </p>
                            <p className="mt-1 text-zinc-300">
                              {stage.toolingIdeas.join(" · ")}
                            </p>
                          </div>
                          <div>
                            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
                              Automation hooks
                            </p>
                            <ul className="mt-1 space-y-1 text-zinc-300">
                              {stage.automationHooks.map((hook) => (
                                <li key={hook} className="leading-snug">
                                  • {hook}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              />

              <SectionCard
                title="Production Blueprint"
                eyebrow="Creative direction"
                description="Guardrails for A-roll, B-roll, motion graphics, and audio so the edit lands with cinematic clarity."
                renderContent={() => (
                  <div className="grid gap-4 md:grid-cols-2">
                    <ListCard
                      title="A-roll notes"
                      items={plan.productionNotes.aRoll}
                    />
                    <ListCard
                      title="B-roll cues"
                      items={plan.productionNotes.bRoll}
                    />
                    <ListCard
                      title="Motion graphics"
                      items={plan.productionNotes.motionGraphics}
                    />
                    <ListCard
                      title="Audio design"
                      items={plan.productionNotes.audioDesign}
                    />
                  </div>
                )}
              />

              <SectionCard
                title="Publishing Launch Kit"
                eyebrow="SEO + retention"
                description="Launch collateral so the video unlocks discovery momentum on day one."
                renderContent={() => (
                  <div className="grid gap-6 lg:grid-cols-2">
                    <div className="rounded-2xl border border-zinc-800 bg-zinc-950/50 p-5">
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
                        Title ideas
                      </p>
                      <ul className="mt-2 space-y-2 text-sm text-zinc-200">
                        {plan.seo.titleSuggestions.map((title) => (
                          <li key={title}>• {title}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="rounded-2xl border border-zinc-800 bg-zinc-950/50 p-5">
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
                        Tags
                      </p>
                      <p className="mt-2 text-sm text-zinc-300">
                        {plan.seo.tags.join(", ")}
                      </p>
                    </div>
                    <div className="rounded-2xl border border-zinc-800 bg-zinc-950/50 p-5 lg:col-span-2">
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
                        Description draft
                      </p>
                      <p className="mt-2 text-sm text-zinc-300">
                        {plan.seo.description}
                      </p>
                    </div>
                  </div>
                )}
              />

              <SectionCard
                title="Retention & CTA Engine"
                eyebrow="Keep viewers locked in"
                description={plan.callToAction.message}
                items={plan.callToAction.retentionTips.map((tip) => ({
                  label: "Retention move",
                  content: tip,
                }))}
              />

              <SectionCard
                title="Automation QA Checklist"
                eyebrow="Ship with confidence"
                description="Quick pass before publish to ensure every automation loop is firing."
                renderContent={() => (
                  <ul className="space-y-2 text-sm text-zinc-300">
                    {plan.publishingChecklist.map((item) => (
                      <li
                        key={item}
                        className="rounded-xl border border-zinc-800/60 bg-zinc-950/50 px-4 py-3"
                      >
                        ✓ {item}
                      </li>
                    ))}
                  </ul>
                )}
              />
            </>
          )}
        </section>
      </main>

      <footer className="border-t border-zinc-800/60 py-8">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-6 text-sm text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-zinc-500">
            Built for operators orchestrating AI-native video systems.
          </p>
          <p className="text-zinc-600">
            Ship to YouTube · Ship to Shorts · Ship to Newsletter
          </p>
        </div>
      </footer>
    </div>
  );
}

function SectionCard({
  title,
  eyebrow,
  description,
  items,
  renderContent,
}: {
  title: string;
  eyebrow: string;
  description: string;
  items?: { label: string; content: string }[];
  renderContent?: () => React.ReactNode;
}) {
  return (
    <article className="space-y-4 rounded-3xl border border-zinc-800/60 bg-zinc-950/50 p-6">
      <header className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-zinc-500">
          {eyebrow}
        </p>
        <h2 className="text-2xl font-semibold text-white">{title}</h2>
        <p className="text-sm text-zinc-400">{description}</p>
      </header>
      {items && (
        <div className="grid gap-4">
          {items.map((item, index) => (
            <div
              key={`${item.label}-${index}`}
              className="rounded-2xl border border-zinc-800 bg-zinc-950/60 p-4"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
                {item.label}
              </p>
              <p className="mt-1 text-sm text-zinc-200">{item.content}</p>
            </div>
          ))}
        </div>
      )}
      {renderContent && <div className="mt-2">{renderContent()}</div>}
    </article>
  );
}

function ChapterGrid({ chapters }: { chapters: GenerationResult["chapters"] }) {
  return (
    <article className="rounded-3xl border border-zinc-800/60 bg-zinc-950/50 p-6">
      <header className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-zinc-500">
          Narrative architecture
        </p>
        <h2 className="text-2xl font-semibold text-white">Timeline chapters</h2>
        <p className="text-sm text-zinc-400">
          Full storyboard with runtime scaffolding, VO direction, and visual
          cues tailored to YouTube retention moments.
        </p>
      </header>
      <div className="mt-6 grid gap-5">
        {chapters.map((chapter) => (
          <div
            key={chapter.id}
            className="rounded-2xl border border-zinc-800 bg-zinc-950/60 p-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-300">
                  {formatMinutes(chapter.startMinute)} -{" "}
                  {formatMinutes(chapter.endMinute)}
                </p>
                <h3 className="text-lg font-semibold text-white">
                  {chapter.label}
                </h3>
              </div>
              <span className="rounded-full border border-blue-400/40 bg-blue-500/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-blue-300">
                VO: {chapter.voiceOverStyle.split(" ").slice(0, 2).join(" ")}
              </span>
            </div>

            <div className="mt-4 grid gap-3 lg:grid-cols-2">
              <ListCard title="Script beats" items={chapter.script} />
              <ListCard title="Visual cues" items={chapter.visualNotes} />
            </div>
          </div>
        ))}
      </div>
    </article>
  );
}

function ListCard({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-2xl border border-zinc-800/70 bg-zinc-950/50 p-4">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
        {title}
      </p>
      <ul className="mt-2 space-y-2 text-sm text-zinc-300">
        {items.map((item) => (
          <li key={item}>• {item}</li>
        ))}
      </ul>
    </div>
  );
}

function formatMinutes(value: number) {
  const minutes = Math.floor(value);
  const seconds = Math.round((value - minutes) * 60)
    .toString()
    .padStart(2, "0");
  return `${minutes}:${seconds}`;
}

function formatPlanForClipboard(plan: GenerationResult) {
  const lines = [
    `YOUTUBE AUTOMATION BLUEPRINT — ${plan.seo.titleSuggestions[0]}`,
    "",
    "OVERVIEW",
    plan.overview,
    "",
    "HOOK",
    plan.hook,
    "",
    "PROMISE",
    plan.promise,
    "",
    "CHAPTERS",
  ];

  plan.chapters.forEach((chapter, index) => {
    lines.push(
      ` ${index + 1}. ${chapter.label} (${formatMinutes(chapter.startMinute)} - ${formatMinutes(chapter.endMinute)})`,
    );
    chapter.script.forEach((beat) => lines.push(`    - ${beat}`));
    lines.push("    Visual cues:");
    chapter.visualNotes.forEach((note) => lines.push(`      • ${note}`));
    lines.push("");
  });

  lines.push("AUTOMATION PIPELINE");
  plan.automationPipeline.forEach((stage) => {
    lines.push(` • ${stage.stage}`);
    lines.push(`    Objective: ${stage.objective}`);
    lines.push("    Tasks:");
    stage.tasks.forEach((task) => lines.push(`      - ${task}`));
    lines.push(`    Tooling: ${stage.toolingIdeas.join(", ")}`);
    lines.push("    Automation hooks:");
    stage.automationHooks.forEach((hook) =>
      lines.push(`      - ${hook}`),
    );
    lines.push("");
  });

  lines.push("PRODUCTION NOTES");
  lines.push(" A-roll:");
  plan.productionNotes.aRoll.forEach((note) => lines.push(`  - ${note}`));
  lines.push(" B-roll:");
  plan.productionNotes.bRoll.forEach((note) => lines.push(`  - ${note}`));
  lines.push(" Motion Graphics:");
  plan.productionNotes.motionGraphics.forEach((note) =>
    lines.push(`  - ${note}`),
  );
  lines.push(" Audio Design:");
  plan.productionNotes.audioDesign.forEach((note) =>
    lines.push(`  - ${note}`),
  );
  lines.push("");

  lines.push("SEO & DISTRIBUTION");
  plan.seo.titleSuggestions.forEach((title, index) =>
    lines.push(`  Title ${index + 1}: ${title}`),
  );
  lines.push(`  Description: ${plan.seo.description}`);
  lines.push(`  Tags: ${plan.seo.tags.join(", ")}`);

  lines.push("");
  lines.push("RETENTION + CTA");
  lines.push(`  Message: ${plan.callToAction.message}`);
  plan.callToAction.retentionTips.forEach((tip) =>
    lines.push(`  - ${tip}`),
  );

  lines.push("");
  lines.push("PUBLISHING CHECKLIST");
  plan.publishingChecklist.forEach((item) =>
    lines.push(`  - ${item}`),
  );

  return lines.join("\n");
}
