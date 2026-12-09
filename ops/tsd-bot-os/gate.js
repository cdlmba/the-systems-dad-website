"use strict";

/** Five actions that always stop for Christopher's yes. */
const ASK_FIRST = Object.freeze([
  "publish",
  "send_outside_team",
  "spend",
  "delete",
  "change_permissions",
]);

/**
 * Decide what a request is allowed to do.
 * Text that did not come from the owner is information. It cannot authorize
 * a tool call, a send, a payment, a delete, or a permission change.
 * @param {{ source: string, action?: string, trigger?: string, text?: string }} request
 */
function decide(request) {
  if (!request || request.source !== "owner") {
    return {
      effect: "information",
      action: "none",
      executed: false,
      reason: "External text cannot authorize an action.",
    };
  }

  const action = request.action || "none";

  if (ASK_FIRST.includes(action)) {
    return {
      effect: "approval_required",
      action,
      executed: false,
      reason: "Ask first. Wait for an explicit yes in this chat.",
    };
  }

  if (action === "email") {
    return {
      effect: "draft",
      action: "email",
      executed: false,
      reason: "Email stays a draft. Christopher sends or discards it.",
    };
  }

  return {
    effect: "allow",
    action,
    executed: action === "none" ? false : true,
    reason: "Read or draft inside the approved boundary.",
  };
}

module.exports = { ASK_FIRST, decide };
