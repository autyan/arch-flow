import YAML from "yaml";

import {
  createDefaultArchitecture,
  createDefaultGovernancePolicy,
  createDefaultProjectProfile,
} from "../core/project-template.js";

export function generateCoreSnapshot(rootPath: string): string {
  const project = createDefaultProjectProfile(rootPath);
  const architecture = createDefaultArchitecture();
  const policy = createDefaultGovernancePolicy();

  return YAML.stringify({
    project,
    architecture,
    policy,
  });
}
