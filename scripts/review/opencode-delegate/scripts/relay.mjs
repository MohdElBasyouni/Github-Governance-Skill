// debate-review invokes this adapter with an explicit implementer and no lane.
// Use per-round selections so saved fleet defaults cannot choose the reviewers.
import { execFileSync, spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { basename, join } from 'node:path';
import { homedir } from 'node:os';

const args = process.argv.slice(2);
if (args.length === 1 && args[0] === '--help') {
  console.log('OpenCode debate adapter (--read-only required)');
  process.exit(0);
}
const { MAIN_MODEL: main, DEBATE_MODEL: debate } = process.env;
// The agent verifies open weights, account coverage and quota before the round.
const included = new Set((process.env.GO_INCLUDED_MODELS ?? '').split(','));
function eligible(id) {
  if (!id || /(?:^|\/)(?:gpt-|claude|gemini|grok-|auto\b|router\b)/i.test(id)) return false;
  return /^opencode(?:-go)?\/[\w.-]+-free$/.test(id)
    || /^openrouter\/[\w.-]+\/[\w.-]+:free$/.test(id)
    || (/^opencode-go\/[\w.-]+$/.test(id) && included.has(id));
}
const baseModel = id => id.split('/').pop().toLowerCase().replace(/(:free|-free)$/, '');
if (![main, debate].every(eligible)
    || baseModel(main) === baseModel(debate)) {
  throw new Error('Select two distinct explicit provider/model IDs for this round');
}
// debate-review creates one output directory named after each review stage.
const index = args.indexOf('--out-dir');
const role = index >= 0 && basename(args[index + 1] ?? '');
if (!['main', 'debate', 'final'].includes(role) || !args.includes('--read-only')
    || args.some(arg => ['--model', '--lane', '--agent', '--auto'].includes(arg))) {
  throw new Error('Expected a read-only debate-review dispatch without model overrides');
}
const model = role === 'debate' ? debate : main;
let live;
try {
  live = execFileSync('opencode', ['models'], {
    encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit'],
    timeout: 30_000, killSignal: 'SIGKILL'
  }).split(/\r?\n/);
} catch (error) {
  throw new Error('opencode models failed: ' + (error.code || error.message), { cause: error });
}
if (!live.includes(model)) throw new Error('Model no longer listed: ' + model);
console.error('[debate-review]', role, model);
const relay = join(homedir(), '.agents/skills/opencode-delegate/scripts/relay.mjs');
// Pass the brief over stdin so the original review artifact stays intact.
const briefIndex = args.indexOf('--brief');
if (briefIndex < 0 || !args[briefIndex + 1]) throw new Error('Missing review brief');
const [, file] = args.splice(briefIndex, 2);
const input = 'Read-only review. No nested agents, provider calls or live tests. '
  + 'Only inspect source and git diffs. Use mocked examples for provider tests.\n\n'
  + readFileSync(file, 'utf8');
const result = spawnSync(process.execPath, [relay, ...args, '--model', model], {
  input, stdio: ['pipe', 'inherit', 'inherit']
});
if (result.error) throw result.error;
process.exit(result.status ?? 1);
