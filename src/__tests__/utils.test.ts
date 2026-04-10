import { describe, it, expect } from "vitest";
import { cn, slugify, getInitials, formatDate } from "@/lib/utils";

describe("cn", () => {
  it("merges class names correctly", () => {
    const result = cn("px-2 py-1", "px-4");
    expect(result).toContain("px-4");
    expect(result).toContain("py-1");
    expect(result).not.toContain("px-2");
  });

  it("handles conditional classes", () => {
    expect(cn("base", false && "hidden", "extra")).toBe("base extra");
  });

  it("handles empty input", () => {
    expect(cn()).toBe("");
  });
});

describe("slugify", () => {
  it("converts text to slug format", () => {
    expect(slugify("Hello World")).toBe("hello-world");
  });

  it("handles special characters", () => {
    expect(slugify("My Project! #1")).toBe("my-project-1");
  });

  it("trims leading and trailing hyphens", () => {
    expect(slugify("--hello--")).toBe("hello");
  });

  it("handles multiple spaces", () => {
    expect(slugify("hello   world")).toBe("hello-world");
  });
});

describe("getInitials", () => {
  it("returns initials from a full name", () => {
    expect(getInitials("John Doe")).toBe("JD");
  });

  it("returns single initial for one name", () => {
    expect(getInitials("John")).toBe("J");
  });

  it("limits to two characters", () => {
    expect(getInitials("John Michael Doe")).toBe("JM");
  });
});

describe("formatDate", () => {
  it("formats a date string", () => {
    const result = formatDate("2024-01-15T00:00:00.000Z");
    expect(result).toContain("Jan");
    expect(result).toContain("15");
    expect(result).toContain("2024");
  });

  it("formats a Date object", () => {
    const result = formatDate(new Date("2024-06-01T00:00:00.000Z"));
    expect(result).toContain("2024");
  });
});
