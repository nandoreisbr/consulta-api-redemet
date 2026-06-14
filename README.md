# Consulta METAR/SPECI - API REDEMET

Este projeto consiste em uma ferramenta web interativa de página única (Single Page Application - SPA) desenvolvida em HTML, CSS e JavaScript puro para realizar consultas de mensagens meteorológicas de aeródromos (**METAR** e **SPECI**) utilizando a API oficial da **REDEMET** (Rede de Meteorologia do Comando da Aeronáutica - DECEA).

## 🚀 Funcionalidades

- **Consulta Direta à API REDEMET**: Integração via requisições assíncronas HTTP (`fetch`) com os servidores da REDEMET.
- **Consulta Multi-Localidades (ICAO)**: Permite pesquisar múltiplos aeródromos simultaneamente, inserindo os códigos separados por vírgula (ex: `SBGL,SBBR,SBSP`).
- **Filtro de Período Temporal**: Seleção precisa de data/hora inicial e final por meio de seletores nativos do navegador (`datetime-local`).
- **Filtro por Tipo de Mensagem**: Opção de filtrar especificamente por mensagens do tipo **METAR**, **SPECI** ou carregar ambas (**Todos**).
- **Controle de Paginação Automática**: Percorre de forma dinâmica todas as páginas de resultados retornadas pela API até que todo o período selecionado seja processado.
- **Exportação para CSV**: Possibilidade de exportar instantaneamente todas as mensagens consultadas para um arquivo CSV formatado (`metar_redemet_[timestamp].csv`).
- **Interface Limpa e Responsiva**: Construída com CSS moderno (CSS Grid, flexbox, variáveis) para uma navegação fluida em desktops e dispositivos móveis.

## 🛠️ Como Utilizar

### Pré-requisitos
Para realizar as consultas, você precisará de uma **Chave de API (API KEY)** ativa na REDEMET. Caso não possua, você pode obtê-la gratuitamente realizando o cadastro ou consultando a documentação oficial nos links abaixo:
- 📝 **Página de Cadastro**: [Portal de APIs REDEMET](https://api-redemet.decea.mil.br/cadastro-api/)
- 📖 **Documentação da API**: [Base de Conhecimento REDEMET](https://ajuda.decea.mil.br/base-de-conhecimento/api-redemet-o-que-e/)

### Execução Local
1. Faça o clone deste repositório ou baixe o arquivo `consulta-metar-speci-api-redemet.html`.
2. Abra o arquivo `consulta-metar-speci-api-redemet.html` diretamente em qualquer navegador web moderno de sua preferência (Google Chrome, Mozilla Firefox, Microsoft Edge, Safari, etc.).
3. **Não há necessidade de instalar servidores locais, compiladores ou dependências.** O projeto é totalmente independente e executa do lado do cliente (Client-Side).

### Passo a Passo no Sistema
1. **API KEY**: Cole sua chave de acesso gerada no portal da REDEMET.
2. **Localidades ICAO**: Insira os códigos ICAO dos aeródromos que deseja buscar (ex: `SBSP,SBRJ`).
3. **Data/Hora Inicial e Final**: Insira a data e hora local do período que deseja consultar.
4. **Tipo**: Escolha se deseja buscar apenas `METAR`, apenas `SPECI` ou `Todos`.
5. **Registros por página**: Defina o tamanho do lote de registros por requisição (padrão de `100`).
6. Clique no botão **Consultar**. O painel de status e o contador exibirão o andamento da requisição em tempo real à medida que novas páginas são obtidas.
7. Após o término da consulta, clique em **Baixar CSV** para gerar um relatório em planilha eletrônica das mensagens carregadas.
8. Use o botão **Limpar** para redefinir a tabela e preparar o aplicativo para uma nova busca.

## 📁 Estrutura do Código

O projeto está concentrado em um único arquivo autônomo (`consulta-metar-speci-api-redemet.html`), composto pelas seguintes seções principais:

- **Estilos (CSS)**: Localizado na tag `<style>`, define uma identidade visual agradável com tons de azul e cinza, tabelas com linhas alternadas para leitura fácil e destaque monoespaçado para as mensagens meteorológicas cruas.
- **Formulário (HTML)**: Contém campos para entrada de parâmetros estruturados com um layout em Grid.
- **Lógica (JavaScript)**:
  - `formatarDataAPI(dataInput)`: Converte datas no formato do navegador para o formato `AAAAMMDDHH` exigido pela API da REDEMET.
  - `extrairTipo(mensagem)`: Analisa a string da mensagem recebida para distinguir se é uma mensagem do tipo `METAR` ou `SPECI`.
  - `consultar()`: Gerencia o fluxo de requisições assíncronas em loop `while` enquanto houver páginas a serem consumidas (`current_page < last_page`). Filtra e insere os dados dinamicamente no DOM da página.
  - `baixarCSV()`: Gera dinamicamente um arquivo CSV com as colunas `localidade`, `dia`, `hora`, `tipo`, `mensagem` e `recebimento`, disparando o download nativo do browser.
  - `limparTabela()`: Reseta o estado global dos resultados e limpa os elementos da tabela HTML.

## 📖 Documentação Local e Sincronização

Para permitir que o usuário acesse a documentação de forma legível e estilizada localmente (mesmo offline), criamos o arquivo `README.html`. Ele possui estilização agradável e reflete exatamente o mesmo conteúdo do `README.md`.

### Como manter o HTML atualizado:
Caso você faça alterações no arquivo `README.md`, execute o comando abaixo no terminal para sincronizar e atualizar o `README.html` automaticamente:
```bash
node build.js
```
*Este script utiliza o pacote `marked` temporariamente via `npx` para compilar a sintaxe Markdown para HTML estruturado dentro do template visual.*

### Acesso Dinâmico Inteligente:
No rodapé do painel principal (`consulta-metar-speci-api-redemet.html`), o link **Documentação do Projeto** funciona de forma inteligente:
- Se o usuário clonou o repositório completo e está executando o sistema localmente (em servidor local ou com arquivos pareados), o link abrirá o `README.html` local.
- Caso o usuário possua **apenas o arquivo HTML principal** baixado separadamente, a aplicação detecta a ausência do arquivo local ou restrições de segurança do navegador (CORS no protocolo `file://`) e redireciona o usuário de forma transparente para a documentação oficial online no repositório do GitHub.

## ⚠️ Isenção de Responsabilidade

Este é um **projeto estritamente pessoal e não governamental**. Embora consuma dados da API pública da REDEMET (DECEA), esta ferramenta não possui qualquer vínculo oficial com o Comando da Aeronáutica, com o DECEA ou com qualquer outro órgão público ou governamental.

A aplicação é disponibilizada "como está" (as-is), **sem qualquer tipo de garantia** de funcionamento, suporte ou atualização. Trata-se de uma **contribuição 100% voluntária** para a comunidade interessada em produtos meteorológicos. O uso de quaisquer dados obtidos por meio desta ferramenta para fins de planejamento de voo, tomada de decisões operacionais ou qualquer outra finalidade é de inteira responsabilidade do usuário.

## 👤 Desenvolvedor

Desenvolvido por **Fernando Reis**.
- [LinkedIn](https://www.linkedin.com/in/fernando-reis-a395aa48/)

