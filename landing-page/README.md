# Nuvem Aura

Landing page acadêmica de uma luminária fictícia, desenvolvida com React e Vite.

## Executar

```sh
npm ci
npm run dev
```

## Atividade 03 — cenário favorito e Playwright

Na seção **Experiências**, selecione uma atmosfera e clique em **Favoritar cenário atual**. É possível substituir, aplicar e remover o favorito. A escolha é preservada no navegador com localStorage; não há servidor ou cadastro de usuário.

- [Prompt e regras](docs/PROMPT-ATIVIDADE-03.md)
- [Relato das validações e da falha intencional](docs/RELATO-ATIVIDADE-03.md)
- [Testes automatizados](tests/favorito.spec.js)
- [Relatórios HTML das três etapas](docs/relatorios-playwright/LEIA-ME.txt)

Preparar o navegador (PowerShell, a partir desta pasta):

```powershell
npm ci
$env:PLAYWRIGHT_BROWSERS_PATH = Join-Path (Get-Location) 'node_modules/.cache/ms-playwright'
npx playwright install chromium
npm run test:e2e
```

Em Linux/macOS, use `PLAYWRIGHT_BROWSERS_PATH="$PWD/node_modules/.cache/ms-playwright" npx playwright install --with-deps chromium` para instalar o navegador e suas dependências.

O Playwright inicia um servidor Vite em `127.0.0.1:4173` automaticamente. Os testes usam Chromium em desktop e emulação de celular; não representam execução em aparelho físico nem cobertura de Firefox/Safari.

```sh
npm run test:e2e
npm run test:e2e:report
npm run build
```

Os relatórios preservados em `docs/relatorios-playwright` incluem a execução correta, a falha intencional com capturas/traces e a execução após restaurar o código. Para consultar a falha com o servidor do Playwright:

```sh
node scripts/playwright.mjs show-report docs/relatorios-playwright/02-falha-intencional
```

Para repetir as três etapas e gerar novos relatórios, mantenha um servidor aberto com `npm run dev -- --host 127.0.0.1 --port 4173 --strictPort` e, em outro terminal, use `node scripts/gerar-relatorios.mjs`. O script restaura o fonte correto ao terminar a etapa com defeito, mesmo se a execução retornar um erro.

A validação exploratória inicial pode ser repetida com `npm run validate:initial`, mantendo antes um servidor aberto com `npm run dev -- --host 127.0.0.1 --port 4173 --strictPort`.

## Entrega

Repositório configurado: https://github.com/Cesar409-dot/Landing-Page-

Antes da entrega, publique as alterações no GitHub e confira o acesso público. Anexe ao Moodle o link do repositório e o arquivo gerado por `/export` ao final da sessão. O relato no projeto é documentação complementar e não substitui o export da conversa exigido pelo enunciado. Em dupla, ambos devem entregar no Moodle.
