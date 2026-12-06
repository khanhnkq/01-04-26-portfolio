import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { PROJECTS } from "./projects";

const PUBLIC_DIR = path.resolve(process.cwd(), "public");

function assertPublicAssetExists(assetPath: string | undefined, context: string) {
  if (!assetPath) {
    return;
  }

  if (assetPath.startsWith("http://") || assetPath.startsWith("https://")) {
    return;
  }

  const relative = assetPath.replace(/^\/+/, "");
  const fullPath = path.join(PUBLIC_DIR, relative);
  expect(fs.existsSync(fullPath), `${context}: missing public asset ${assetPath}`).toBe(
    true,
  );
}

describe("PROJECTS catalog", () => {
  it("uses unique sequential IDs from 1 to PROJECTS.length", () => {
    const ids = PROJECTS.map((project) => project.id);
    expect(ids).toEqual(PROJECTS.map((_, index) => index + 1));
    expect(new Set(ids).size).toBe(PROJECTS.length);
  });

  it("references existing files in public/ for all local images, covers, videos, and posters", () => {
    for (const project of PROJECTS) {
      assertPublicAssetExists(project.image, `${project.title}.image`);
      assertPublicAssetExists(project.page_cover, `${project.title}.page_cover`);
      assertPublicAssetExists(
        project.back_page_cover,
        `${project.title}.back_page_cover`,
      );
      assertPublicAssetExists(project.video, `${project.title}.video`);
      assertPublicAssetExists(
        project.videoPoster,
        `${project.title}.videoPoster`,
      );
    }
  });

  it("has valid node references in every architecture scenario", () => {
    for (const project of PROJECTS) {
      if (project.architecture.evidence === "unavailable") {
        expect(project.architecture.scenarios).toHaveLength(0);
        continue;
      }

      expect(
        project.architecture.scenarios.length,
        `${project.title} should have at least one scenario`,
      ).toBeGreaterThan(0);

      for (const scenario of project.architecture.scenarios) {
        const nodeIds = new Set(scenario.nodes.map((node) => node.id));
        expect(nodeIds.size).toBe(scenario.nodes.length);

        for (const step of scenario.steps) {
          expect(
            nodeIds.has(step.from),
            `${project.title}/${scenario.id}: missing from-node ${step.from}`,
          ).toBe(true);
          expect(
            nodeIds.has(step.to),
            `${project.title}/${scenario.id}: missing to-node ${step.to}`,
          ).toBe(true);
        }
      }
    }
  });

  it("includes all 4 KapKap Studio Chrome extensions with CWS links, GitHub links, and demo videos", () => {
    const extensions = ["DocCleaner", "Pinoria", "DanmaChat", "QR Studio"];

    for (const title of extensions) {
      const project = PROJECTS.find((item) => item.title === title);
      expect(project, `Missing extension ${title}`).toBeDefined();
      expect(project?.category).toBe("CHROME EXTENSION");
      expect(project?.video).toBeTruthy();
      expect(project?.videoPoster).toBeTruthy();
      expect(project?.architecture.evidence).toBe("repo-confirmed");
      expect(
        project?.links?.some((link) =>
          link.url.includes("chromewebstore.google.com"),
        ),
        `${title} missing Chrome Web Store link`,
      ).toBe(true);
      expect(
        project?.links?.some((link) => link.url.includes("github.com")),
        `${title} missing GitHub link`,
      ).toBe(true);
    }
  });

  it("includes Checked (iOS/Web/Backend), Feedi, and ConnectCG with repo-confirmed architectures and motion demos", () => {
    const checked = PROJECTS.find((item) => item.title === "Checked");
    expect(checked).toBeDefined();
    expect(checked?.architecture.evidence).toBe("repo-confirmed");
    expect(checked?.video).toBe("/videos/checked-demo.mp4");
    expect(checked?.links?.map((link) => link.kind)).toEqual(
      expect.arrayContaining(["web", "backend", "ios"]),
    );

    const feedi = PROJECTS.find((item) => item.title === "Feedi");
    expect(feedi).toBeDefined();
    expect(feedi?.architecture.evidence).toBe("repo-confirmed");
    expect(feedi?.demo).toBe("https://feedi.quizken.com");
    expect(feedi?.video).toBe("/videos/feedi-demo.mp4");

    const connectcg = PROJECTS.find((item) => item.title === "ConnectCG");
    expect(connectcg).toBeDefined();
    expect(connectcg?.architecture.evidence).toBe("repo-confirmed");
    expect(connectcg?.demo).toBe("https://connect.quizken.com");
    expect(connectcg?.video).toBe("/videos/connectcg-demo.mp4");
  });
});
