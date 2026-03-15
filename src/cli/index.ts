#!/usr/bin/env node

import { Command } from "commander";
import { cwd } from "node:process";

import { adapterRegistry } from "../adapters/adapter-registry.js";
import { generateCoreSnapshot } from "../generators/core-generator.js";
import { scanProject } from "../scanner/project-scanner.js";
import { printSection } from "../utils/output.js";

const program = new Command();

program
  .name("arch-flow")
  .description("CLI-first project governance system")
  .version("0.1.0");

program
  .command("init")
  .description("Initialize project governance in the current repository")
  .action(() => {
    printSection(
      "Init",
      "Project initialization workflow is scaffolded. Next step: write .ai-project core files.",
    );
  });

program
  .command("scan")
  .description("Scan the current repository and print a draft summary")
  .action(() => {
    const summary = scanProject(cwd());
    printSection("Scan Summary", JSON.stringify(summary, null, 2));
  });

program
  .command("generate-core")
  .description("Generate a draft core governance snapshot")
  .action(() => {
    printSection("Core Snapshot", generateCoreSnapshot(cwd()));
  });

program
  .command("list-adapters")
  .description("List built-in adapter capabilities")
  .action(() => {
    printSection("Adapters", JSON.stringify(adapterRegistry, null, 2));
  });

program.parse();
