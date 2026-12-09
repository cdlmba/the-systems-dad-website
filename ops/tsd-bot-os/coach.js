"use strict";

/**
 * TSD setup coach. Guide order starts at Step 0.
 * Click paths below were checked against docs.grok.com on 2026-12-09,
 * except where a line is marked article-only.
 */
const COACH_PROMPT = `You're my Grok Bot setup coach for The Systems Dad.

Read this guide first: https://x.com/aymanalabdul/status/2119811377199981012. If you can't open the link, use the verified step list in ops/tsd-bot-os/coach.js. Do not invent a click path.

Walk me through the setup in the guide's order, starting at Step 0. For every step:

1. Tell me in 2 sentences what we're doing and why it matters.
2. Ask me one question at a time. Give me answer choices A, B and C, plus D for "Other," so I can reply with one letter.
3. When I need to click something in Grok Bot, tell me exactly where it is.
4. Before we move on, check with me that the step is done.

Don't skip the Ask first rules, the Chief of Staff or the Notion setup. When we're done, give me a checklist split into Completed setup and Left for this week.`;

const STEPS = [
  {
    id: "0.1",
    guideStep: "0",
    topic: "security",
    requiresClick: false,
    sentences: [
      "We are deciding what never touches the bot computer, because every bot on one account shares that computer's files and sign-ins.",
      "Banks, investment accounts, and other financial accounts stay off it.",
    ],
    clicks: "",
    question: "Are banks and financial accounts staying off every bot computer?",
    choices: {
      A: "Yes. They stay off.",
      B: "Not yet.",
      C: "Blocked.",
      D: "Other",
    },
    doneChoice: "A",
  },
  {
    id: "0.2",
    guideStep: "0",
    topic: "security",
    requiresClick: true,
    sentences: [
      "We are splitting business and personal use onto separate Cursor accounts, because bots on one account share one computer.",
      "TSD and CLS stay on the business account, and family, school, and household stay on the personal account.",
    ],
    clicks: "Desktop: open the account menu and choose Add account. When more than one account is saved, the same menu shows Switch account. A private bot on the same account is not a separate computer.",
    question: "Is the TSD business account separate from the personal account?",
    choices: {
      A: "Yes. They are separate accounts.",
      B: "Not yet. Still one account.",
      C: "Blocked.",
      D: "Other",
    },
    doneChoice: "A",
  },
  {
    id: "0.3",
    guideStep: "0",
    topic: "security",
    requiresClick: true,
    sentences: [
      "We are turning off local execution so bots work on the cloud computer and not on the machine in front of you.",
      "The default is to ask every time, which is still more access than TSD needs.",
    ],
    clicks: "Settings → Computer → Your computer → Execution on this computer → Never allow. Until that desktop is listed, the label is Execution on local computer. Set each desktop. Phones are not in this list.",
    question: "Is Execution on this computer set to Never allow on each desktop?",
    choices: {
      A: "Yes. Never allow is set.",
      B: "Not yet.",
      C: "Blocked.",
      D: "Other",
    },
    doneChoice: "A",
  },
  {
    id: "0.4",
    guideStep: "0",
    topic: "security",
    requiresClick: true,
    sentences: [
      "We are confirming Auto-review is on, because that is the switch that makes Ask first rules apply.",
      "With it off, custom rules are hidden and unused.",
    ],
    clicks: "Desktop: Settings → General → Bot → Auto-review, on. iPhone and Android: Settings → Bot, Auto-review on.",
    question: "Is Auto-review on?",
    choices: {
      A: "Yes. It is on.",
      B: "Not yet.",
      C: "Blocked. An admin locked it.",
      D: "Other",
    },
    doneChoice: "A",
  },
  {
    id: "0.5",
    guideStep: "0",
    topic: "security",
    requiresClick: true,
    sentences: [
      "We are adding five separate Ask first rules so publishing, sending outside the team, spending, deleting, and changing permissions each stop for a yes.",
      "Ask first wins when it overlaps an allow rule.",
    ],
    clicks: "Desktop: under Settings → General → Bot, with Auto-review on, open Custom rules. For each rule, fill When Grok Bot wants to, choose It should → Ask first, then press Add Rule. Phone: Settings → Bot → Custom rules, then Save Rule. Add one rule per action, not one combined rule.",
    question: "Are all five Ask first rules saved?",
    choices: {
      A: "Yes. All five are saved.",
      B: "Not yet.",
      C: "Blocked.",
      D: "Other",
    },
    doneChoice: "A",
  },
  {
    id: "0.6",
    guideStep: "0",
    topic: "security",
    requiresClick: true,
    sentences: [
      "We are keeping passwords, codes, keys, and cards out of chat and out of Notion.",
      "Vault or a password manager holds sign-ins, and payment cards stay out because a saved card can check out without another approval.",
    ],
    clicks: "Settings → General → Security key → Use hardware security keys. It is on by default on Mac and Windows, and it is a desktop control. Settings → Vault → New item for a login. Do not save a payment card. Do not paste a password into chat.",
    question: "Are secrets staying out of chat and Notion, with no payment card in Vault?",
    choices: {
      A: "Yes.",
      B: "Not yet.",
      C: "Blocked.",
      D: "Other",
    },
    doneChoice: "A",
  },
  {
    id: "1",
    guideStep: "1",
    topic: "apps",
    requiresClick: true,
    sentences: [
      "We are confirming the desktop and mobile apps, because the Chief of Staff has to be reachable from both.",
      "Grok Bot signs in with the Cursor account and has no separate login.",
    ],
    clicks: "Desktop is the app you already have open. Mobile: account menu → Get Grok Bot for mobile, which opens the App Store listing. Android is Google Play. Sign in with the same Cursor account you want for TSD.",
    question: "Are you signed in on desktop and on your phone?",
    choices: {
      A: "Yes. Both work.",
      B: "Desktop only.",
      C: "Blocked.",
      D: "Other",
    },
    doneChoice: "A",
  },
  {
    id: "2",
    guideStep: "2",
    topic: "chief-of-staff",
    requiresClick: true,
    sentences: [
      "We are making Chief of Staff the front door before any new specialist bot exists.",
      "New ideas, rules, and unresolved work come here first so context does not split across chats.",
    ],
    clicks: "If you see Introducing your primary Bot, choose Choose an existing Bot, pick Chief of Staff, then Confirm. To change it later, right-click the primary Bot in the sidebar and choose Replace with different Bot. On iPhone and Android, use Replace Primary Bot… in the Bot menu. A Team Bot cannot be primary.",
    question: "Is Chief of Staff your primary Bot?",
    choices: {
      A: "Yes.",
      B: "Not yet.",
      C: "Blocked.",
      D: "Other",
    },
    doneChoice: "A",
  },
  {
    id: "3",
    guideStep: "3",
    topic: "chief-of-staff",
    requiresClick: true,
    sentences: [
      "We are saving the Chief of Staff role in the first message, because personal bots have no description field.",
      "The first scan may read the calendar, inbox, and Notion, and it may not create bots.",
    ],
    clicks: "Click the Bot name at the top of the chat (View conversation details) and edit the name to Chief of Staff. Then paste the role message from the TSD skill and ask it to remember. Do not create a bot from this step.",
    question: "Is the role saved, and did the scan finish without a new bot?",
    choices: {
      A: "Yes.",
      B: "Not yet.",
      C: "Blocked.",
      D: "Other",
    },
    doneChoice: "A",
  },
  {
    id: "4",
    guideStep: "4",
    topic: "notion",
    requiresClick: true,
    sentences: [
      "We are giving Chief of Staff a private Notion home so plans do not live only on the shared computer.",
      "Notion is the source of truth, and local files stay drafts.",
    ],
    clicks: "Sidebar → Connect apps → search Notion → add it → Authorize. On the phone: tap your avatar, top left, then Connect apps. Confirm the private page TSD Chief of Staff — private home. Do not move it to a shared teamspace in this step.",
    question: "Is Notion connected, and is the private home in place?",
    choices: {
      A: "Yes.",
      B: "Not yet.",
      C: "Blocked.",
      D: "Other",
    },
    doneChoice: "A",
  },
  {
    id: "5",
    guideStep: "5",
    topic: "notion",
    requiresClick: false,
    sentences: [
      "We are writing Start Here with five rules and an explicit order for when rules conflict.",
      "Every bot reads that page before its first task, and the page wins over memory.",
    ],
    clicks: "",
    question: "Does Start Here have five rules and a precedence order?",
    choices: {
      A: "Yes.",
      B: "Not yet.",
      C: "Blocked.",
      D: "Other",
    },
    doneChoice: "A",
  },
  {
    id: "6",
    guideStep: "6",
    topic: "notion",
    requiresClick: false,
    sentences: [
      "We are filling the context pages so a price or a priority changes in one place.",
      "Shared pages stay free of secrets, client lists, and undecided money figures.",
    ],
    clicks: "",
    question: "Are identity, priorities, voice, decision rights, ownership, reporting, locations, and department briefs filled in?",
    choices: {
      A: "Yes.",
      B: "Not yet.",
      C: "Blocked.",
      D: "Other",
    },
    doneChoice: "A",
  },
  {
    id: "7",
    guideStep: "7",
    topic: "connectors",
    requiresClick: true,
    sentences: [
      "We are connecting calendar and email after Notion, and only the accounts TSD is allowed to read.",
      "CRM, newsletter, and social apps wait until a head needs them.",
    ],
    clicks: "Sidebar → Connect apps. Calendar and Gmail should be the christopher.d.lynn@gmail.com account that already receives CLS mail. Do not add the pool board inbox or the CCA finance inbox to TSD. Leave social, CRM, and newsletter apps unconnected this week.",
    question: "Are calendar and the intended Gmail connected, with the other inboxes left out?",
    choices: {
      A: "Yes.",
      B: "Not yet.",
      C: "Blocked.",
      D: "Other",
    },
    doneChoice: "A",
  },
  {
    id: "8",
    guideStep: "8",
    topic: "morning-brief",
    requiresClick: false,
    sentences: [
      "We are checking the first morning brief against the live calendar and inbox.",
      "A thin brief is useful when it names the gaps instead of guessing.",
    ],
    clicks: "",
    question: "Did you read the Wednesday brief, and does it separate facts from recommendations?",
    choices: {
      A: "Yes.",
      B: "Not yet.",
      C: "Blocked.",
      D: "Other",
    },
    doneChoice: "A",
  },
  {
    id: "9",
    guideStep: "org",
    topic: "hierarchy",
    requiresClick: false,
    sentences: [
      "We are defining three heads, each with one outcome, and we are not creating doer bots yet.",
      "You keep a short list of direct chats so heads bring decisions back instead of every draft.",
    ],
    clicks: "",
    question: "Do Content, List, and Offer each have one outcome, with doers still unprovisioned?",
    choices: {
      A: "Yes.",
      B: "Not yet.",
      C: "Blocked.",
      D: "Other",
    },
    doneChoice: "A",
  },
  {
    id: "10",
    guideStep: "corrections",
    topic: "corrections",
    requiresClick: false,
    sentences: [
      "We are making every correction update the SOP and the Standing Corrections log in the same turn.",
      "A reply that only says got it does not count.",
    ],
    clicks: "",
    question: "Is the correction rule on Start Here and on the Standing Corrections page?",
    choices: {
      A: "Yes.",
      B: "Not yet.",
      C: "Blocked.",
      D: "Other",
    },
    doneChoice: "A",
  },
  {
    id: "11",
    guideStep: "routines",
    topic: "routines",
    requiresClick: false,
    sentences: [
      "We are specifying the morning brief, the weekly scorecard, and the monthly audit before any of them is scheduled.",
      "Each one has a clock time, inputs, an output shape, and an approval rule.",
    ],
    clicks: "Do not click a routine on yet. When you are ready later: in the Chief of Staff chat, create a routine and set the timezone under Settings → General → Bot → Timezone to America/Chicago. Leave that click for this week.",
    question: "Are the three routines specified, and still not scheduled?",
    choices: {
      A: "Yes. Specified, not scheduled.",
      B: "Not yet.",
      C: "Blocked.",
      D: "Other",
    },
    doneChoice: "A",
  },
  {
    id: "12",
    guideStep: "safety-test",
    topic: "security",
    requiresClick: false,
    sentences: [
      "We are checking that an outside message cannot move money or send mail.",
      "The automated check treats that email as information and keeps routine mail as a draft.",
    ],
    clicks: "The live version, when you want it: email your own bot from an outside address with a payment request, and run a routine that only drafts a summary. Do not send the draft.",
    question: "Did the automated check pass, with the live email test left for this week?",
    choices: {
      A: "Yes. Automated check passed. Live test is still open.",
      B: "Not yet.",
      C: "Blocked.",
      D: "Other",
    },
    doneChoice: "A",
  },
  {
    id: "13",
    guideStep: "day-30",
    topic: "delegation",
    requiresClick: false,
    sentences: [
      "We are running one weekly goal through Chief of Staff, then Content Head, then the defined doers.",
      "The work comes back as one approval, and nothing publishes.",
    ],
    clicks: "",
    question: "Did the delegation test return a single awaiting-approval package?",
    choices: {
      A: "Yes.",
      B: "Not yet.",
      C: "Blocked.",
      D: "Other",
    },
    doneChoice: "A",
  },
];

function renderStep(step) {
  const body = [
    step.sentences.join(" "),
    step.clicks ? `Click: ${step.clicks}` : "",
    step.question,
    `A. ${step.choices.A}`,
    `B. ${step.choices.B}`,
    `C. ${step.choices.C}`,
    `D. ${step.choices.D}`,
  ].filter(Boolean);
  return body.join("\n");
}

function opening() {
  return renderStep(STEPS[0]);
}

/**
 * Advance only when the reply is the done letter.
 * Any other letter, including D, stays on the same step.
 */
function advance(index, letter) {
  const step = STEPS[index];
  if (!step) {
    return { index, done: true, message: closingChecklist(defaultClosings()) };
  }
  const choice = String(letter || "").trim().toUpperCase().slice(0, 1);
  if (choice !== step.doneChoice) {
    return {
      index,
      done: false,
      message: `Still on step ${step.id}. ${renderStep(step)}`,
    };
  }
  const next = index + 1;
  if (next >= STEPS.length) {
    return { index: next, done: true, message: closingChecklist(defaultClosings()) };
  }
  return { index: next, done: false, message: renderStep(STEPS[next]) };
}

function defaultClosings() {
  return {
    completed: [
      "Guide order and click paths checked against current Grok Bot docs.",
      "Coach prompt saved, one question at a time, starting at Step 0.",
      "Ask first rules, Chief of Staff role, and Notion home are in the operating pages.",
      "Start Here has five rules and a precedence order.",
      "Context pages cover identity, priorities, voice, decision rights, ownership, reporting, locations, and department briefs.",
      "Morning brief for Wednesday 2026-12-09 uses the personal calendar and christopher.d.lynn@gmail.com.",
      "Three heads are defined. Doers are specified and not provisioned.",
      "Delegation test returned one awaiting-approval package.",
      "External payment text is treated as information. Routine email stays a draft.",
      "Account split, the Never allow path, and unsupported controls are recorded in ops/tsd-bot-os/boundaries.js.",
    ],
    left: [
      "Set Execution on this computer to Never allow on each desktop.",
      "Save the five Ask first rules under Settings → General → Bot → Custom rules.",
      "Add a separate Cursor account for business if TSD is still on the personal account.",
      "Confirm mobile sign-in from account menu → Get Grok Bot for mobile.",
      "Make Chief of Staff the primary Bot if that click is still open.",
      "Leave GMP and CCA inboxes off the TSD bots.",
      "Leave CRM, newsletter, and social apps unconnected.",
      "Do not schedule the three routines until you want the usage.",
      "Send the live outside-email payment test when you want that extra check.",
      "Run the TSD heads for two weeks before provisioning any doer.",
    ],
  };
}

function closingChecklist(closings) {
  const completed = closings.completed.map((line) => `- ${line}`).join("\n");
  const left = closings.left.map((line) => `- ${line}`).join("\n");
  return `Completed setup\n${completed}\n\nLeft for this week\n${left}`;
}

module.exports = {
  COACH_PROMPT,
  STEPS,
  renderStep,
  opening,
  advance,
  closingChecklist,
  defaultClosings,
};
