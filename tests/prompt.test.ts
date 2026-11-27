import assert from "node:assert/strict";
import test from "node:test";
import { cvData } from "../src/data/cv";
import { buildSystemPrompt } from "../src/lib/prompt";

test("buildSystemPrompt includes profile details and grounding rules", () => {
  const prompt = buildSystemPrompt(cvData);

  assert.match(prompt, new RegExp(cvData.name));
  assert.match(prompt, new RegExp(cvData.title));
  assert.match(prompt, /STRICT RULES:/);
  assert.match(prompt, /Ground every factual claim strictly in the CV DATA below/);
  assert.match(prompt, new RegExp(cvData.projects[0].name));
  assert.match(prompt, new RegExp(cvData.education[0].institution));
  assert.match(prompt, /No prior formal work experience yet/);
});
