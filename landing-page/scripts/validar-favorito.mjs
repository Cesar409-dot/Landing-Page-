import assert from 'node:assert/strict';
import path from 'node:path';
import { mkdir } from 'node:fs/promises';

process.env.PLAYWRIGHT_BROWSERS_PATH ??= path.resolve('node_modules/.cache/ms-playwright');
const { chromium } = await import('@playwright/test');

// Validação exploratória executada antes da criação da suíte definitiva.
const browser = await chromium.launch({ channel: 'chromium' });
try {
  const page = await browser.newPage();
  await page.goto('http://127.0.0.1:4173');
  const favorito = page.getByRole('region', { name: 'Cenário favorito', exact: true });
  await favorito.getByText('Nenhum cenário favorito salvo.').waitFor();
  await page.getByRole('button', { name: 'Selecionar cenário Aconchego', exact: true }).click();
  await favorito.getByRole('button', { name: 'Favoritar cenário atual' }).click();
  await favorito.getByText('Favorito: Aconchego', { exact: true }).waitFor();
  await mkdir('docs/evidencias', { recursive: true });
  await favorito.screenshot({ path: 'docs/evidencias/favorito-desktop.png' });
  await page.reload();
  await favorito.getByText('Favorito: Aconchego', { exact: true }).waitFor();
  await favorito.getByRole('button', { name: 'Aplicar favorito' }).click();
  assert.equal(await page.getByRole('button', { name: 'Selecionar cenário Aconchego', exact: true }).getAttribute('aria-pressed'), 'true');
  await page.getByRole('button', { name: 'Selecionar cenário Criatividade', exact: true }).click();
  await favorito.getByRole('button', { name: 'Favoritar cenário atual' }).click();
  await favorito.getByText('Favorito: Criatividade', { exact: true }).waitFor();
  await favorito.getByRole('button', { name: 'Remover favorito' }).click();
  await page.reload();
  await favorito.getByText('Nenhum cenário favorito salvo.').waitFor();
  console.log('Validação inicial APROVADA: estado vazio, salvar, persistir, aplicar, substituir e remover.');
} finally {
  await browser.close();
}
