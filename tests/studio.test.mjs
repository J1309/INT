import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const rootDir = process.cwd();

function collectSrcFiles(extRegex = /\.(ts|tsx|css)$/) {
  const srcRoot = path.join(rootDir, "src");
  const files = [];
  function walk(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (extRegex.test(entry.name)) files.push(full);
    }
  }
  walk(srcRoot);
  return files;
}

test("blueprints catalog has 6 featured dossiers with local webp assets on disk", () => {
  const source = fs.readFileSync(path.join(rootDir, "src/data/blueprints.ts"), "utf8");
  const featuredMatches = [...source.matchAll(/featured:\s*true/g)];
  const imageMatches = [...source.matchAll(/imageUrl:\s*"([^"]+)"/g)].map((m) => m[1]);

  assert.equal(featuredMatches.length, 6, "Expected 6 featured blueprints on the picture rail");
  assert.equal(imageMatches.length, 6, "Expected 6 blueprint image references");

  for (const imgPath of imageMatches) {
    const abs = path.join(rootDir, "public", imgPath.replace(/^\//, ""));
    assert.equal(fs.existsSync(abs), true, `Missing local blueprint asset: ${imgPath}`);
  }
});

test("codebase contains zero aivideos.co or template leftovers", () => {
  const banned = [
    "aivideos",
    "lumenis",
    "rhode island",
    "prores",
    "calm act",
    "lorem ipsum",
    "bananawave",
    "head of vibes",
    "webflow stuff",
  ];
  for (const file of collectSrcFiles()) {
    const content = fs.readFileSync(file, "utf8").toLowerCase();
    const rel = path.relative(rootDir, file);
    for (const token of banned) {
      assert.equal(content.includes(token), false, `Found leftover "${token}" in ${rel}`);
    }
  }
});

test("zero CSS gradients appear anywhere in src/ (pure flat luxury palette)", () => {
  for (const file of collectSrcFiles()) {
    const content = fs.readFileSync(file, "utf8").toLowerCase();
    const rel = path.relative(rootDir, file);
    assert.equal(content.includes("linear-gradient("), false, `Found linear-gradient in ${rel}`);
    assert.equal(content.includes("radial-gradient("), false, `Found radial-gradient in ${rel}`);
    assert.equal(content.includes("conic-gradient("), false, `Found conic-gradient in ${rel}`);
  }
});

test("zero em-dashes or en-dashes appear anywhere in src/ copy and components", () => {
  for (const file of collectSrcFiles()) {
    const content = fs.readFileSync(file, "utf8");
    const rel = path.relative(rootDir, file);
    assert.equal(content.includes("\u2014"), false, `Found banned em-dash in ${rel}`);
    assert.equal(content.includes("\u2013"), false, `Found banned en-dash in ${rel}`);
  }
});

test("no window.addEventListener('scroll') anywhere in src/", () => {
  for (const file of collectSrcFiles(/\.(ts|tsx)$/)) {
    const content = fs.readFileSync(file, "utf8");
    const rel = path.relative(rootDir, file);
    assert.equal(
      /addEventListener\s*\(\s*["']scroll["']/.test(content),
      false,
      `Banned scroll event listener in ${rel}`
    );
  }
});

test("ROI engine produces accurate AED returns, payback month, and scope bundles", async () => {
  const { calculateImplementationRoi, estimateImplementationScope } = await import(
    "../src/lib/roi.ts"
  );

  const baseline = calculateImplementationRoi({
    people: 4,
    hoursPerPersonPerWeek: 5,
    hourlyCostAed: 120,
    savePercent: 30,
    setupTier: "start",
    monthlyOngoingAed: 300,
  });

  assert.equal(baseline.annualHoursSaved, 312);
  assert.equal(baseline.oneTimeSetupAed, 3500);
  assert.equal(baseline.firstYearCostAed, 7100);
  assert.equal(baseline.firstYearNetBenefitAed, 30340);
  assert.equal(baseline.paybackMonths, 1.2);
  assert.equal(baseline.monthlySeries.length, 12);
  assert.equal(
    baseline.monthlySeries.some((pt) => pt.isBreakEvenMonth),
    true
  );

  const skillScope = estimateImplementationScope("skill-97");
  assert.match(skillScope.priceLabel, /AED 97/);
  assert.equal(skillScope.deliverables.length, 3);
});

test("brand wordmark always uses iMPLEMENTAi casing (never all-caps IMPLEMENTAI)", () => {
  for (const file of collectSrcFiles()) {
    const content = fs.readFileSync(file, "utf8");
    const rel = path.relative(rootDir, file);
    assert.equal(
      /\bIMPLEMENTAI\b/.test(content),
      false,
      `Found all-caps IMPLEMENTAI in ${rel}`
    );
  }
});
