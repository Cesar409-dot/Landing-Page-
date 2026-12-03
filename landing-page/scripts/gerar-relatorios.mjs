import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { spawn } from 'node:child_process';
import path from 'node:path';

// Repete o experimento com relatórios separados e restaura o fonte mesmo se um teste falhar.
const fonte = 'src/components/FavoriteScenario/FavoriteScenario.jsx';
const original = readFileSync(fonte, 'utf8');
const correto = 'localStorage.setItem(STORAGE_KEY, id)';
const defeituoso = "localStorage.setItem(STORAGE_KEY, 'foco')";
if (!original.includes(correto) || original.includes(defeituoso)) {
  throw new Error('O fonte deve estar na versão correta antes de iniciar.');
}

async function executar(pasta, esperado) {
  const destino = path.resolve('docs/relatorios-playwright', pasta);
  mkdirSync(destino, { recursive: true });
  console.log(`Executando ${pasta}...`);
  const processo = spawn(process.execPath, ['scripts/playwright.mjs', 'test'], {
    env: { ...process.env, PLAYWRIGHT_HTML_OUTPUT_DIR: destino, PLAYWRIGHT_HTML_OPEN: 'never' },
  });
  let log = '';
  for (const fluxo of [processo.stdout, processo.stderr]) {
    fluxo.on('data', dados => {
      log += dados.toString();
      process.stdout.write(dados);
    });
  }
  const codigo = await new Promise((resolve, reject) => {
    processo.on('error', reject);
    processo.on('close', resolve);
  });
  writeFileSync(path.join(destino, 'execucao.txt'), log);
  if (codigo !== esperado) throw new Error(`Código de saída ${codigo}; esperado ${esperado}.`);
}

try {
  await executar('01-implementacao-correta', 0);
  writeFileSync(fonte, original.replace(correto, defeituoso));
  await executar('02-falha-intencional', 1);
} finally {
  writeFileSync(fonte, original);
}
await executar('03-codigo-restaurado', 0);
console.log('Relatórios gerados. Implementação correta restaurada.');
