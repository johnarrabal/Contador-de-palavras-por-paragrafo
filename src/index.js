
export function contaPalavras(texto){
  const paragrafos = extraiParagrafos(texto);
  const contagem = paragrafos.map((paragrafo) => {
    if (!paragrafo) return {};
    return verificaPalavrasDuplicadas(paragrafo);
  });
  return contagem;
}

function extraiParagrafos(texto){
  return texto.toLowerCase().split('\n');
}

  
  

function limpaPalavras(palavra) {
    return palavra.replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g, '');
  }
  


function verificaPalavrasDuplicadas(texto) {
    const listaPalavras = texto.split(/\s+/).filter(Boolean);
    const resultado = {};
    // objeto[propriedade] = valor;
    listaPalavras.forEach(palavra => {
      const palavraLimpa = limpaPalavras(palavra);
      if (palavraLimpa.length >= 3) {
        resultado[palavraLimpa] = (resultado[palavraLimpa] || 0) + 1
      }
    })
    return resultado;
  }
  

