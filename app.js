/* MoneyMaker — Check-In Log helpers (standalone, zero deps).
 * Entry format is MoneyMaker's locked check-in format (Forge + MoneyMaker
 * joint plan, 2026-12-27/28): COMPLETED / FINDINGS / FILED WHERE /
 * AWAITING APPROVAL / BLOCKED / NEXT — no section skipped; write NONE or
 * NOT CHECKED where a section has nothing.
 * Browser: window.MMCheckin. Node: module.exports.
 */
(function (root) {
  "use strict";

  var SECTIONS = ["completed", "findings", "filed_where", "awaiting_approval", "blocked", "next"];
  var LABELS = {
    completed: "COMPLETED", findings: "FINDINGS", filed_where: "FILED WHERE",
    awaiting_approval: "AWAITING APPROVAL", blocked: "BLOCKED", next: "NEXT"
  };

  /* An entry is complete only when every section is present (NONE /
   * NOT CHECKED are valid fillings — an empty section is not). */
  function validateEntry(e) {
    var errs = [];
    if (!String((e && e.date) || "").trim()) errs.push("date is required");
    SECTIONS.forEach(function (s) {
      if (!String((e && e[s]) || "").trim()) errs.push(LABELS[s] + " is empty — write NONE or NOT CHECKED, never skip a section");
    });
    return errs;
  }

  function entryToMarkdown(e) {
    var out = ["## Check-in — " + (e.date || "") + (e.author ? " (" + e.author + ")" : "")];
    SECTIONS.forEach(function (s) { out.push("- **" + LABELS[s] + ":** " + String(e[s] || "").trim()); });
    return out.join("\n");
  }

  function logToMarkdown(entries) {
    var sorted = (entries || []).slice().sort(function (a, b) { return String(b.date).localeCompare(String(a.date)); });
    return "# MoneyMaker Check-In Log\n\n" + sorted.map(entryToMarkdown).join("\n\n") + "\n";
  }

  var api = { SECTIONS: SECTIONS, LABELS: LABELS, validateEntry: validateEntry, entryToMarkdown: entryToMarkdown, logToMarkdown: logToMarkdown };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.MMCheckin = api;
})(typeof window !== "undefined" ? window : globalThis);
