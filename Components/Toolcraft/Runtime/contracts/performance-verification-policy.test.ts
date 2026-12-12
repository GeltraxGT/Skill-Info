import { describe, expect, it } from "vitest";

import { TOOLCRAFT_RUNTIME_COMPONENT_CONTRACTS } from "./component-contracts.runtime";
import { getToolcraftDecisionRule } from "./decision-contracts";
import {
  TOOLCRAFT_PERFORMANCE_VERIFICATION_POLICY,
  TOOLCRAFT_PERFORMANCE_VERIFICATION_LIFECYCLE,
  TOOLCRAFT_PERFORMANCE_VERIFICATION_POLICY_TEXT,
} from "./performance-verification-policy";

describe("Toolcraft canonical performance verification policy", () => {
  it("is consumed verbatim by component and decision contract surfaces", () => {
    const componentRules =
      TOOLCRAFT_RUNTIME_COMPONENT_CONTRACTS.performanceAcceptance.aiUsageRules;
    const decisionRule = getToolcraftDecisionRule("performance-coverage-levels");

    expect(componentRules).toContain(
      TOOLCRAFT_PERFORMANCE_VERIFICATION_POLICY_TEXT,
    );
    expect(decisionRule?.desiredBehavior).toContain(
      TOOLCRAFT_PERFORMANCE_VERIFICATION_POLICY_TEXT,
    );
  });

  it("keeps request-driven performance work bounded to targeted iterations", () => {
    expect(TOOLCRAFT_PERFORMANCE_VERIFICATION_POLICY).toEqual({
      agentBrowser:
        "Agent-controlled browser checks are limited to diagnosis and targeted visual investigation; they do not mint durable performance baselines or receipts.",
      complaintRouting:
        "Performance authority and path localization are separate decisions. Classifier output establishes complaint authority only and never path localization. A localized complaint lets the agent select canonical affected paths and run one targeted iteration without asking the user. An ambiguous or unresolved localization requires one user-facing clarification naming visible operations and offering targeted diagnosis or a complete review; never ask the user for internal path ids. Regardless of whether the classifier returned high-confidence performance-iteration or needs-agent-judgment, unresolved localization creates neither performance-iteration intent nor canonical path authority. A broad or honestly unlocalizable problem may justify recommending the complete review immediately, but only the user's explicit request or acceptance authorizes it. A direct request for a complete review runs the full audit without another clarification.",
      deliveryBatch:
        "Run complete protected functional proof once for the first product version. Later ordinary edits are focused development work and never create another aggregate delivery boundary.",
      deliveryCommand:
        "Use pnpm verify:delivery for the first complete product proof or one exact request-authorized performance iteration. On a proven product without new performance authority it exits before inventory, tests, build, browser work, or checkpoint writes.",
      demandOnlyPerformance:
        "Only exact request authority can create a performance-iteration plan and run measured targeted performance. Changed files, verification tier, ownership classification, affected pass or path ids, and touched subsystems never authorize measured performance.",
      functionalChangeEvidence:
        "After first delivery, renderer, canvas, animation, export, timeline, layers, canvas.renderScale, bug fixes, and control changes use only focused evidence for the functionality being edited. Those changes never authorize an aggregate functional gate or measured performance.",
      fullAuditDiscovery:
        "The complete performance matrix remains outside conversational delivery. Complaints, repetition, tier, filename, and touched subsystem never launch it automatically. After two consecutive compatible protected performance iterations, the agent must offer a slower complete audit if the user remains unsatisfied; a demonstrably broad or unlocalizable cross-system problem may justify the same offer earlier. An explicit natural-language request for the complete audit, or explicit acceptance of the agent's offer, authorizes the agent acting as operator to run pnpm verify:perf; the user does not need to know the command name. After the audit, repair and rerun failed paths with focused checks, then run the complete matrix only once at the requested certification boundary.",
      performanceIterationDelivery:
        "The runtime request classifier is a tri-state guard, not a replacement for AI semantic judgment: high-confidence runtime complaints, responsiveness optimization, or excessive CPU, GPU, memory, or resource use classify as performance-iteration; high-confidence product motion, speed, freeze, terminology, or locally negated complaint commands classify as ordinary-product-work; ambiguous or unrecognized wording classifies as needs-agent-judgment and the AI decides from the actual user request. Ordinary work is rejected only for a high-confidence performance iteration. Every performance-iteration worklog intent quotes a nontrivial exact raw substring of Request; whitespace and Unicode code units must match before normalized tri-state classification. Invented, whitespace-collapsed, NFKC-equivalent, or mismatched evidence is rejected; high-confidence ordinary evidence is rejected; exact high-confidence performance-iteration evidence, or needs-agent-judgment evidence after semantic resolution, is accepted under agent ownership. Classifier output establishes complaint authority only and never path localization. Each performance iteration requires an exact reachable development fixture and fails with a configuration error instead of falling back to maximum. Only a localized complaint or a post-clarification targeted choice creates performance-iteration intent and one bounded iteration over exact canonical affected paths. Regardless of whether the classifier returned high-confidence performance-iteration or needs-agent-judgment, unresolved localization creates neither performance-iteration intent nor canonical path authority. Each repeated localized request may create one new bounded targeted iteration over its affected paths; repetition alone never expands scope or selects the complete performance matrix, creates or refreshes a durable baseline, or grants full-performance certification authority.",
      functionalInitialDelivery:
        'A functional delivery plan with basis "initial" runs complete functional proof and no measured performance. It preserves any independent full-performance baseline and cannot claim targeted or full performance evidence.',
      focusedLaterEdits:
        "A proven product has no later functional delivery plan. Ordinary edits run only feature-focused tests or browser inspection chosen from the edited behavior; commit, push, deploy, and preview do not authorize aggregate proof.",
      renderScaleFidelity:
        'canvas.renderScale is visible functional fidelity. Raster products declare typed renderScaleCoverage "selected-backing-pixels" for interaction and steady, plus playback when timeline is enabled, and prove real canvas backing pixels in every declared state. Every measured path in a render-scale-enabled raster product proves actual CSS × devicePixelRatio × 2 backing after each measured phase. Never downsample, stretch a lower-resolution backing canvas, blur output, or clamp the selected render scale to pass a performance budget.',
    });
    expect(TOOLCRAFT_PERFORMANCE_VERIFICATION_LIFECYCLE).toEqual({
      delivery: {
        command: "verify:delivery",
        modes: ["initial-functional", "performance-iteration"],
        selectors: "initial-complete-or-authority-exact",
      },
      fullPerformance: {
        command: "verify:perf",
        authority: "explicit-user-request-or-accepted-offer",
      },
    });
    expect(TOOLCRAFT_PERFORMANCE_VERIFICATION_POLICY_TEXT).toMatch(
      /complete protected functional proof once for the first product version/i,
    );
    expect(TOOLCRAFT_PERFORMANCE_VERIFICATION_POLICY_TEXT).toMatch(
      /verify:delivery/i,
    );
    expect(TOOLCRAFT_PERFORMANCE_VERIFICATION_POLICY_TEXT).toMatch(
      /proven product without new performance authority it exits before inventory, tests, build, browser work, or checkpoint writes/i,
    );
    expect(TOOLCRAFT_PERFORMANCE_VERIFICATION_POLICY_TEXT).toMatch(
      /functional delivery plan with basis "initial"[\s\S]*complete functional proof[\s\S]*no measured performance/i,
    );
    expect(TOOLCRAFT_PERFORMANCE_VERIFICATION_POLICY_TEXT).toMatch(
      /proven product has no later functional delivery plan/i,
    );
    expect(TOOLCRAFT_PERFORMANCE_VERIFICATION_POLICY_TEXT).toMatch(
      /only exact request authority can create a performance-iteration plan and run measured targeted performance/i,
    );
    expect(TOOLCRAFT_PERFORMANCE_VERIFICATION_POLICY_TEXT).toMatch(
      /ordinary edits run only feature-focused tests or browser inspection[\s\S]*commit, push, deploy, and preview do not authorize aggregate proof/i,
    );
    expect(TOOLCRAFT_PERFORMANCE_VERIFICATION_POLICY_TEXT).toMatch(
      /tri-state guard, not a replacement for AI semantic judgment/i,
    );
    expect(TOOLCRAFT_PERFORMANCE_VERIFICATION_POLICY_TEXT).toMatch(
      /CPU, GPU, memory, or resource use/i,
    );
    expect(TOOLCRAFT_PERFORMANCE_VERIFICATION_POLICY_TEXT).toMatch(
      /ambiguous or unrecognized wording classifies as needs-agent-judgment/i,
    );
    expect(TOOLCRAFT_PERFORMANCE_VERIFICATION_POLICY_TEXT).toMatch(
      /exact high-confidence performance-iteration evidence, or needs-agent-judgment evidence after semantic resolution, is accepted under agent ownership/i,
    );
    expect(TOOLCRAFT_PERFORMANCE_VERIFICATION_POLICY_TEXT).toMatch(
      /whitespace and Unicode code units must match/i,
    );
    expect(TOOLCRAFT_PERFORMANCE_VERIFICATION_POLICY_TEXT).toMatch(
      /performance iteration requires an exact reachable development fixture/i,
    );
    expect(TOOLCRAFT_PERFORMANCE_VERIFICATION_POLICY_TEXT).toMatch(
      /only a localized complaint or a post-clarification targeted choice creates performance-iteration intent and one bounded iteration over exact canonical affected paths/iu,
    );
    expect(TOOLCRAFT_PERFORMANCE_VERIFICATION_POLICY_TEXT).toMatch(
      /regardless of whether the classifier returned high-confidence performance-iteration or needs-agent-judgment, unresolved localization creates neither performance-iteration intent nor canonical path authority/iu,
    );
    expect(TOOLCRAFT_PERFORMANCE_VERIFICATION_POLICY_TEXT).toMatch(
      /each repeated localized request may create one new bounded targeted iteration/iu,
    );
    expect(TOOLCRAFT_PERFORMANCE_VERIFICATION_POLICY_TEXT).not.toMatch(
      /one complaint maps to one exact authority-selected targeted performance iteration/iu,
    );
    expect(TOOLCRAFT_PERFORMANCE_VERIFICATION_POLICY_TEXT).not.toMatch(
      /direct and repeated performance complaints each start one bounded targeted iteration/iu,
    );
    expect(TOOLCRAFT_PERFORMANCE_VERIFICATION_POLICY_TEXT).toMatch(
      /localized complaint[\s\S]*without asking the user/iu,
    );
    expect(TOOLCRAFT_PERFORMANCE_VERIFICATION_POLICY_TEXT).toMatch(
      /ambiguous or unresolved localization[\s\S]*one user-facing clarification[\s\S]*targeted diagnosis or a complete review/iu,
    );
    expect(TOOLCRAFT_PERFORMANCE_VERIFICATION_POLICY_TEXT).toMatch(
      /direct request for a complete review[\s\S]*without another clarification/iu,
    );
    expect(TOOLCRAFT_PERFORMANCE_VERIFICATION_POLICY_TEXT).toMatch(
      /repetition alone never expands scope or selects the complete performance matrix/i,
    );
    expect(TOOLCRAFT_PERFORMANCE_VERIFICATION_POLICY_TEXT).toMatch(
      /two consecutive compatible protected performance iterations[\s\S]*must offer/i,
    );
    expect(TOOLCRAFT_PERFORMANCE_VERIFICATION_POLICY_TEXT).toMatch(
      /explicit natural-language request[\s\S]*acceptance[\s\S]*authorizes[\s\S]*pnpm verify:perf/i,
    );
    expect(TOOLCRAFT_PERFORMANCE_VERIFICATION_POLICY_TEXT).toMatch(
      /user does not need to know the command name/i,
    );
    expect(TOOLCRAFT_PERFORMANCE_VERIFICATION_POLICY_TEXT).toMatch(
      /run the complete matrix only once at the requested certification boundary/i,
    );
    expect(TOOLCRAFT_PERFORMANCE_VERIFICATION_POLICY_TEXT).toMatch(
      /after first delivery, renderer, canvas,[\s\S]*canvas\.renderScale[\s\S]*focused evidence[\s\S]*never authorize an aggregate functional gate or measured performance/i,
    );
    expect(TOOLCRAFT_PERFORMANCE_VERIFICATION_POLICY_TEXT).toMatch(
      /typed renderScaleCoverage "selected-backing-pixels" for interaction and steady, plus playback when timeline is enabled/i,
    );
    expect(TOOLCRAFT_PERFORMANCE_VERIFICATION_POLICY_TEXT).toMatch(
      /every measured path[\s\S]*devicePixelRatio × 2[\s\S]*each measured phase/iu,
    );
    expect(TOOLCRAFT_PERFORMANCE_VERIFICATION_POLICY_TEXT).toMatch(
      /never downsample[\s\S]*clamp the selected render scale to pass a performance budget/i,
    );
  });

  it.each([
    {
      axis: "high-confidence but unlocalized complaint",
      expected:
        /classifier output establishes complaint authority only and never path localization[\s\S]*regardless of whether the classifier returned high-confidence performance-iteration[\s\S]*unresolved localization creates neither performance-iteration intent nor canonical path authority/iu,
    },
    {
      axis: "localized complaint",
      expected:
        /localized complaint[\s\S]*one targeted iteration without asking the user/iu,
    },
    {
      axis: "needs-agent-judgment with unresolved localization",
      expected:
        /regardless of whether the classifier returned[\s\S]*needs-agent-judgment[\s\S]*unresolved localization creates neither performance-iteration intent nor canonical path authority/iu,
    },
    {
      axis: "post-clarification targeted choice",
      expected:
        /post-clarification targeted choice creates performance-iteration intent and one bounded iteration over exact canonical affected paths/iu,
    },
  ])("routes $axis without coupling authority to localization", ({ expected }) => {
    const canonicalRoutingPolicy = [
      TOOLCRAFT_PERFORMANCE_VERIFICATION_POLICY.complaintRouting,
      TOOLCRAFT_PERFORMANCE_VERIFICATION_POLICY.performanceIterationDelivery,
    ].join(" ");

    expect(canonicalRoutingPolicy).toMatch(expected);
  });
});
