import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { act, renderHook } from "@testing-library/react";
import { useIsMobile } from "./use-mobile";

type ChangeListener = () => void;

const setupMatchMedia = (initialWidth: number) => {
  let listener: ChangeListener | null = null;

  Object.defineProperty(window, "innerWidth", {
    writable: true,
    configurable: true,
    value: initialWidth,
  });

  window.matchMedia = vi.fn().mockImplementation((query: string) => ({
    matches: window.innerWidth < 768,
    media: query,
    addEventListener: (_event: string, cb: ChangeListener) => {
      listener = cb;
    },
    removeEventListener: () => {
      listener = null;
    },
  })) as unknown as typeof window.matchMedia;

  return {
    resize(width: number) {
      window.innerWidth = width;
      listener?.();
    },
  };
};

describe("useIsMobile", () => {
  const originalMatchMedia = window.matchMedia;

  afterEach(() => {
    window.matchMedia = originalMatchMedia;
  });

  it("returns true when the viewport is below the mobile breakpoint", () => {
    setupMatchMedia(500);
    const { result } = renderHook(() => useIsMobile());
    expect(result.current).toBe(true);
  });

  it("returns false when the viewport is at/above the mobile breakpoint", () => {
    setupMatchMedia(1024);
    const { result } = renderHook(() => useIsMobile());
    expect(result.current).toBe(false);
  });

  it("uses 768px as the breakpoint boundary", () => {
    setupMatchMedia(768);
    const { result } = renderHook(() => useIsMobile());
    expect(result.current).toBe(false);
  });

  it("updates when the media query change event fires", () => {
    const mql = setupMatchMedia(1024);
    const { result } = renderHook(() => useIsMobile());
    expect(result.current).toBe(false);

    act(() => {
      mql.resize(400);
    });
    expect(result.current).toBe(true);
  });

  it("coerces an undefined initial state to a boolean", () => {
    setupMatchMedia(1024);
    const { result } = renderHook(() => useIsMobile());
    expect(typeof result.current).toBe("boolean");
  });
});

describe("useIsMobile cleanup", () => {
  it("removes the change listener on unmount", () => {
    const removeEventListener = vi.fn();
    window.matchMedia = vi.fn().mockImplementation((query: string) => ({
      matches: false,
      media: query,
      addEventListener: vi.fn(),
      removeEventListener,
    })) as unknown as typeof window.matchMedia;

    const { unmount } = renderHook(() => useIsMobile());
    unmount();
    expect(removeEventListener).toHaveBeenCalledWith("change", expect.any(Function));
  });
});
