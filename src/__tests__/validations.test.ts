import { describe, it, expect } from "vitest";
import {
  createProjectSchema,
  createTaskSchema,
  createCommentSchema,
} from "@/lib/validations";

describe("createProjectSchema", () => {
  it("validates a valid project", () => {
    const result = createProjectSchema.safeParse({
      name: "My Project",
      description: "A test project",
      color: "#ff0000",
    });
    expect(result.success).toBe(true);
  });

  it("rejects empty name", () => {
    const result = createProjectSchema.safeParse({ name: "" });
    expect(result.success).toBe(false);
  });

  it("rejects name exceeding 100 characters", () => {
    const result = createProjectSchema.safeParse({ name: "a".repeat(101) });
    expect(result.success).toBe(false);
  });

  it("rejects invalid color format", () => {
    const result = createProjectSchema.safeParse({
      name: "Test",
      color: "red",
    });
    expect(result.success).toBe(false);
  });

  it("allows missing optional fields", () => {
    const result = createProjectSchema.safeParse({ name: "Test" });
    expect(result.success).toBe(true);
  });
});

describe("createTaskSchema", () => {
  it("validates a valid task", () => {
    const result = createTaskSchema.safeParse({
      title: "Fix bug",
      projectId: "clxxxxxxxxxxxxxxxxxxxxxxxxx",
      priority: "HIGH",
      status: "TODO",
    });
    expect(result.success).toBe(true);
  });

  it("rejects empty title", () => {
    const result = createTaskSchema.safeParse({
      title: "",
      projectId: "clxxxxxxxxxxxxxxxxxxxxxxxxx",
    });
    expect(result.success).toBe(false);
  });

  it("rejects invalid status", () => {
    const result = createTaskSchema.safeParse({
      title: "Test",
      projectId: "clxxxxxxxxxxxxxxxxxxxxxxxxx",
      status: "INVALID",
    });
    expect(result.success).toBe(false);
  });

  it("requires projectId", () => {
    const result = createTaskSchema.safeParse({ title: "Test" });
    expect(result.success).toBe(false);
  });
});

describe("createCommentSchema", () => {
  it("validates a valid comment", () => {
    const result = createCommentSchema.safeParse({
      content: "This is a comment",
      taskId: "clxxxxxxxxxxxxxxxxxxxxxxxxx",
    });
    expect(result.success).toBe(true);
  });

  it("rejects empty content", () => {
    const result = createCommentSchema.safeParse({
      content: "",
      taskId: "clxxxxxxxxxxxxxxxxxxxxxxxxx",
    });
    expect(result.success).toBe(false);
  });
});
