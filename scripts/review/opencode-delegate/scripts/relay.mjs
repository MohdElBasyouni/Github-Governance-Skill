// debate-review invokes this adapter with an explicit implementer and no lane.
// Use per-round selections so saved fleet defaults cannot choose the reviewers.
import { execFileSync, spawnSync } from 'node:child_process';
import { basename, join } from 'node:path';
import { homedir } from 'node:os';

const args = process.argv.slice(2);
if (args.length === 1 && args[0] === '--help') {
  console.log('OpenCode debate adapter (--read-only required)');
  process.exit(0);
}
const { MAIN_MODEL: main, DEBATE_MODEL: debate } = process.env;
const baseModel = id => id.split('/').pop().replace(/(:free|-free)$/, '');
if (![main, debate].every(id => id && /^[\w.-]+\/[\w.:-]+(?:\/[\w.:-]+)*$/.test(id))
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
const live = execFileSync('opencode', ['models'], {
  encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit']
}).split(/\r?\n/);
if (!live.includes(model)) throw new Error('Model no longer listed: ' + model);
console.error('[debate-review]', role, model);
const relay = join(homedir(), '.agents/skills/opencode-delegate/scripts/relay.mjs');
const result = spawnSync(process.execPath, [relay, ...args, '--model', model], { stdio: 'inherit' });
if (result.error) throw result.error;
process.exit(result.status ?? 1);
