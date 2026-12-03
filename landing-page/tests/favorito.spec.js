import { test, expect } from '@playwright/test';

const chave = 'nuvem-aura:cenario-favorito';
const card = page => page.getByRole('region', { name: 'Cenário favorito', exact: true });
const selecionar = (page, nome) => page.getByRole('button', { name: `Selecionar cenário ${nome}`, exact: true });
const salvar = page => card(page).getByRole('button', { name: 'Favoritar cenário atual', exact: true });
const status = page => card(page).getByRole('status');
const armazenado = page => page.evaluate(key => localStorage.getItem(key), chave);

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('inicia sem favorito e com controle acessível', async ({ page }) => {
  await expect(status(page)).toHaveText('Nenhum cenário favorito salvo.');
  await expect(salvar(page)).toHaveAttribute('aria-pressed', 'false');
  await expect(card(page).getByRole('button', { name: 'Aplicar favorito' })).toHaveCount(0);
  await expect(selecionar(page, 'Foco')).toHaveAttribute('aria-pressed', 'true');
});

for (const [nome, id] of [['Foco', 'foco'], ['Aconchego', 'aconchego'], ['Criatividade', 'criatividade']]) {
  test(`salva ${nome} e recupera após recarregar`, async ({ page }) => {
    await selecionar(page, nome).click();
    await salvar(page).click();
    await expect(status(page)).toHaveText(`Favorito: ${nome}`);
    await expect(card(page).getByRole('button', { name: 'Remover favorito' })).toHaveAttribute('aria-pressed', 'true');
    await expect.poll(() => armazenado(page)).toBe(id);
    await page.reload();
    await expect(status(page)).toHaveText(`Favorito: ${nome}`);
    await expect(selecionar(page, 'Foco')).toHaveAttribute('aria-pressed', 'true');
  });
}

test('trocar seleção preserva favorito e aplicar atualiza seleção e prévia', async ({ page }) => {
  await selecionar(page, 'Aconchego').click();
  await salvar(page).click();
  await selecionar(page, 'Criatividade').click();
  await expect(status(page)).toHaveText('Favorito: Aconchego');
  await expect(salvar(page)).toHaveAttribute('aria-pressed', 'false');
  await card(page).getByRole('button', { name: 'Aplicar favorito' }).click();
  await expect(selecionar(page, 'Aconchego')).toHaveAttribute('aria-pressed', 'true');
  await expect(selecionar(page, 'Criatividade')).toHaveAttribute('aria-pressed', 'false');
  await expect(page.locator('#experiencias').getByRole('img', { name: 'Luminária Nuvem Aura no cenário Aconchego' })).toBeVisible();
  await expect(card(page).getByRole('button', { name: 'Aplicar favorito' })).toHaveCount(0);
});

test('substitui o único favorito pelo cenário atual', async ({ page }) => {
  await salvar(page).click();
  await selecionar(page, 'Criatividade').click();
  await salvar(page).click();
  await expect(status(page)).toHaveText('Favorito: Criatividade');
  await page.reload();
  await expect(status(page)).toHaveText('Favorito: Criatividade');
});

for (const outroSelecionado of [false, true]) {
  test(`remove favorito ${outroSelecionado ? 'com outro cenário selecionado' : 'com o próprio selecionado'} e mantém remoção`, async ({ page }) => {
    await salvar(page).click();
    if (outroSelecionado) await selecionar(page, 'Aconchego').click();
    await card(page).getByRole('button', { name: 'Remover favorito', exact: true }).click();
    await expect(status(page)).toHaveText('Nenhum cenário favorito salvo.');
    await expect.poll(() => armazenado(page)).toBe(null);
    await page.reload();
    await expect(status(page)).toHaveText('Nenhum cenário favorito salvo.');
  });
}

test('ignora identificador inválido salvo no navegador', async ({ page }) => {
  await page.evaluate(key => localStorage.setItem(key, 'inexistente'), chave);
  await page.reload();
  await expect(status(page)).toHaveText('Nenhum cenário favorito salvo.');
  await salvar(page).click();
  await expect(status(page)).toHaveText('Favorito: Foco');
});

test('armazenamento indisponível mantém escolha em memória e informa limitação', async ({ page }) => {
  await page.addInitScript(() => {
    for (const metodo of ['getItem', 'setItem', 'removeItem']) {
      Storage.prototype[metodo] = () => { throw new DOMException('Bloqueado', 'SecurityError'); };
    }
  });
  await page.reload();
  await salvar(page).click();
  await expect(status(page)).toHaveText('Favorito: Foco');
  await expect(card(page).getByRole('alert')).toContainText('apenas nesta visita');
  await card(page).getByRole('button', { name: 'Remover favorito' }).click();
  await expect(status(page)).toHaveText('Nenhum cenário favorito salvo.');
});

test('permite favoritar pelo teclado e mantém controles dentro da tela', async ({ page }) => {
  await salvar(page).focus();
  await page.keyboard.press('Enter');
  await expect(status(page)).toHaveText('Favorito: Foco');
  await selecionar(page, 'Aconchego').click();
  await card(page).scrollIntoViewIfNeeded();
  for (const botao of await card(page).getByRole('button').all()) {
    await expect(botao).toBeVisible();
    const caixa = await botao.boundingBox();
    expect(caixa.x).toBeGreaterThanOrEqual(0);
    expect(caixa.x + caixa.width).toBeLessThanOrEqual(page.viewportSize().width);
  }
  if (test.info().project.name === 'celular-chromium') {
    await card(page).screenshot({ path: 'docs/evidencias/favorito-celular.png' });
  }
});
