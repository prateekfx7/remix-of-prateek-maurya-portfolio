import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { act, renderHook } from "@testing-library/react";
import { reducer, useToast, toast } from "./use-toast";

type State = { toasts: Array<{ id: string; open?: boolean; title?: string }> };

const baseToast = (id: string, extra: Record<string, unknown> = {}) => ({
  id,
  open: true,
  ...extra,
});

describe("use-toast reducer", () => {
  it("ADD_TOAST prepends the toast and enforces the TOAST_LIMIT of 1", () => {
    const state: State = { toasts: [baseToast("1")] };
    const next = reducer(state, {
      type: "ADD_TOAST",
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      toast: baseToast("2") as any,
    });
    expect(next.toasts).toHaveLength(1);
    expect(next.toasts[0].id).toBe("2");
  });

  it("UPDATE_TOAST merges fields for the matching toast only", () => {
    const state: State = {
      toasts: [baseToast("1", { title: "old" }), baseToast("2", { title: "keep" })],
    };
    const next = reducer(state, {
      type: "UPDATE_TOAST",
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      toast: { id: "1", title: "new" } as any,
    });
    expect(next.toasts.find((t) => t.id === "1")?.title).toBe("new");
    expect(next.toasts.find((t) => t.id === "2")?.title).toBe("keep");
  });

  it("DISMISS_TOAST closes only the targeted toast", () => {
    const state: State = { toasts: [baseToast("1"), baseToast("2")] };
    const next = reducer(state, { type: "DISMISS_TOAST", toastId: "1" });
    expect(next.toasts.find((t) => t.id === "1")?.open).toBe(false);
    expect(next.toasts.find((t) => t.id === "2")?.open).toBe(true);
  });

  it("DISMISS_TOAST without an id closes all toasts", () => {
    const state: State = { toasts: [baseToast("1"), baseToast("2")] };
    const next = reducer(state, { type: "DISMISS_TOAST" });
    expect(next.toasts.every((t) => t.open === false)).toBe(true);
  });

  it("REMOVE_TOAST removes the targeted toast", () => {
    const state: State = { toasts: [baseToast("1"), baseToast("2")] };
    const next = reducer(state, { type: "REMOVE_TOAST", toastId: "1" });
    expect(next.toasts.map((t) => t.id)).toEqual(["2"]);
  });

  it("REMOVE_TOAST without an id clears all toasts", () => {
    const state: State = { toasts: [baseToast("1"), baseToast("2")] };
    const next = reducer(state, { type: "REMOVE_TOAST" });
    expect(next.toasts).toEqual([]);
  });
});

describe("toast() + useToast()", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    // Drain any pending removal timers and reset shared memory state.
    act(() => {
      vi.runOnlyPendingTimers();
    });
    vi.useRealTimers();
    const { result } = renderHook(() => useToast());
    act(() => {
      result.current.dismiss();
    });
  });

  it("adds a toast that becomes visible through the hook", () => {
    const { result } = renderHook(() => useToast());
    act(() => {
      toast({ title: "Hello" });
    });
    expect(result.current.toasts).toHaveLength(1);
    expect(result.current.toasts[0].title).toBe("Hello");
    expect(result.current.toasts[0].open).toBe(true);
  });

  it("returns a handle that can update and dismiss the toast", () => {
    const { result } = renderHook(() => useToast());
    let handle: ReturnType<typeof toast>;
    act(() => {
      handle = toast({ title: "First" });
    });
    act(() => {
      handle.update({ id: handle.id, title: "Updated" } as never);
    });
    expect(result.current.toasts[0].title).toBe("Updated");

    act(() => {
      handle.dismiss();
    });
    expect(result.current.toasts[0].open).toBe(false);
  });

  it("closes the toast when onOpenChange(false) fires", () => {
    const { result } = renderHook(() => useToast());
    act(() => {
      toast({ title: "Closable" });
    });
    act(() => {
      result.current.toasts[0].onOpenChange?.(false);
    });
    expect(result.current.toasts[0].open).toBe(false);
  });
});
