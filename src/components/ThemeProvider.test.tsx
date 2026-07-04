import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { act, render, renderHook, screen } from "@testing-library/react";
import { ThemeProvider, useTheme } from "./ThemeProvider";

const wrapper =
  (props: Partial<Parameters<typeof ThemeProvider>[0]> = {}) =>
  ({ children }: { children: React.ReactNode }) => (
    <ThemeProvider {...props}>{children}</ThemeProvider>
  );

describe("ThemeProvider / useTheme", () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.classList.remove("light", "dark");
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("defaults to the 'system' theme", () => {
    const { result } = renderHook(() => useTheme(), { wrapper: wrapper() });
    expect(result.current.theme).toBe("system");
  });

  it("honours an explicit defaultTheme prop", () => {
    const { result } = renderHook(() => useTheme(), {
      wrapper: wrapper({ defaultTheme: "dark" }),
    });
    expect(result.current.theme).toBe("dark");
    expect(document.documentElement.classList.contains("dark")).toBe(true);
  });

  it("reads the initial theme from localStorage", () => {
    localStorage.setItem("vite-ui-theme", "light");
    const { result } = renderHook(() => useTheme(), { wrapper: wrapper() });
    expect(result.current.theme).toBe("light");
    expect(document.documentElement.classList.contains("light")).toBe(true);
  });

  it("persists and applies the theme when setTheme is called", () => {
    const { result } = renderHook(() => useTheme(), { wrapper: wrapper() });
    act(() => {
      result.current.setTheme("dark");
    });
    expect(result.current.theme).toBe("dark");
    expect(localStorage.getItem("vite-ui-theme")).toBe("dark");
    expect(document.documentElement.classList.contains("dark")).toBe(true);
    expect(document.documentElement.classList.contains("light")).toBe(false);
  });

  it("resolves 'system' to the OS preference (dark)", () => {
    vi.spyOn(window, "matchMedia").mockImplementation(
      (query: string) =>
        ({
          matches: true,
          media: query,
          addEventListener: vi.fn(),
          removeEventListener: vi.fn(),
        }) as unknown as MediaQueryList,
    );
    renderHook(() => useTheme(), { wrapper: wrapper({ defaultTheme: "system" }) });
    expect(document.documentElement.classList.contains("dark")).toBe(true);
  });

  it("resolves 'system' to the OS preference (light)", () => {
    vi.spyOn(window, "matchMedia").mockImplementation(
      (query: string) =>
        ({
          matches: false,
          media: query,
          addEventListener: vi.fn(),
          removeEventListener: vi.fn(),
        }) as unknown as MediaQueryList,
    );
    renderHook(() => useTheme(), { wrapper: wrapper({ defaultTheme: "system" }) });
    expect(document.documentElement.classList.contains("light")).toBe(true);
  });

  it("uses a custom storageKey", () => {
    const { result } = renderHook(() => useTheme(), {
      wrapper: wrapper({ storageKey: "my-key" }),
    });
    act(() => {
      result.current.setTheme("light");
    });
    expect(localStorage.getItem("my-key")).toBe("light");
  });

  it("renders children", () => {
    render(
      <ThemeProvider>
        <span>child content</span>
      </ThemeProvider>,
    );
    expect(screen.getByText("child content")).toBeInTheDocument();
  });

  it("returns the default context values when used outside a provider", () => {
    const { result } = renderHook(() => useTheme());
    expect(result.current.theme).toBe("system");
    expect(() => result.current.setTheme("dark")).not.toThrow();
  });
});
