// Gera as notas de uma Release a partir dos commits desde a versão anterior.
//   node scripts/notas-release.mjs v1.1.0 [pasta-dos-instaladores] > notas.md
// Commits no formato "tipo(escopo): mensagem" são agrupados:
//   feat → Novidades · fix → Correções · perf → Desempenho · docs → Documentação
//   ci/chore/build/refactor/style/test → CI e manutenção (recolhido) · o resto → Outros
import { execSync } from 'node:child_process';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';

const REPO = 'octaciosilvacosta-max/estudosmd';
const SITE = 'https://octaciosilvacosta-max.github.io/estudosmd/';
const tag = process.argv[2];
const dir = process.argv[3];
if (!tag) { console.error('uso: node scripts/notas-release.mjs vX.Y.Z [pasta]'); process.exit(1); }

const sh = c => { try { return execSync(c, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim(); } catch { return ''; } };
const prev = sh(`git describe --tags --abbrev=0 ${tag}^`);
const range = prev ? `${prev}..${tag}` : tag;
const commits = sh(`git log ${range} --no-merges --format=%s`).split('\n').filter(Boolean);

const GROUPS = [
  ['feat', '✨ Novidades'], ['fix', '🐛 Correções'], ['perf', '⚡ Desempenho'], ['docs', '📝 Documentação'],
];
const CHORES = ['ci', 'chore', 'build', 'refactor', 'style', 'test'];
const buckets = Object.fromEntries([...GROUPS.map(g => g[0]), 'chores', 'other'].map(k => [k, []]));
for (const c of commits) {
  if (/^v\d+\.\d+\.\d+$/.test(c)) continue; // commit só de número de versão
  const m = c.match(/^(\w+)(?:\(([^)]+)\))?!?:\s*(.+)$/);
  const type = m ? m[1].toLowerCase() : '';
  const text = m ? (m[2] ? `${m[2]}: ${m[3]}` : m[3]) : c;
  if (buckets[type]) buckets[type].push(text);
  else if (CHORES.includes(type)) buckets.chores.push(text);
  else buckets.other.push(text);
}

const out = [];
// destaques escritos à mão no CHANGELOG.md, se houver
const v = tag.replace(/^v/, '');
if (existsSync('CHANGELOG.md')) {
  const sec = readFileSync('CHANGELOG.md', 'utf8').split(/^## /m).find(s => s.startsWith(`[${v}]`));
  const body = sec && sec.split('\n').slice(1).join('\n').trim();
  if (body && !body.includes('(descreva as novidades aqui)')) out.push('### 📌 Destaques', '', body, '');
}
for (const [k, title] of GROUPS) if (buckets[k].length) out.push(`### ${title}`, '', ...buckets[k].map(t => `- ${t}`), '');
if (buckets.other.length) out.push('### Outros', '', ...buckets.other.map(t => `- ${t}`), '');
if (buckets.chores.length) out.push(`<details><summary>🔧 CI e manutenção (${buckets.chores.length} mudança${buckets.chores.length > 1 ? 's' : ''})</summary>`, '', ...buckets.chores.map(t => `- ${t}`), '', '</details>', '');
out.push(prev ? `**Changelog completo**: [${prev}...${tag}](https://github.com/${REPO}/compare/${prev}...${tag})` : `**Primeira versão** · [todos os commits](https://github.com/${REPO}/commits/${tag})`, '');

out.push('### ⬇ Qual arquivo baixar?', '',
  '| Sistema | Arquivo |', '|---|---|',
  `| 🪟 Windows | \`EstudosMD-${v}-win-x64.exe\` (instalador) ou \`EstudosMD-${v}-portatil.exe\` (sem instalar) |`,
  `| 🐧 Linux | \`.AppImage\` (qualquer distribuição) ou \`.deb\` (Ubuntu/Debian/Mint) |`,
  `| 🤖 Android | \`.apk\` (permita "instalar apps desta fonte") |`,
  `| 🌐 Qualquer um | [versão web instalável](${SITE}) |`, '');

if (dir && existsSync(dir)) {
  const files = readdirSync(dir).filter(f => !f.endsWith('.txt')).sort();
  out.push('<details><summary>🔒 SHA-256 dos arquivos</summary>', '', '```');
  for (const f of files) out.push(`${createHash('sha256').update(readFileSync(`${dir}/${f}`)).digest('hex')}  ${f}`);
  out.push('```', '', 'No Windows: `certutil -hashfile ARQUIVO SHA256` · no Linux: `sha256sum -c SHA256SUMS.txt`', '', '</details>', '');
}
process.stdout.write(out.join('\n'));
