# Guia de Usuario - CRUD de Usuarios

Este programa permite cadastrar, listar, editar, remover, buscar e ordenar usuarios usando nome e idade.

 Como abrir o programa

1. Abra o arquivo `index.html` no navegador.
2. A tela principal vai mostrar o cadastro de usuarios.

## Como cadastrar um usuario

1. Digite o nome no campo **Nome**.
2. Digite a idade no campo **Idade**.
3. Clique no botao **Salvar**.

O usuario cadastrado vai aparecer na lista abaixo.

 Validacao

O sistema faz algumas verificacoes antes de salvar:

- o campo nome nao pode ficar vazio;
- o campo idade nao pode ficar vazio;
- a idade minima permitida e 18 anos.

Se alguma informacao estiver errada, o sistema mostra um alerta.

 Como editar um usuario

1. Na lista de usuarios, clique no botao **Editar**.
2. Os dados do usuario vao voltar para os campos de nome e idade.
3. Altere as informacoes desejadas.
4. Clique em **Salvar**.

Depois disso, o usuario sera atualizado na lista.

Como remover um usuario

1. Na lista de usuarios, clique no botao **Remover**.
2. O usuario sera apagado da lista.

 Como buscar usuarios

1. Escolha no seletor se deseja buscar por **nome** ou por **idade**.
2. Digite o texto ou numero no campo de busca.

A lista sera filtrada automaticamente conforme a busca.

 Como ordenar usuarios

Use os botoes de ordenacao:

- **A-Z**: organiza os usuarios pelo nome em ordem alfabetica.
- **Mais recente**: mostra primeiro os usuarios cadastrados por ultimo.
- **Mais antigo**: mostra primeiro os usuarios cadastrados primeiro.

 Observacao:

Os dados ficam salvos apenas enquanto a pagina esta aberta. Se atualizar ou fechar a pagina, a lista sera apagada.
