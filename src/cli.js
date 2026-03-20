import fs from 'fs';
import path from 'path';
import trataErros from './erros/FuncoesErro.js';
import { montaSaidaArquivo } from './helpers.js';
import { contaPalavras } from './index.js';    
import { Command } from 'commander';
import chalk from 'chalk';

const program = new Command();

program
  .version('0.0.1')
  .option('-t, --texto <string>', 'caminho do texto a ser processado')
  .option('-d, --destino <string>', 'caminho da pasta onde salvar o arquivo de resultados')
  .action(async (options) => {
    const { texto, destino } = options;

    if (!texto || !destino) {
      console.error(chalk.red('erro: favor inserir caminho de origem e destino'))
      program.help();
      return;
    }

    const caminhoTexto = path.resolve(texto);
    const caminhoDestino = path.resolve(destino);

    try {
      await processaArquivo(caminhoTexto, caminhoDestino);
      console.log(chalk.green('texto processado com sucesso'));
    } catch (erro) {
      console.log('ocorreu um erro no processamento', trataErros(erro));
    }
  })

program.parse();

async function processaArquivo(texto, destino) {
  const conteudo = await fs.promises.readFile(texto, 'utf-8');
  const resultado = contaPalavras(conteudo);
  await criaESalvaArquivo(resultado, destino);
}



async function criaESalvaArquivo(listaPalavras, endereco){
  await fs.promises.mkdir(endereco, { recursive: true });
  const arquivoNovo = path.join(endereco, 'resultado.txt');
  const textoPalavras = montaSaidaArquivo(listaPalavras);
  await fs.promises.writeFile(arquivoNovo, textoPalavras);
  console.log('arquivo criado')
  console.log('operação concluída')
}