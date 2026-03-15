export function printSection(title: string, body: string): void {
  process.stdout.write(`\n${title}\n${body}\n`);
}
