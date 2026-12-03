# Especificação em linguagem natural

Adicionar à landing page da luminária fictícia Nuvem Aura a funcionalidade de cenário favorito, na seção Experiências, mantendo a seleção e a prévia de iluminação existentes.

1. Sem favorito salvo, mostrar “Nenhum cenário favorito salvo.” e o botão “Favoritar cenário atual”, com estado acessível não pressionado.
2. Ao favoritar, salvar o cenário selecionado (Foco, Aconchego ou Criatividade), mostrar “Favorito: [nome]” e oferecer “Remover favorito”. O botão do cenário favorito deve indicar estado pressionado.
3. Permitir apenas um favorito. Favoritar outro cenário substitui o anterior.
4. Trocar de cenário não deve alterar o favorito. Quando a seleção for diferente do favorito, oferecer “Aplicar favorito”, que atualiza a seleção e a prévia visual para o cenário salvo.
5. Guardar o favorito no localStorage, na chave `nuvem-aura:cenario-favorito`. Recarregar deve recuperar o favorito, mas a seleção inicial continua sendo Foco até o usuário aplicar sua escolha.
6. Remover deve limpar a indicação e o armazenamento. Após recarregar, o favorito deve continuar removido. Deve ser possível remover mesmo quando outro cenário estiver selecionado.
7. Um identificador inválido armazenado deve ser ignorado. Se o armazenamento estiver indisponível, manter a funcionalidade em memória e informar que a escolha vale apenas nesta visita.
8. Usar botões com nomes acessíveis e uma mensagem de status. A funcionalidade deve funcionar em desktop e celular.

## Solicitação de validação inicial

Use o Playwright para navegar pela implementação e verificar os comportamentos deste prompt antes de criar a suíte definitiva. Registre o resultado observado.

## Solicitação de criação dos testes

Após a validação inicial, crie testes automatizados com Playwright que verifiquem os comportamentos acima pela interface, com contextos isolados. Execute em desktop e celular. Depois introduza temporariamente uma falha na persistência, execute os mesmos testes sem enfraquecer as asserções, registre as falhas detectadas, restaure o código e execute novamente a suíte.
