import { readdirSync, statSync } from "node:fs";
import { basename, join } from "node:path";

import type { EngineeringDomain, ScanSummary } from "../types/governance.js";
import {
  createDefaultArchitecture,
  createDefaultProjectProfile,
} from "../core/project-template.js";

function detectTopLevelEntries(rootPath: string): string[] {
  return readdirSync(rootPath).filter((entry) => {
    const fullPath = join(rootPath, entry);
    return statSync(fullPath).isDirectory() || statSync(fullPath).isFile();
  });
}

function detectDomains(entries: string[]): EngineeringDomain[] {
  const domains: EngineeringDomain[] = [];

  if (entries.includes(".github") || entries.includes(".gitlab-ci.yml")) {
    domains.push({
      name: "ci-cd",
      detectedTools: entries.includes(".github") ? ["GitHub Actions"] : ["GitLab CI"],
      maturity: "present",
    });
  }

  if (entries.includes("Dockerfile") || entries.includes("docker-compose.yml")) {
    domains.push({
      name: "container",
      detectedTools: entries.filter((entry) =>
        ["Dockerfile", "docker-compose.yml"].includes(entry),
      ),
      maturity: "present",
    });
  }

  if (entries.includes("k8s") || entries.includes("helm") || entries.includes("charts")) {
    domains.push({
      name: "orchestration",
      detectedTools: entries.filter((entry) => ["k8s", "helm", "charts"].includes(entry)),
      maturity: "present",
    });
  }

  return domains;
}

export function scanProject(rootPath: string): ScanSummary {
  const entries = detectTopLevelEntries(rootPath);
  const project = createDefaultProjectProfile(rootPath);

  project.name = basename(rootPath);

  if (entries.includes("package.json")) {
    project.detectedLanguages.push("TypeScript/JavaScript");
    project.packageManagers.push("npm-compatible");
  }

  if (entries.includes("pyproject.toml") || entries.includes("requirements.txt")) {
    project.detectedLanguages.push("Python");
  }

  return {
    project,
    architecture: createDefaultArchitecture(),
    domains: detectDomains(entries),
    openQuestions: [
      "Confirm the target architecture pattern.",
      "Confirm strict module boundaries and legacy zones.",
      "Confirm which engineering domains should become governed scopes.",
    ],
  };
}
