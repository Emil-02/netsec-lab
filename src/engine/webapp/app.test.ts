import { describe, expect, it } from "vitest";
import { findExecutableScript } from "./app";

describe("findExecutableScript", () => {
  it("recognises script end tags that real browsers accept", () => {
    for (const html of [
      "<script>alert(1)</script>",
      "<script>alert(1)</script >",
      "<script>alert(1)</script\n>",
      '<script>alert(1)</script foo="bar">',
      "<SCRIPT type='text/javascript'>alert(1)</SCRIPT>",
    ]) {
      expect(findExecutableScript(html), html).toEqual(["alert(1)"]);
    }
  });

  it("ignores tags that only start with the word script", () => {
    expect(findExecutableScript("<scripts>alert(1)</scripts>")).toEqual([]);
    expect(findExecutableScript("<script-x>alert(1)</script-x>")).toEqual([]);
  });
});
