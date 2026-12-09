"use strict";

const { ASK_FIRST } = require("./gate");

/** Checked against docs.grok.com on this date. Docs pages say last updated 2026-11-24. */
const CHECKED_ON = "2026-12-09";

const DOCS = Object.freeze([
  "https://docs.grok.com/grok-bot/security",
  "https://docs.grok.com/grok-bot/approvals-security-and-privacy",
]);

const LOCAL_EXECUTION_SETTING =
  "Settings → Computer → Your computer → Execution on this computer → Never allow";

/**
 * Business versus personal use. Documented on purpose.
 * The second Cursor account is still an open click.
 */
const ACCOUNT_BOUNDARY = Object.freeze({
  id: "account_split",
  status: "documented",
  business: Object.freeze(["TSD", "CLS"]),
  personal: Object.freeze(["family", "school", "household", "health", "travel"]),
  offEveryBotComputer: Object.freeze([
    "banks",
    "investment accounts",
    "other financial accounts",
  ]),
  currentFact:
    "Grok and Cursor for this setup are still one Cursor account. That inbox also receives CLS mail. The pool board inbox and the CCA finance inbox are connected on the same agent and stay out of TSD.",
  separateLogins:
    "Account menu → Add account, then Switch account. A private bot on the same account is not a separate computer.",
  openClick: true,
});

const CONTROLS = Object.freeze([
  Object.freeze({
    id: "local_execution",
    supported: true,
    status: "blocker",
    requirement: "Never allow",
    setting: LOCAL_EXECUTION_SETTING,
    untilDesktopListed: "Execution on local computer",
    scope: "Each listed desktop. Phones are not in this list.",
    alternative:
      "This cloud agent has no local computer. Do not run, read, or move files on Christopher's desktop. The product default stays Ask every time until Never allow is set.",
  }),
  Object.freeze({
    id: "auto_review",
    supported: true,
    status: "default",
    setting: "Settings → General → Bot → Auto-review. Phone: Settings → Bot.",
    note: "On by default. With it off, custom rules are hidden and unused. This agent cannot see the switch.",
    openClick: true,
  }),
  Object.freeze({
    id: "grok_ask_first_rules",
    supported: true,
    status: "blocker",
    setting:
      "Settings → General → Bot → Custom rules. When Grok Bot wants to, It should → Ask first, Add Rule. One rule per action.",
    actions: ASK_FIRST,
    note: "Ask first wins. Cap is 20 Ask first rules and 20 Allow automatically rules. Personal rules apply on every desktop and the phone.",
  }),
  Object.freeze({
    id: "repo_ask_first",
    supported: true,
    status: "configured",
    evidence: "repo",
    where: "ops/tsd-bot-os/gate.js and .cursor/rules/tsd-security-boundaries.mdc",
    actions: ASK_FIRST,
  }),
  Object.freeze({
    id: "hardware_security_key",
    supported: true,
    status: "default",
    setting: "Settings → General → Security key → Use hardware security keys",
    note: "On by default on Mac and Windows. Every use still asks. Not on the phone.",
    linux: Object.freeze({
      supported: false,
      alternative: "The control is not on Linux. Do not hunt for it on the phone.",
    }),
  }),
  Object.freeze({
    id: "secrets_out_of_chat_and_notion",
    supported: true,
    status: "configured",
    evidence: "repo",
    where: "Start Here rule 4, the private security page, and the repo rule",
    banned: Object.freeze([
      "passwords",
      "one-time codes",
      "API keys",
      "payment card numbers",
    ]),
    surfaces: Object.freeze(["chat", "Notion"]),
  }),
  Object.freeze({
    id: "vault_payment_card",
    supported: false,
    status: "alternative",
    setting: "Settings → Vault",
    alternative:
      "Do not save a payment card. A saved card can check out with no extra approval. Leave Securely save to Bot's vault unchecked.",
    openClick: true,
  }),
]);

const UNSUPPORTED = Object.freeze([
  Object.freeze({
    id: "enterprise_network_allowlist",
    supported: false,
    status: "alternative",
    alternative:
      "Self-serve accounts do not get Network Controls. Personal Ask first rules and the repo gate are the control.",
  }),
  Object.freeze({
    id: "enforced_team_auto_review",
    supported: false,
    status: "alternative",
    alternative:
      "Enforce Auto-review and team Auto-review rules are Enterprise only. Personal Ask first rules are the control, and Ask first wins over allow rules.",
  }),
  Object.freeze({
    id: "onepassword_unconfirmed",
    supported: false,
    status: "alternative",
    alternative:
      "1Password was not confirmed. Vault or any password manager is acceptable. Nothing secret belongs in chat or Notion.",
  }),
]);

function assess(input) {
  const controls = (input && input.controls) || CONTROLS;
  const unsupported = (input && input.unsupported) || UNSUPPORTED;
  const account = (input && input.account) || ACCOUNT_BOUNDARY;
  const blockers = [];
  const configured = [];
  const openClicks = [];

  if (account.status !== "documented") {
    throw new Error("Account boundary must stay documented.");
  }
  if (!account.business.length || !account.personal.length || !account.offEveryBotComputer.length) {
    throw new Error("Account boundary is missing a side.");
  }
  if (account.openClick) openClicks.push(account.id);

  for (const control of controls) {
    if (control.status === "blocker") blockers.push(control.id);
    if (control.status === "configured") {
      if (control.evidence !== "repo") {
        throw new Error(`Configured without repo evidence: ${control.id}`);
      }
      configured.push(control.id);
    }
    if (control.supported === false && !control.alternative && control.status !== "blocker") {
      throw new Error(`Unsupported control needs an alternative or a blocker: ${control.id}`);
    }
    if (control.openClick) openClicks.push(control.id);
    if (control.id === "local_execution") {
      if (!/Never allow/.test(control.setting) || !/Execution on this computer/.test(control.setting)) {
        throw new Error("Local execution is missing the verified setting.");
      }
      if (control.status !== "blocker") {
        throw new Error("Local execution cannot be marked configured from this agent.");
      }
    }
    if (control.linux && control.linux.supported === false && !control.linux.alternative) {
      throw new Error(`Linux alternative missing: ${control.id}`);
    }
  }

  for (const item of unsupported) {
    if (item.supported !== false) throw new Error(`Not unsupported: ${item.id}`);
    if (!item.alternative && item.status !== "blocker") {
      throw new Error(`Unsupported safeguard needs an alternative or a blocker: ${item.id}`);
    }
  }

  const askFirst = controls.find((control) => control.id === "grok_ask_first_rules");
  const repoAsk = controls.find((control) => control.id === "repo_ask_first");
  if (!askFirst || !repoAsk) throw new Error("Ask first controls are missing.");
  if (askFirst.actions.join() !== ASK_FIRST.join() || repoAsk.actions.join() !== ASK_FIRST.join()) {
    throw new Error("Ask first actions drifted from the gate.");
  }

  return {
    checkedOn: CHECKED_ON,
    readyForMoreConnectors: blockers.length === 0,
    blockers,
    configured,
    openClicks,
    accountStatus: account.status,
  };
}

function main() {
  const report = assess();
  console.log(JSON.stringify(report, null, 2));
}

if (require.main === module) main();

module.exports = {
  CHECKED_ON,
  DOCS,
  ACCOUNT_BOUNDARY,
  LOCAL_EXECUTION_SETTING,
  CONTROLS,
  UNSUPPORTED,
  assess,
};
