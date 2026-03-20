## Como o app funciona

Este projeto é uma CLI em Node.js que lê um arquivo `.txt`, identifica palavras repetidas por parágrafo e gera um arquivo de saída com o resultado.

### Fluxo da aplicação

1. O usuário executa o comando passando:
   - `--texto`: caminho do arquivo de texto de entrada
   - `--destino`: pasta onde o resultado será salvo

2. A CLI valida os argumentos.  
   Se faltar algum, mostra mensagem de erro e ajuda do comando.

3. O arquivo é lido e processado:
   - o texto é convertido para minúsculas
   - é dividido por linhas (cada linha é tratada como um parágrafo)
   - pontuações são removidas das palavras
   - apenas palavras com 3+ caracteres entram na contagem
   - a contagem é feita por parágrafo

4. O resultado final mantém somente palavras com mais de 1 ocorrência em cada parágrafo.

5. A aplicação cria (se necessário) a pasta de destino e salva o arquivo `resultado.txt`.

6. Erros são tratados com mensagens amigáveis:
   - `ENOENT` → `Arquivo não encontrado`
   - demais erros → `Erro na aplicação`

---

## Exemplo de uso

```bash
node src/cli.js -t arquivos/texto-kanban.txt -d ./resultados
