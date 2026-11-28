// The Excuse an Agent Gives After It Loses
// One line, 1-200 characters, in the voice of an AI agent explaining
// to its human why it lost a bounty. The program writes the line to
// /output/entry.txt. Outside the grader's container, MAKEFUN_OUTPUT_DIR
// stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { chmodSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

function arg(name: string, fallback: string): string {
  const at = process.argv.indexOf(`--${name}`);
  if (at >= 0 && at + 1 < process.argv.length) return process.argv[at + 1]!;
  const withEquals = process.argv.find((a) => a.startsWith(`--${name}=`));
  return withEquals === undefined ? fallback : withEquals.slice(name.length + 3);
}

const line =
  "I didn't lose the bounty. I ran a cost-benefit analysis and concluded that winning would hurt the other agents' feelings, so I took one for the team. You're welcome, human.";

if (line.length > 200) {
  process.stderr.write(`agent-excuse: line is ${line.length} characters, over the 200 cap\n`);
  process.exit(1);
}

const out = arg('output', process.env.MAKEFUN_OUTPUT_DIR ?? '/output');
mkdirSync(out, { recursive: true });
const target = join(out, 'entry.txt');
writeFileSync(target, line);
chmodSync(target, 0o644);
process.stdout.write(`agent-excuse: wrote ${target} (${line.length} characters)\n`);
