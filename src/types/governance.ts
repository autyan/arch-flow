export interface ProjectProfile {
  name: string;
  rootPath: string;
  detectedLanguages: string[];
  packageManagers: string[];
  frameworks: string[];
}

export interface ArchitectureBoundary {
  pattern: string;
  layers: string[];
  moduleBoundaries: ModuleBoundary[];
  legacyModules: string[];
}

export interface ModuleBoundary {
  name: string;
  path: string;
  responsibilities: string[];
  allowedDependencies: string[];
  restrictedDependencies: string[];
}

export interface GovernancePolicy {
  coding: Record<string, string | boolean | string[]>;
  security: Record<string, string | boolean | string[]>;
  delivery: Record<string, string | boolean | string[]>;
  runtime: Record<string, string | boolean | string[]>;
}

export interface EngineeringDomain {
  name: string;
  detectedTools: string[];
  maturity: "unknown" | "present";
}

export interface ScanSummary {
  project: ProjectProfile;
  architecture: ArchitectureBoundary;
  domains: EngineeringDomain[];
  openQuestions: string[];
}
