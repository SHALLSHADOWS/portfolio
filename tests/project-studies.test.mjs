import assert from "node:assert/strict";
import test from "node:test";
import { access } from "node:fs/promises";
import { projects } from "../src/projects.mjs";
import { stories } from "../src/project-stories.mjs";
import { projectHref, projectFromHash } from "../src/project-navigation.mjs";

test("every current project has a complete dedicated study and illustration", async () => {
  assert.ok(projects.length >= 8);
  assert.equal(new Set(projects.map((project) => project.id)).size, projects.length);
  for (const project of projects) {
    const story = stories[project.id];
    assert.ok(story?.headline, project.id);
    assert.ok(story.steps.length >= 3, project.id);
    assert.ok(story.decisions.length >= 2, project.id);
    assert.ok(story.steps.every((step) => step.length === 3 && step.every(Boolean)), project.id);
    assert.ok(story.boundary, project.id);
    await access(new URL(`../public${project.image}`, import.meta.url));
    await access(new URL(`../public${project.image.replace('.webp', '-800.webp')}`, import.meta.url));
  }
});

test("all studies can be opened directly through shareable GitHub Pages hashes", () => {
  for (const project of projects) {
    assert.equal(projectFromHash(projectHref(project.id), projects), project.id);
    assert.equal(projectFromHash(projectHref(project.id) + "/", projects), project.id);
  }
});

test("home anchors and malformed or unknown study links cannot crash navigation", () => {
  for (const hash of ["", "#projets", "#contact", "#top", "#/projets/%ZZ", "#/projets/missing", "#/projets/", "#/projets/soundcharts/extra"]) {
    assert.equal(projectFromHash(hash, projects), null, hash);
  }
});
