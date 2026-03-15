export interface AdapterCapability {
  name: string;
  supportsProjectRules: boolean;
  supportsPathRules: boolean;
  supportsTaskContext: boolean;
}

export const adapterRegistry: AdapterCapability[] = [
  {
    name: "codex",
    supportsProjectRules: true,
    supportsPathRules: true,
    supportsTaskContext: true,
  },
  {
    name: "copilot",
    supportsProjectRules: true,
    supportsPathRules: true,
    supportsTaskContext: true,
  },
  {
    name: "claude-code",
    supportsProjectRules: true,
    supportsPathRules: true,
    supportsTaskContext: true,
  },
];
