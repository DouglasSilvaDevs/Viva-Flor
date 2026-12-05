# Cardápio Viva Flor

Projeto estático do cardápio de mesa, pronto para hospedagem no GitHub Pages. Não é necessário instalar dependências nem executar um processo de build.

## Arquivos

- `index.html`: estrutura da página.
- `css/cardapio.css`: estilos, responsividade e transições.
- `js/cardapio.js`: navegação, seleção de produtos, pedido e impressão.
- `js/paginas.js`: categorias e nomes dos itens do cardápio.
- `js/detalhes.js`: descrições e opções de porção ou preparo.
- `assets/imagens/`: logo, arte do cabeçalho e fotos dos pratos e bebidas.
- `assets/fontes/`: fontes usadas na página e suas licenças.

Os preços de parte dos produtos estão no início de `js/cardapio.js`; preços que dependem de opções estão em `js/detalhes.js`. Confira os valores com o estabelecimento antes de usar o cardápio para pedidos reais.

## Publicar no GitHub Pages

1. Crie um novo repositório no GitHub. Para usar o Pages com GitHub Free, deixe o repositório público.
2. Descompacte o arquivo e envie **o conteúdo desta pasta** para a raiz do repositório, preservando as pastas `css`, `js` e `assets`. O arquivo `index.html` deve ficar na raiz do repositório, junto dessas pastas. Não envie apenas o arquivo ZIP.
3. No repositório, acesse **Settings → Pages**.
4. Em **Build and deployment**, escolha **Deploy from a branch**. Selecione a branch `main`, a pasta **/(root)** e clique em **Save**.
5. Aguarde a publicação. O endereço aparecerá na própria página **Settings → Pages**.

Se preferir enviar os arquivos pelo terminal, abra esta pasta e use os comandos abaixo. Substitua `SEU_USUARIO` e `SEU_REPOSITORIO` pelos dados do repositório que você criou:

```bash
git init
git add .
git commit -m "Adiciona cardápio Viva Flor"
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/SEU_REPOSITORIO.git
git push -u origin main
```

## Funcionamento atual

Esta versão permite montar um pedido no navegador e abrir a janela de impressão de uma comanda. Os dados ficam no navegador do próprio dispositivo: não há sincronização entre aparelhos nem envio automático à cozinha, à impressora ou ao PDV. A integração com o PDV e o teste com a impressora ainda precisam ser feitos.
