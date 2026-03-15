import type {
  ArchitectureBoundary,
  GovernancePolicy,
  ProjectProfile,
} from "../types/governance.js";

export function createDefaultProjectProfile(rootPath: string): ProjectProfile {
  return {
    name: "arch-flow-project",
    rootPath,
    detectedLanguages: [],
    packageManagers: [],
    frameworks: [],
  };
}

export function createDefaultArchitecture(): ArchitectureBoundary {
  return {
    pattern: "unknown",
    layers: [],
    moduleBoundaries: [],
    legacyModules: [],
  };
}

export function createDefaultGovernancePolicy(): GovernancePolicy {
  return {
    coding: {
      enforceTests: true,
      namingConvention: "project-defined",
    },
    security: {
      allowSecretsInRepo: false,
    },
    delivery: {
      requireReviewBeforeMerge: true,
    },
    runtime: {
      environmentStrategy: "project-defined",
    },
  };
}
