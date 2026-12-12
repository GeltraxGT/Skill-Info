import { describe, it, expect } from "vitest";
import { actionBinding } from "../../../src/core/helpers/action-helpers";
import type { ActionConfirm } from "../../../src/core/types";

describe("actionBinding", () => {
  describe("simple", () => {
    it("creates binding with just action name", () => {
      expect(actionBinding.simple("submit")).toEqual({ action: "submit" });
    });

    it("creates binding with params", () => {
      expect(actionBinding.simple("submit", { id: 1 })).toEqual({
        action: "submit",
        params: { id: 1 },
      });
    });
  });

  describe("withConfirm", () => {
    it("includes confirm object", () => {
      const result = actionBinding.withConfirm("delete", { title: "Sure?" });
      expect(result).toEqual({
        action: "delete",
        confirm: { title: "Sure?" },
      });
    });

    it("includes confirm and params", () => {
      const result = actionBinding.withConfirm(
        "delete",
        { title: "Sure?", message: "This cannot be undone" },
        { id: "123" },
      );
      expect(result.action).toBe("delete");
      expect(result.confirm?.title).toBe("Sure?");
      expect(result.confirm?.message).toBe("This cannot be undone");
      expect(result.params).toEqual({ id: "123" });
    });
  });

  describe("withSuccess", () => {
    it("includes onSuccess with navigate", () => {
      const result = actionBinding.withSuccess("save", { navigate: "/done" });
      expect(result).toEqual({
        action: "save",
        onSuccess: { navigate: "/done" },
      });
    });

    it("includes onSuccess with params", () => {
      const result = actionBinding.withSuccess(
        "save",
        { navigate: "/done" },
        { formId: "main" },
      );
      expect(result.params).toEqual({ formId: "main" });
    });
  });

  describe("withError", () => {
    it("includes onError", () => {
      const result = actionBinding.withError("save", {
        set: { "/error": "$error.message" },
      });
      expect(result).toEqual({
        action: "save",
        onError: { set: { "/error": "$error.message" } },
      });
    });
  });

  describe("setState", () => {
    it("creates setState binding", () => {
      expect(actionBinding.setState("/count", 0)).toEqual({
        action: "setState",
        params: { path: "/count", value: 0 },
      });
    });
  });

  describe("pushState", () => {
    it("creates pushState binding", () => {
      expect(actionBinding.pushState("/items", { id: "1" })).toEqual({
        action: "pushState",
        params: { path: "/items", value: { id: "1" } },
      });
    });
  });

  describe("removeState", () => {
    it("creates removeState binding", () => {
      expect(actionBinding.removeState("/items", 2)).toEqual({
        action: "removeState",
        params: { path: "/items", index: 2 },
      });
    });
  });

  describe("toggleState", () => {
    it("creates toggleState binding", () => {
      expect(actionBinding.toggleState("/dark")).toEqual({
        action: "toggleState",
        params: { path: "/dark" },
      });
    });
  });

  describe("destructive", () => {
    it("returns correct shape with variant destructive", () => {
      const result = actionBinding.destructive("delete", { title: "Delete?" });
      expect(result).toEqual({
        action: "delete",
        confirm: { title: "Delete?", variant: "destructive" },
      });
    });

    it("includes params when provided", () => {
      const result = actionBinding.destructive(
        "deleteItem",
        { title: "Delete?", message: "This cannot be undone" },
        { id: "123" },
      );
      expect(result).toEqual({
        action: "deleteItem",
        confirm: {
          title: "Delete?",
          message: "This cannot be undone",
          variant: "destructive",
        },
        params: { id: "123" },
      });
    });

    it("omits params key when params not provided", () => {
      const result = actionBinding.destructive("remove", { title: "Remove?" });
      expect(result).not.toHaveProperty("params");
    });

    it("passes through all confirm options except variant", () => {
      const result = actionBinding.destructive("delete", {
        title: "Delete?",
        message: "Gone forever",
        confirmLabel: "Yes, delete",
        cancelLabel: "Keep it",
      });
      expect(result.confirm).toEqual({
        title: "Delete?",
        message: "Gone forever",
        confirmLabel: "Yes, delete",
        cancelLabel: "Keep it",
        variant: "destructive",
      });
    });
  });

  describe("ActionConfirm variant field", () => {
    it("accepts variant destructive in the type", () => {
      const confirm: ActionConfirm = {
        title: "Delete?",
        variant: "destructive",
      };
      expect(confirm.variant).toBe("destructive");
    });

    it("is backward compatible without variant", () => {
      const confirm: ActionConfirm = { title: "Are you sure?" };
      expect(confirm.variant).toBeUndefined();
      expect("variant" in confirm).toBe(false);
    });
  });

  describe("navigate", () => {
    it("creates navigate binding", () => {
      expect(actionBinding.navigate("/home")).toEqual({
        action: "navigate",
        params: { url: "/home" },
      });
    });
  });
});
