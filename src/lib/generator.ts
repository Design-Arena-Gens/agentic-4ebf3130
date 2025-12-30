export type GenerationInput = {
  topic: string;
  lengthMinutes: number;
  tone: string;
  audience: string;
  keywords: string[];
};

export type Chapter = {
  id: string;
  label: string;
  startMinute: number;
  endMinute: number;
  script: string[];
  visualNotes: string[];
  voiceOverStyle: string;
};

export type AutomationStage = {
  stage: string;
  objective: string;
  tasks: string[];
  toolingIdeas: string[];
  automationHooks: string[];
};

export type GenerationResult = {
  overview: string;
  hook: string;
  promise: string;
  chapters: Chapter[];
  automationPipeline: AutomationStage[];
  seo: {
    titleSuggestions: string[];
    description: string;
    tags: string[];
  };
  callToAction: {
    message: string;
    retentionTips: string[];
  };
  productionNotes: {
    aRoll: string[];
    bRoll: string[];
    motionGraphics: string[];
    audioDesign: string[];
  };
  publishingChecklist: string[];
};

const BASE_SECTIONS = [
  {
    id: "hook",
    label: "Pattern Interrupt Hook",
    template: (topic: string, audience: string, tone: string) =>
      `Open with a ${tone.toLowerCase()} challenge that ${audience.toLowerCase()} face: “${capitalizeFirst(
        audience,
      )}, what if ${topic.toLowerCase()} was the one lever you ignored?”`,
  },
  {
    id: "credibility",
    label: "Credibility & Setup",
    template: (topic: string, audience: string) =>
      `Share a quick case study on how ${capitalizeFirst(
        audience,
      )} leveraged ${topic.toLowerCase()} to unlock results. Highlight one unexpected insight that reframes the journey.`,
  },
  {
    id: "deepDive",
    label: "Deep Dive Blueprint",
    template: (topic: string) =>
      `Break the journey into a three-layer system (strategy, execution, optimization) specifically tailored to ${topic.toLowerCase()}.`,
  },
  {
    id: "evidence",
    label: "Signal Boost Evidence",
    template: (topic: string) =>
      `Stack proof with a mix of data points, expert commentary, and user generated content that validates the ${topic.toLowerCase()} approach.`,
  },
  {
    id: "objections",
    label: "Objection Crusher",
    template: (topic: string, tone: string) =>
      `Neutralize the top 3 objections to ${topic.toLowerCase()} by reframing them as ${tone.toLowerCase()} experiments with low downside but asymmetric upside.`,
  },
  {
    id: "execution",
    label: "Execution Sprint",
    template: (topic: string, audience: string) =>
      `Walk through a step-by-step sprint plan that ${audience.toLowerCase()} can deploy this week. Emphasize checkpoints and automated alerts.`,
  },
  {
    id: "cta",
    label: "Call to Action Loop",
    template: (topic: string, audience: string) =>
      `Invite ${audience.toLowerCase()} to document their ${topic.toLowerCase()} experiments and share results. Give them a branded hashtag or Notion template.`,
  },
];

const TOOL_IDEAS = [
  {
    stage: "Research Intelligence",
    tools: ["Glasp", "Feedly AI", "Exploding Topics", "Google Trends"],
  },
  {
    stage: "Script Engineering",
    tools: ["Notion AI", "ChatGPT workflows", "Descript storyboard"],
  },
  {
    stage: "Voice & Audio",
    tools: ["ElevenLabs", "Adobe Podcast Enhance", "Krisp.ai"],
  },
  {
    stage: "Visual Automation",
    tools: ["Runway Gen-2", "Midjourney", "Canva bulk create"],
  },
  {
    stage: "Publishing & Distribution",
    tools: ["TubeBuddy", "vidIQ Boost", "Metricool scheduler", "Beehiiv"],
  },
];

const MOTION_TIPS = [
  "Use kinetic typography to emphasize statistics or contrarian points.",
  "Animate timeline graphics to reinforce chapter transitions.",
  "Add subtle parallax on B-roll to keep static shots dynamic.",
  "Layer branded lower thirds when highlighting frameworks or acronyms.",
];

const AUDIO_TIPS = [
  "Start with a micro-glitch sound to grab attention in the first 3 seconds.",
  "Underscore deep dive sections with evolving ambient pads.",
  "Use risers to pivot between timeline milestones.",
  "Add ear candy (pans, echoes) to highlight key hooks.",
];

const RETENTION_TACTICS = [
  "Stack open loops: tease a result or framework that only resolves later in the video.",
  "Reset the viewer every 45 seconds with a question graphic or quick recap bumper.",
  "Use timestamp teasers in pinned comments to encourage rewatching key sections.",
  "Ask for audience war stories that you can feature in the next upload.",
];

const CHECKLIST = [
  "Run the script through a read-aloud app to test pacing and natural delivery.",
  "Batch-generate B-roll requests and send to your stock footage automation queue.",
  "Render two thumbnail variations and A/B test using TubeBuddy or vidIQ before publish.",
  "Upload as unlisted first to validate chapters, captions, and end screens.",
  "Schedule Shorts cutdowns pointing back to the long-form anchor.",
];

function minutesPerSection(totalMinutes: number, totalSections: number) {
  const raw = totalMinutes * 60;
  const base = raw / totalSections;
  return Number((base / 60).toFixed(2));
}

function deriveKeywords(topic: string, customKeywords: string[]) {
  const base = topic
    .toLowerCase()
    .split(/\W+/)
    .filter(Boolean)
    .slice(0, 6);
  return Array.from(new Set([...customKeywords, ...base]));
}

function createChapters(input: GenerationInput): Chapter[] {
  const { topic, audience, tone, lengthMinutes } = input;
  const perSection = minutesPerSection(lengthMinutes, BASE_SECTIONS.length);

  return BASE_SECTIONS.map((section, index) => {
    const startMinute = Number((index * perSection).toFixed(2));
    const endMinute = Number(((index + 1) * perSection).toFixed(2));
    const visualNotes = [
      `Use on-screen captions to reinforce "${section.label}".`,
      `Layer relevant B-roll or motion graphics that visualize ${topic.toLowerCase()}.`,
      index === 0
        ? "Punch-in on talent for the first 5 seconds to build intimacy."
        : "Introduce a subtle camera move to add texture.",
    ];

    return {
      id: section.id,
      label: section.label,
      startMinute,
      endMinute,
      voiceOverStyle: `Deliver with a ${tone.toLowerCase()} cadence tailored to ${audience.toLowerCase()}, emphasizing verbs and contrast.`,
      script: generateScriptBeats(section, input),
      visualNotes,
    };
  });
}

function generateScriptBeats(
  section: (typeof BASE_SECTIONS)[number],
  input: GenerationInput,
) {
  const { topic, audience, tone, keywords } = input;
  const keywordString =
    keywords.length > 0
      ? ` weaving in phrases like ${keywords.join(", ")}`
      : "";

  switch (section.id) {
    case "hook":
      return [
        `Start with an unexpected statistic about ${topic.toLowerCase()} that jolts the audience.`,
        `Address ${audience.toLowerCase()} directly and issue a ${tone.toLowerCase()} challenge.`,
        `Preview the transformation they will experience by the end of the episode${keywordString}.`,
      ];
    case "credibility":
      return [
        `Share a personal or client story that proves you've battle-tested ${topic.toLowerCase()}.`,
        `Highlight a measurable win and the lever that created it.`,
        `Lock in authority with a quick credibility stack (data, testimonial, certification).`,
      ];
    case "deepDive":
      return [
        `Reveal the three-layer system you use to master ${topic.toLowerCase()}.`,
        `Break down each layer with tangible milestones and KPIs.`,
        `Reassure viewers that each step has easy automation wins baked in.`,
      ];
    case "evidence":
      return [
        `Cite two industry data points that validate the approach.`,
        `Embed an expert quote or curated clip to build social proof.`,
        `Show before-and-after snapshots that dramatize the transformation.`,
      ];
    case "objections":
      return [
        `List the most common reasons people avoid ${topic.toLowerCase()}.`,
        `Flip each objection by reframing it as an experiment with clear guardrails.`,
        `Use urgency: illustrate the opportunity cost of doing nothing.`,
      ];
    case "execution":
      return [
        `Lay out a 5-day sprint: research, scripting, design, voice, publish.`,
        `Assign an automation trigger or template to every day of the sprint.`,
        `Highlight success metrics and checkpoints to track momentum.`,
      ];
    case "cta":
      return [
        `Invite viewers to document their process and tag you for a chance to be featured.`,
        `Offer a downloadable template, Airtable base, or Notion dashboard.`,
        `Close with an empowering statement that reinforces the movement around ${topic.toLowerCase()}.`,
      ];
    default:
      return [
        `Expand on ${topic.toLowerCase()} with tactical guidance for ${audience.toLowerCase()}.`,
      ];
  }
}

function buildAutomationPipeline(input: GenerationInput): AutomationStage[] {
  const { topic, tone } = input;
  return TOOL_IDEAS.map(({ stage, tools }) => ({
    stage,
    objective:
      stage === "Research Intelligence"
        ? `Collect fast-moving insights on ${topic.toLowerCase()} and cluster them into storyline beats.`
        : stage === "Script Engineering"
          ? `Transform raw research into a ${tone.toLowerCase()} narrative with modular chapters.`
          : stage === "Voice & Audio"
            ? `Generate consistent narration and polish audio assets with minimal manual effort.`
            : stage === "Visual Automation"
              ? `Batch-create B-roll, motion graphics, and visual references aligned to the script.`
              : `Optimize publishing cadence and syndication to compound long-tail performance.`,
    tasks: generateStageTasks(stage, input),
    toolingIdeas: tools,
    automationHooks: generateAutomationHooks(stage, input),
  }));
}

function generateStageTasks(stage: string, input: GenerationInput) {
  const { topic, keywords } = input;
  const keywordString =
    keywords.length > 0 ? ` keyed to ${keywords.join(", ")}` : "";
  switch (stage) {
    case "Research Intelligence":
      return [
        `Scrape trending conversations about ${topic.toLowerCase()} from Reddit, X, and niche forums.`,
        `Cluster findings into opportunity buckets${keywordString}.`,
        `Feed highlights into a swipe file or Notion database for later scripting.`,
      ];
    case "Script Engineering":
      return [
        `Draft outline variants (problem, solution, forecast) informed by research.`,
        `Run a tension audit: where does the viewer feel stakes rising or payoff delivered?`,
        `Auto-generate punchy hooks, transitions, and cliffhangers for each segment.`,
      ];
    case "Voice & Audio":
      return [
        `Clone a narrative voice that mirrors your brand and supports ${topic.toLowerCase()}.`,
        `Batch synthesize alternate takes for key lines to A/B test pacing.`,
        `Layer ambient beds and signature stings to reinforce emotional beats.`,
      ];
    case "Visual Automation":
      return [
        `Storyboard each chapter with AI-generated keyframes.`,
        `Batch prompt shot lists or 3D renders aligned to the narrative.`,
        `Auto-generate lower thirds, chapter cards, and CTA overlays.`,
      ];
    case "Publishing & Distribution":
      return [
        `SEO-tune the title, description, and tags for ${topic.toLowerCase()}.`,
        `Version social snippets for LinkedIn, Twitter, Shorts, and newsletter.`,
        `Schedule comments, pinned questions, and follow-up surveys to drive retention.`,
      ];
    default:
      return [
        `Design an automation routine tailored to ${topic.toLowerCase()} content.`,
      ];
  }
}

function generateAutomationHooks(stage: string, input: GenerationInput) {
  const { topic } = input;
  switch (stage) {
    case "Research Intelligence":
      return [
        "Automate listening posts with keyword alerts and weekly digests.",
        "Use Zapier to feed high-signal mentions into Trello or Notion.",
      ];
    case "Script Engineering":
      return [
        "Trigger voiceover drafts as soon as the outline locks.",
        "Route timecodes and callouts into Descript for collaborative editing.",
      ];
    case "Voice & Audio":
      return [
        "Auto-sync narration with captions and translation layers.",
        "Monitor loudness & EQ via presets tailored to your channel identity.",
      ];
    case "Visual Automation":
      return [
        "Pre-build After Effects templates and populate via CSV imports.",
        "Use Runway watch folders to render B-roll variations on autopilot.",
      ];
    case "Publishing & Distribution":
      return [
        `Launch a multi-channel drip that teases the ${topic.toLowerCase()} playbook.`,
        "Deploy analytics alerts that flag velocity spikes within the first 3 hours.",
      ];
    default:
      return ["Thread automation into every phase for compounding efficiency."];
  }
}

function buildSeoPackage(
  input: GenerationInput,
  chapters: Chapter[],
): GenerationResult["seo"] {
  const { topic, audience, keywords } = input;
  const tags = deriveKeywords(topic, keywords).slice(0, 14);
  const narrativeKeywords = chapters
    .map((chapter) => chapter.label.toLowerCase().split(" "))
    .flat()
    .filter((word) => word.length > 3);

  const uniqueNarrativeKeywords = Array.from(
    new Set([...tags, ...narrativeKeywords]),
  ).slice(0, 20);

  const titleSuggestions = [
    `The Ultimate ${capitalizeFirst(topic)} Automation Blueprint (${audience})`,
    `${capitalizeFirst(topic)} Masterclass: Deploy AI + Automation for Long-Form Wins`,
    `${capitalizeFirst(topic)} in ${Math.round(input.lengthMinutes)} Minutes: Systems, Scripts, & Scale`,
  ];

  const description = [
    `Ready to automate ${topic.toLowerCase()} content production? This long-form breakdown gives ${audience.toLowerCase()} a full-stack blueprint.`,
    `You’ll learn how to research, script, design, and distribute on autopilot with tool stacks, templates, and timelines.`,
    `Grab the downloadable sprint plan, drop your questions in the comments, and share your results with #${slugify(
      topic,
    )}Automation.`,
  ].join(" ");

  return {
    titleSuggestions,
    description,
    tags: uniqueNarrativeKeywords,
  };
}

function buildProductionNotes(
  input: GenerationInput,
  keywords: string[],
): GenerationResult["productionNotes"] {
  const { topic, tone } = input;
  return {
    aRoll: [
      `Shoot host on a standing desk setup with kinetic lighting to match the ${tone.toLowerCase()} energy.`,
      `Capture alternate takes for emotionally charged lines about ${topic.toLowerCase()}.`,
      "Record reaction shots and nods for dynamic punch-ins during editing.",
    ],
    bRoll: [
      `Collect screen recordings that demonstrate ${topic.toLowerCase()} dashboards.`,
      `Source community clips or testimonials mentioning ${topic.toLowerCase()}.`,
      `Use stock overlays keyed to ${keywords.slice(0, 3).join(", ") || topic}.`,
    ],
    motionGraphics: MOTION_TIPS,
    audioDesign: AUDIO_TIPS,
  };
}

function buildCallToAction(input: GenerationInput) {
  const { topic, audience } = input;
  return {
    message: `Share your ${topic.toLowerCase()} automation build in the comments and tag ${audience.toLowerCase()} peers who need this playbook.`,
    retentionTips: RETENTION_TACTICS,
  };
}

export function generatePlan(input: GenerationInput): GenerationResult {
  const sanitizedInput: GenerationInput = {
    ...input,
    topic: input.topic.trim(),
    tone: input.tone.trim(),
    audience: input.audience.trim(),
    keywords: input.keywords.map((kw) => kw.trim()).filter(Boolean),
    lengthMinutes: Math.max(5, Math.min(90, Number(input.lengthMinutes) || 15)),
  };

  const keywords = deriveKeywords(
    sanitizedInput.topic,
    sanitizedInput.keywords,
  );

  const chapters = createChapters({ ...sanitizedInput, keywords });

  return {
    overview: `This long-form video systemizes ${sanitizedInput.topic.toLowerCase()} for ${sanitizedInput.audience.toLowerCase()} by weaving research, storytelling, and automation into a single production track.`,
    hook: `“What if ${sanitizedInput.topic.toLowerCase()} became the engine that compounds every other growth channel you run?”`,
    promise: `Viewers exit with a repeatable blueprint, automation tooling map, and tactical sprint plan to launch their own ${sanitizedInput.topic.toLowerCase()} series.`,
    chapters,
    automationPipeline: buildAutomationPipeline({
      ...sanitizedInput,
      keywords,
    }),
    seo: buildSeoPackage({ ...sanitizedInput, keywords }, chapters),
    callToAction: buildCallToAction(sanitizedInput),
    productionNotes: buildProductionNotes(sanitizedInput, keywords),
    publishingChecklist: CHECKLIST,
  };
}

function capitalizeFirst(value: string) {
  if (!value) return value;
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 40);
}
