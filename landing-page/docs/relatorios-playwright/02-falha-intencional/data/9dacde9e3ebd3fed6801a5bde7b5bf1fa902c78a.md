# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: favorito.spec.js >> salva Aconchego e recupera após recarregar
- Location: tests\favorito.spec.js:22:3

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: "aconchego"
Received: "foco"

Call Log:
- Timeout 5000ms exceeded while waiting on the predicate
```

# Page snapshot

```yaml
- generic [ref=e3]:
  - link "Pular para o conteúdo principal" [ref=e4] [cursor=pointer]:
    - /url: "#conteudo-principal"
  - banner [ref=e5]:
    - generic [ref=e6]:
      - link "NUVEM - Início" [ref=e7] [cursor=pointer]:
        - /url: "#topo"
        - generic [ref=e12]: NUVEM
      - navigation "Navegação principal" [ref=e13]:
        - list [ref=e14]:
          - listitem [ref=e15]:
            - link "Produto" [ref=e16] [cursor=pointer]:
              - /url: "#produto"
          - listitem [ref=e17]:
            - link "Benefícios" [ref=e18] [cursor=pointer]:
              - /url: "#beneficios"
          - listitem [ref=e19]:
            - link "Como funciona" [ref=e20] [cursor=pointer]:
              - /url: "#como-funciona"
          - listitem [ref=e21]:
            - link "Avaliações" [ref=e22] [cursor=pointer]:
              - /url: "#avaliacoes"
          - listitem [ref=e23]:
            - link "FAQ" [ref=e24] [cursor=pointer]:
              - /url: "#faq"
        - button "Quero minha Nuvem" [ref=e25]
      - button "Abrir menu" [ref=e26] [cursor=pointer]
  - main [ref=e31]:
    - region "Seu espaço merece umanova atmosfera." [ref=e32]:
      - generic [ref=e34]:
        - generic [ref=e35]: ILUMINAÇÃO QUE ACOMPANHA VOCÊ
        - heading "Seu espaço merece umanova atmosfera." [level=1] [ref=e36]
        - paragraph [ref=e37]: Conheça a Nuvem Aura, a luminária que transforma a luz do seu ambiente para acompanhar seus momentos de foco, criatividade e descanso.
        - generic [ref=e38]:
          - generic [ref=e39]: Design autoral
          - generic [aria-hidden] [ref=e40]: •
          - generic [ref=e41]: Cenários personalizáveis
          - generic [aria-hidden] [ref=e42]: •
          - generic [ref=e43]: Feita para o seu espaço
        - generic [ref=e44]:
          - button "Descobrir a Nuvem Aura" [ref=e45] [cursor=pointer]
          - button "Ver como funciona" [ref=e46] [cursor=pointer]
    - region "Mais do que iluminar.Transformar o ambiente." [ref=e58]:
      - generic [ref=e59]:
        - generic [ref=e60]:
          - generic [ref=e61]: CONHEÇA SUA NOVA COMPANHIA
          - heading "Mais do que iluminar.Transformar o ambiente." [level=2] [ref=e62]
          - paragraph [ref=e63]: A Nuvem Aura foi pensada para quem acredita que os pequenos detalhes fazem diferença. Com diferentes cenários de iluminação, ela ajuda a criar a atmosfera ideal para cada momento do seu dia.
        - generic [ref=e64]:
          - img "Luminária Nuvem Aura no cenário Aconchego" [ref=e66]
          - list [ref=e76]:
            - listitem [ref=e77]:
              - generic [ref=e82]:
                - heading "Design minimalista" [level=3] [ref=e83]
                - paragraph [ref=e84]: Um objeto decorativo que combina com diferentes ambientes.
            - listitem [ref=e85]:
              - generic [ref=e90]:
                - heading "Cenários personalizáveis" [level=3] [ref=e91]
                - paragraph [ref=e92]: Escolha entre diferentes atmosferas de iluminação.
            - listitem [ref=e93]:
              - generic [ref=e98]:
                - heading "Experiência simples" [level=3] [ref=e99]
                - paragraph [ref=e100]: Uma proposta de uso intuitiva, sem configurações complicadas.
    - region "A luz certa muda asensação do ambiente." [ref=e101]:
      - generic [ref=e102]:
        - generic [ref=e103]:
          - generic [ref=e104]: BENEFÍCIOS
          - heading "A luz certa muda asensação do ambiente." [level=2] [ref=e105]
        - list [ref=e106]:
          - article [ref=e107]:
            - heading "Foco" [level=3] [ref=e112]
            - paragraph [ref=e113]: Uma iluminação visualmente equilibrada para acompanhar seus momentos de estudo, leitura ou trabalho.
          - article [ref=e114]:
            - heading "Relaxamento" [level=3] [ref=e119]
            - paragraph [ref=e120]: Uma atmosfera suave para desacelerar e aproveitar o fim do dia.
          - article [ref=e121]:
            - heading "Criatividade" [level=3] [ref=e126]
            - paragraph [ref=e127]: Cores e composições visuais para dar personalidade ao seu espaço.
          - article [ref=e128]:
            - heading "Decoração" [level=3] [ref=e134]
            - paragraph [ref=e135]: Um design pensado para fazer parte do ambiente mesmo quando a luz está apagada.
    - region "Qual é oclima de hoje?" [ref=e136]:
      - generic [ref=e137]:
        - generic [ref=e138]:
          - generic [ref=e139]: EXPERIÊNCIAS
          - heading "Qual é oclima de hoje?" [level=2] [ref=e140]
          - paragraph [ref=e141]: Escolha uma atmosfera e descubra como a Nuvem Aura pode transformar visualmente seu espaço.
        - generic [ref=e142]:
          - generic [ref=e143]:
            - img "Luminária Nuvem Aura no cenário Aconchego" [ref=e144]
            - generic [ref=e154]:
              - generic [ref=e155]: Aconchego
              - paragraph [ref=e156]: Tons quentes para deixar o ambiente mais acolhedor.
          - generic [ref=e157]:
            - group "Seleção de cenários de iluminação" [ref=e158]:
              - button "Selecionar cenário Foco" [ref=e159] [cursor=pointer]:
                - generic [ref=e161]: Foco
              - button "Selecionar cenário Aconchego" [pressed] [ref=e162] [cursor=pointer]:
                - generic [ref=e164]: Aconchego
              - button "Selecionar cenário Criatividade" [ref=e165] [cursor=pointer]:
                - generic [ref=e167]: Criatividade
            - region "Cenário favorito" [ref=e168]:
              - heading "Seu cenário favorito" [level=3] [ref=e169]
              - status [ref=e170]: "Favorito: Aconchego"
              - button "Remover favorito" [active] [pressed] [ref=e172] [cursor=pointer]
              - paragraph [ref=e173]: Salve uma atmosfera para encontrar de novo neste navegador.
            - paragraph [ref=e174]: A interação acima é uma simulação visual do conceito do produto. A Nuvem Aura é um produto fictício para fins demonstrativos.
    - region "Do seu jeito.Em poucos passos." [ref=e175]:
      - generic [ref=e176]:
        - generic [ref=e177]:
          - generic [ref=e178]: COMO FUNCIONA
          - heading "Do seu jeito.Em poucos passos." [level=2] [ref=e179]
        - list [ref=e180]:
          - article [ref=e181]:
            - generic [ref=e182]: "01"
            - heading "Escolha seu momento" [level=3] [ref=e187]
            - paragraph [ref=e188]: Decida se o ambiente pede foco, aconchego ou uma dose de criatividade.
          - article [ref=e189]:
            - generic [ref=e190]: "02"
            - heading "Selecione seu cenário" [level=3] [ref=e195]
            - paragraph [ref=e196]: Explore as opções de iluminação e encontre a combinação que combina com você.
          - article [ref=e197]:
            - generic [ref=e198]: "03"
            - heading "Aproveite a atmosfera" [level=3] [ref=e203]
            - paragraph [ref=e204]: Deixe a iluminação completar a experiência do seu espaço.
    - region "Pensada para combinar coma sua rotina." [ref=e205]:
      - generic [ref=e206]:
        - generic [ref=e207]:
          - generic [ref=e208]: DIFERENCIAIS
          - heading "Pensada para combinar coma sua rotina." [level=2] [ref=e209]
        - list [ref=e222]:
          - listitem [ref=e223]:
            - generic [ref=e224]: "01"
            - paragraph [ref=e225]: Visual que combina com diferentes estilos de decoração.
          - listitem [ref=e226]:
            - generic [ref=e227]: "02"
            - paragraph [ref=e228]: Cenários de iluminação para diferentes momentos.
          - listitem [ref=e229]:
            - generic [ref=e230]: "03"
            - paragraph [ref=e231]: Experiência intuitiva e fácil de explorar.
    - region "Pequenos detalhes.Novas experiências." [ref=e232]:
      - generic [ref=e233]:
        - generic [ref=e234]:
          - generic [ref=e235]: AVALIAÇÕES
          - heading "Pequenos detalhes.Novas experiências." [level=2] [ref=e236]
        - list [ref=e237]:
          - article [ref=e238]:
            - 'generic "Avaliação demonstrativa: 5 de 5 estrelas" [ref=e239]'
            - paragraph [ref=e250]: "\"Gostei da ideia de ter uma iluminação diferente para cada momento. A proposta combina muito com meu cantinho de estudos.\""
            - generic [ref=e256]:
              - generic [ref=e257]: Marina
              - generic [ref=e258]: estudante
            - generic [ref=e259]: Depoimento demonstrativo
          - article [ref=e260]:
            - 'generic "Avaliação demonstrativa: 5 de 5 estrelas" [ref=e261]'
            - paragraph [ref=e272]: "\"O design é o que mais chama minha atenção. Parece um objeto de decoração que também cria diferentes atmosferas.\""
            - generic [ref=e278]:
              - generic [ref=e279]: Lucas
              - generic [ref=e280]: designer
            - generic [ref=e281]: Depoimento demonstrativo
          - article [ref=e282]:
            - 'generic "Avaliação demonstrativa: 5 de 5 estrelas" [ref=e283]'
            - paragraph [ref=e294]: "\"Adorei o conceito de adaptar visualmente o ambiente ao longo do dia, sem complicar a experiência.\""
            - generic [ref=e300]:
              - generic [ref=e301]: Ana
              - generic [ref=e302]: profissional em home office
            - generic [ref=e303]: Depoimento demonstrativo
    - region "Seu próximodetalhe favorito." [ref=e304]:
      - generic [ref=e305]:
        - generic [ref=e306]:
          - generic [ref=e307]: ENCONTRE SUA NOVA ATMOSFERA
          - heading "Seu próximodetalhe favorito." [level=2] [ref=e308]
          - paragraph [ref=e309]: Leve a proposta da Nuvem Aura para o seu espaço.
        - generic [ref=e310]:
          - generic [ref=e311]:
            - generic [ref=e312]: Preço anterior
            - generic [ref=e313]: R$ 349,90
            - generic [ref=e314]: Preço conceitual
            - generic [ref=e315]:
              - generic [ref=e316]: R$
              - generic [ref=e317]: 279,90
            - generic [ref=e318]: até 6x de R$ 46,65 sem juros
          - list [ref=e319]:
            - listitem [ref=e320]:
              - generic [aria-hidden] [ref=e321]: ✓
              - text: Design minimalista
            - listitem [ref=e322]:
              - generic [aria-hidden] [ref=e323]: ✓
              - text: Três cenários demonstrativos
            - listitem [ref=e324]:
              - generic [aria-hidden] [ref=e325]: ✓
              - text: Experiência visual personalizável
            - listitem [ref=e326]:
              - generic [aria-hidden] [ref=e327]: ✓
              - text: Produto conceitual para fins acadêmicos
          - button "Quero conhecer a Nuvem Aura" [ref=e328] [cursor=pointer]
          - paragraph [ref=e329]: Valores e parcelamento são parte de uma oferta fictícia de demonstração. Nenhum pagamento real é processado.
    - region "Tudo o que vocêquer saber." [ref=e330]:
      - generic [ref=e331]:
        - generic [ref=e332]:
          - generic [ref=e333]: FAQ
          - heading "Tudo o que vocêquer saber." [level=2] [ref=e334]
        - region "Perguntas frequentes" [ref=e335]:
          - group [ref=e336]:
            - generic "A Nuvem Aura é um produto real?" [ref=e337] [cursor=pointer]
          - group [ref=e342]:
            - generic "Como funcionam os cenários de iluminação?" [ref=e343] [cursor=pointer]
          - group [ref=e348]:
            - generic "Preciso instalar algum aplicativo?" [ref=e349] [cursor=pointer]
          - group [ref=e354]:
            - generic "Posso comprar a luminária nesta página?" [ref=e355] [cursor=pointer]
          - group [ref=e360]:
            - generic "A página armazena meus dados?" [ref=e361] [cursor=pointer]
          - group [ref=e366]:
            - generic "Em quais ambientes ela pode ser utilizada?" [ref=e367] [cursor=pointer]
    - region "Seu espaço também podecontar uma história." [ref=e372]:
      - generic [ref=e373]:
        - heading "Seu espaço também podecontar uma história." [level=2] [ref=e374]
        - paragraph [ref=e375]: Descubra novas possibilidades para transformar a atmosfera dos seus momentos.
        - button "Explorar a Nuvem Aura" [ref=e376] [cursor=pointer]
  - contentinfo [ref=e377]:
    - generic [ref=e378]:
      - generic [ref=e379]:
        - generic [ref=e380]:
          - link "NUVEM - Início" [ref=e381] [cursor=pointer]:
            - /url: "#topo"
            - generic [ref=e386]: NUVEM
          - paragraph [ref=e387]: Iluminação que transforma atmosferas. Seu espaço. Seu ritmo. Sua luz.
          - paragraph [ref=e388]: A Nuvem Aura é um produto conceitual fictício desenvolvido para fins acadêmicos. As avaliações e depoimentos são demonstrações e não representam clientes reais.
        - navigation "Navegação do rodapé" [ref=e389]:
          - heading "Navegação" [level=4] [ref=e390]
          - list [ref=e391]:
            - listitem [ref=e392]:
              - link "Produto" [ref=e393] [cursor=pointer]:
                - /url: "#produto"
            - listitem [ref=e394]:
              - link "Benefícios" [ref=e395] [cursor=pointer]:
                - /url: "#beneficios"
            - listitem [ref=e396]:
              - link "Como funciona" [ref=e397] [cursor=pointer]:
                - /url: "#como-funciona"
            - listitem [ref=e398]:
              - link "Avaliações" [ref=e399] [cursor=pointer]:
                - /url: "#avaliacoes"
            - listitem [ref=e400]:
              - link "FAQ" [ref=e401] [cursor=pointer]:
                - /url: "#faq"
      - generic [ref=e402]:
        - paragraph [ref=e403]: © 2026 NUVEM. Todos os direitos reservados.
        - paragraph [ref=e404]: Projeto acadêmico — Landing page de produto fictício
```

# Test source

```ts
  1   | import { test, expect } from '@playwright/test';
  2   | 
  3   | const chave = 'nuvem-aura:cenario-favorito';
  4   | const card = page => page.getByRole('region', { name: 'Cenário favorito', exact: true });
  5   | const selecionar = (page, nome) => page.getByRole('button', { name: `Selecionar cenário ${nome}`, exact: true });
  6   | const salvar = page => card(page).getByRole('button', { name: 'Favoritar cenário atual', exact: true });
  7   | const status = page => card(page).getByRole('status');
  8   | const armazenado = page => page.evaluate(key => localStorage.getItem(key), chave);
  9   | 
  10  | test.beforeEach(async ({ page }) => {
  11  |   await page.goto('/');
  12  | });
  13  | 
  14  | test('inicia sem favorito e com controle acessível', async ({ page }) => {
  15  |   await expect(status(page)).toHaveText('Nenhum cenário favorito salvo.');
  16  |   await expect(salvar(page)).toHaveAttribute('aria-pressed', 'false');
  17  |   await expect(card(page).getByRole('button', { name: 'Aplicar favorito' })).toHaveCount(0);
  18  |   await expect(selecionar(page, 'Foco')).toHaveAttribute('aria-pressed', 'true');
  19  | });
  20  | 
  21  | for (const [nome, id] of [['Foco', 'foco'], ['Aconchego', 'aconchego'], ['Criatividade', 'criatividade']]) {
  22  |   test(`salva ${nome} e recupera após recarregar`, async ({ page }) => {
  23  |     await selecionar(page, nome).click();
  24  |     await salvar(page).click();
  25  |     await expect(status(page)).toHaveText(`Favorito: ${nome}`);
  26  |     await expect(card(page).getByRole('button', { name: 'Remover favorito' })).toHaveAttribute('aria-pressed', 'true');
> 27  |     await expect.poll(() => armazenado(page)).toBe(id);
      |                                               ^ Error: expect(received).toBe(expected) // Object.is equality
  28  |     await page.reload();
  29  |     await expect(status(page)).toHaveText(`Favorito: ${nome}`);
  30  |     await expect(selecionar(page, 'Foco')).toHaveAttribute('aria-pressed', 'true');
  31  |   });
  32  | }
  33  | 
  34  | test('trocar seleção preserva favorito e aplicar atualiza seleção e prévia', async ({ page }) => {
  35  |   await selecionar(page, 'Aconchego').click();
  36  |   await salvar(page).click();
  37  |   await selecionar(page, 'Criatividade').click();
  38  |   await expect(status(page)).toHaveText('Favorito: Aconchego');
  39  |   await expect(salvar(page)).toHaveAttribute('aria-pressed', 'false');
  40  |   await card(page).getByRole('button', { name: 'Aplicar favorito' }).click();
  41  |   await expect(selecionar(page, 'Aconchego')).toHaveAttribute('aria-pressed', 'true');
  42  |   await expect(selecionar(page, 'Criatividade')).toHaveAttribute('aria-pressed', 'false');
  43  |   await expect(page.locator('#experiencias').getByRole('img', { name: 'Luminária Nuvem Aura no cenário Aconchego' })).toBeVisible();
  44  |   await expect(card(page).getByRole('button', { name: 'Aplicar favorito' })).toHaveCount(0);
  45  | });
  46  | 
  47  | test('substitui o único favorito pelo cenário atual', async ({ page }) => {
  48  |   await salvar(page).click();
  49  |   await selecionar(page, 'Criatividade').click();
  50  |   await salvar(page).click();
  51  |   await expect(status(page)).toHaveText('Favorito: Criatividade');
  52  |   await page.reload();
  53  |   await expect(status(page)).toHaveText('Favorito: Criatividade');
  54  | });
  55  | 
  56  | for (const outroSelecionado of [false, true]) {
  57  |   test(`remove favorito ${outroSelecionado ? 'com outro cenário selecionado' : 'com o próprio selecionado'} e mantém remoção`, async ({ page }) => {
  58  |     await salvar(page).click();
  59  |     if (outroSelecionado) await selecionar(page, 'Aconchego').click();
  60  |     await card(page).getByRole('button', { name: 'Remover favorito', exact: true }).click();
  61  |     await expect(status(page)).toHaveText('Nenhum cenário favorito salvo.');
  62  |     await expect.poll(() => armazenado(page)).toBe(null);
  63  |     await page.reload();
  64  |     await expect(status(page)).toHaveText('Nenhum cenário favorito salvo.');
  65  |   });
  66  | }
  67  | 
  68  | test('ignora identificador inválido salvo no navegador', async ({ page }) => {
  69  |   await page.evaluate(key => localStorage.setItem(key, 'inexistente'), chave);
  70  |   await page.reload();
  71  |   await expect(status(page)).toHaveText('Nenhum cenário favorito salvo.');
  72  |   await salvar(page).click();
  73  |   await expect(status(page)).toHaveText('Favorito: Foco');
  74  | });
  75  | 
  76  | test('armazenamento indisponível mantém escolha em memória e informa limitação', async ({ page }) => {
  77  |   await page.addInitScript(() => {
  78  |     for (const metodo of ['getItem', 'setItem', 'removeItem']) {
  79  |       Storage.prototype[metodo] = () => { throw new DOMException('Bloqueado', 'SecurityError'); };
  80  |     }
  81  |   });
  82  |   await page.reload();
  83  |   await salvar(page).click();
  84  |   await expect(status(page)).toHaveText('Favorito: Foco');
  85  |   await expect(card(page).getByRole('alert')).toContainText('apenas nesta visita');
  86  |   await card(page).getByRole('button', { name: 'Remover favorito' }).click();
  87  |   await expect(status(page)).toHaveText('Nenhum cenário favorito salvo.');
  88  | });
  89  | 
  90  | test('permite favoritar pelo teclado e mantém controles dentro da tela', async ({ page }) => {
  91  |   await salvar(page).focus();
  92  |   await page.keyboard.press('Enter');
  93  |   await expect(status(page)).toHaveText('Favorito: Foco');
  94  |   await selecionar(page, 'Aconchego').click();
  95  |   await card(page).scrollIntoViewIfNeeded();
  96  |   for (const botao of await card(page).getByRole('button').all()) {
  97  |     await expect(botao).toBeVisible();
  98  |     const caixa = await botao.boundingBox();
  99  |     expect(caixa.x).toBeGreaterThanOrEqual(0);
  100 |     expect(caixa.x + caixa.width).toBeLessThanOrEqual(page.viewportSize().width);
  101 |   }
  102 |   if (test.info().project.name === 'celular-chromium') {
  103 |     await card(page).screenshot({ path: 'docs/evidencias/favorito-celular.png' });
  104 |   }
  105 | });
  106 | 
```