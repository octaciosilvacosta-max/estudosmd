// Cria uma nova versão do EstudosMD.
//   npm run versao -- 1.1.0     (ou: patch | minor | major)
// Atualiza o número em package.json, index.html e sw.js e abre uma seção no CHANGELOG.md.
// Depois: escreva as novidades no CHANGELOG, faça o commit e publique com
//   git tag v1.1.0 && git push && git push --tags
import { readFileSync, writeFileSync } from 'node:fs';

const pkg = JSON.parse(readFileSync('package.json', 'utf8'));
const arg = process.argv[2];
if (!arg) { console.log(`Versão atual: ${pkg.version}\nUso: npm run versao -- <patch|minor|major|X.Y.Z>`); process.exit(0); }

const [ma, mi, pa] = pkg.version.split('.').map(Number);
const next = arg === 'major' ? `${ma + 1}.0.0` : arg === 'minor' ? `${ma}.${mi + 1}.0` : arg === 'patch' ? `${ma}.${mi}.${pa + 1}` : arg;
if (!/^\d+\.\d+\.\d+$/.test(next)) { console.error('Versão inválida:', next); process.exit(1); }

const edit = (file, re, rep) => {
  const s = readFileSync(file, 'utf8');
  if (!re.test(s)) { console.error(`Não achei o número da versão em ${file}`); process.exit(1); }
  writeFileSync(file, s.replace(re, rep));
};
pkg.version = next;
writeFileSync('package.json', JSON.stringify(pkg, null, 2) + '\n');
edit('index.html', /const APP_VERSION = '[^']+'/, `const APP_VERSION = '${next}'`);
edit('sw.js', /const CACHE = 'estudosmd-[^']+'/, `const CACHE = 'estudosmd-${next}'`);

const log = readFileSync('CHANGELOG.md', 'utf8');
if (!log.includes(`## [${next}]`)) {
  const date = new Date().toISOString().slice(0, 10);
  writeFileSync('CHANGELOG.md', log.replace(/\n## /, `\n## [${next}] - ${date}\n\n- (descreva as novidades aqui)\n\n## `));
}
console.log(`Versão ${next} pronta. Edite o CHANGELOG.md e depois:\n  git commit -am "v${next}" && git tag v${next} && git push && git push --tags`);
