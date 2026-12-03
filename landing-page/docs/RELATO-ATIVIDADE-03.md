# Atividade 03 — Cenário favorito com testes Playwright

Data da sessão: 03/12/2026.

## Proposta

A landing page apresenta a luminária conceitual Nuvem Aura e três atmosferas: Foco, Aconchego e Criatividade. A nova funcionalidade permite guardar uma dessas atmosferas como favorita, recuperá-la em outra visita no mesmo navegador, aplicá-la à prévia e removê-la.

O [prompt em linguagem natural](PROMPT-ATIVIDADE-03.md) registra as regras e as solicitações de validação e criação dos testes. A escolha foi feita para complementar a exploração do produto já existente.

## Implementação

- `src/components/FavoriteScenario/FavoriteScenario.jsx`: controle do favorito e persistência na chave `nuvem-aura:cenario-favorito` do localStorage.
- `src/components/FavoriteScenario/FavoriteScenario.module.css`: apresentação consistente com a página e botões adaptados ao celular.
- `src/pages/LandingPage/LandingPage.jsx`: integração na seção Experiências usando a mesma função que atualiza a seleção e a prévia.
- `playwright.config.js`: Chromium em desktop e emulação Pixel 7, servidor Vite automático, contextos isolados, sem tentativas extras e evidências em caso de falha.
- `tests/favorito.spec.js`: 11 casos executados em cada projeto, totalizando 22 testes.
- `scripts/playwright.mjs`: execução com os navegadores instalados dentro de `node_modules/.cache/ms-playwright`.

Só existe um favorito por navegador/origem. Selecionar outro cenário não altera o favorito; favoritar outro substitui o anterior. Recarregar recupera o favorito, mas inicia a seleção em Foco. O usuário pode aplicar a atmosfera salva. Identificadores inválidos são ignorados; armazenamento bloqueado mantém a escolha em memória e exibe aviso.

## Validação inicial antes da suíte

Após implementar a funcionalidade, foi executado um roteiro exploratório com Playwright, preservado em `scripts/validar-favorito.mjs`:

1. Abrir a página em um contexto novo e verificar o estado sem favorito.
2. Selecionar Aconchego e salvar como favorito.
3. Recarregar e verificar a recuperação de Aconchego.
4. Aplicar o favorito e verificar o cenário selecionado.
5. Selecionar Criatividade e substituir o favorito.
6. Remover, recarregar e confirmar que continua sem favorito.

Resultado observado: **validação inicial aprovada**, código de saída 0. [Log original](evidencias/validacao-inicial.txt).

## Suíte automatizada

A suíte foi criada após a aprovação da validação inicial. Ela cobre:

- Estado inicial e atributos acessíveis dos botões.
- Salvamento e recuperação de cada um dos três cenários.
- Troca de seleção sem modificar favorito e aplicação na prévia visual.
- Substituição do único favorito, incluindo recarga.
- Remoção com o próprio cenário selecionado e com outro selecionado, incluindo recarga.
- Identificador inválido no armazenamento.
- Falha de leitura, escrita e remoção no armazenamento.
- Uso pelo teclado e limites horizontais dos controles em desktop/celular.

Os testes verificam a interface por nomes e papéis acessíveis. A persistência também é conferida diretamente no localStorage. Cada teste usa um contexto isolado, sem depender da ordem ou de dados dos anteriores.

Execução antes da alteração intencional: `npm run test:e2e`.

Resultado: **22 aprovados**, código de saída 0, 34,2 segundos. [Log original](evidencias/testes-antes.txt).

## Falha introduzida e detectada

Foi alterada temporariamente a linha de escrita em `FavoriteScenario.jsx`:

```diff
- if (id) localStorage.setItem(STORAGE_KEY, id);
+ if (id) localStorage.setItem(STORAGE_KEY, 'foco');
```

A falha mantém a indicação correta em memória durante a visita, mas grava sempre Foco, contrariando as regras de persistência e substituição do prompt. O [patch da alteração](evidencias/falha-intencional.patch) foi guardado como evidência; a implementação final está restaurada.

Foi executado novamente `npm run test:e2e`, com a mesma suíte e as mesmas asserções.

Resultado: **6 reprovados e 16 aprovados**, código de saída 1, aproximadamente 1,1 minuto. [Log completo](evidencias/testes-com-falha.txt).

| Casos que falharam | Desktop | Celular | Evidência |
| --- | --- | --- | --- |
| Salvar Aconchego | Reprovado | Reprovado | Esperado `aconchego`, recebido `foco` no armazenamento |
| Salvar Criatividade | Reprovado | Reprovado | Esperado `criatividade`, recebido `foco` no armazenamento |
| Substituir favorito por Criatividade | Reprovado | Reprovado | Após recarregar, esperado “Favorito: Criatividade”, recebido “Favorito: Foco” |

Salvar Foco continua passando porque coincide com o valor incorreto fixado. Os fluxos em memória também continuam funcionando. As seis reprovações demonstram que a suíte identifica a mudança de comportamento especificada.

Uma [captura da falha após recarregar](evidencias/falha-persistencia.png) e um [trace do Playwright](evidencias/falha-persistencia-trace.zip) foram preservados. Para abrir o trace, com as dependências instaladas:

```sh
node scripts/playwright.mjs show-trace docs/evidencias/falha-persistencia-trace.zip
```

## Restauração e verificação final

A escrita foi restaurada para `localStorage.setItem(STORAGE_KEY, id)`. Os testes não foram enfraquecidos nem modificados para aceitar o defeito. O build de produção passou após a restauração.

Resultado final: **22 aprovados**, código de saída 0, 31,9 segundos. [Log completo](evidencias/testes-restaurados.txt). O código entregue contém a gravação correta.

Capturas da interface correta:

- [Desktop](evidencias/favorito-desktop.png).
- [Celular](evidencias/favorito-celular.png).

Os testes foram executados no Windows com Chromium. O projeto de celular usa emulação; não foi validado em aparelho físico, Firefox ou Safari. Os avisos de `NO_COLOR`/`FORCE_COLOR` nos logs são avisos do ambiente de execução.

## Reprodução

Consultar os comandos de instalação e execução no [README](../README.md). `npm run test:e2e` inicia o servidor automaticamente quando necessário. `npm run test:e2e:report` abre o relatório HTML da execução mais recente; ele é gerado localmente e ignorado pelo Git. Os logs e as evidências desta atividade ficam em `docs/evidencias`.

Para reproduzir o experimento, substituir temporariamente o argumento `id` de `localStorage.setItem` por `'foco'`, executar a suíte, restaurar `id` e executar novamente. Não deixar a falha na versão entregue.

## Entrega no Moodle

### Relatórios HTML do Playwright

Para complementar os logs da sessão inicial, o experimento foi repetido com relatórios HTML separados gerados pelo Playwright. Consulte [as instruções](relatorios-playwright/LEIA-ME.txt):

- [Implementação correta](relatorios-playwright/01-implementacao-correta/index.html).
- [Execução após a alteração intencional](relatorios-playwright/02-falha-intencional/index.html), com esperado/recebido, capturas e traces.
- [Execução após restaurar o código](relatorios-playwright/03-codigo-restaurado/index.html).

As pastas devem ser preservadas integralmente para manter os anexos dos relatórios. O pacote `RELATORIOS-PLAYWRIGHT.zip` reúne as três execuções e as instruções de consulta.

O remoto configurado no checkout é `https://github.com/Cesar409-dot/Landing-Page-.git`. É necessário publicar as alterações e conferir o acesso público antes da entrega. Este relato não comprova publicação remota.

O enunciado também exige o arquivo da conversa gerado por `/export`. Esse export não foi gerado por uma ferramenta nesta sessão e deve ser realizado ao final da interação. Este relato e seus anexos são documentação complementar, não um export integral da conversa. Em dupla, ambos devem entregar o link e o export no Moodle.
