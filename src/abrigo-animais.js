import { Animal } from './animal.js';
import { Pessoa } from './pessoa.js';

class AbrigoAnimais {
  constructor() {
    this.animais = {
      'Rex': new Animal('Rex', 'cao', ['RATO', 'BOLA']),
      'Mimi': new Animal('Mimi', 'gato', ['BOLA', 'LASER']),
      'Fofo': new Animal('Fofo', 'gato', ['BOLA', 'RATO', 'LASER']),
      'Zero': new Animal('Zero', 'gato', ['RATO', 'BOLA']),
      'Bola': new Animal('Bola', 'cao', ['CAIXA', 'NOVELO']),
      'Bebe': new Animal('Bebe', 'cao', ['LASER', 'RATO', 'BOLA']),
      'Loco': new Animal('Loco', 'jabuti', ['SKATE', 'RATO'])
    };
    this.todosOsBrinquedos = new Set(Object.values(this.animais).flatMap(a => a.brinquedos));
  }

  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    try {
      this.validaEntradaAnimais(ordemAnimais.split(','));
      const p1Brinquedos = this.validaEntradaBrinquedos(brinquedosPessoa1.split(','));
      const p2Brinquedos = this.validaEntradaBrinquedos(brinquedosPessoa2.split(','));
      
      const pessoa1 = new Pessoa(1, p1Brinquedos);
      const pessoa2 = new Pessoa(2, p2Brinquedos);
      
      const resultados = [];
      const animaisConsiderados = ordemAnimais.split(',');

      for (const nomeAnimal of animaisConsiderados) {
        const animal = this.animais[nomeAnimal];
        const destino = this.decidirDestino(animal, pessoa1, pessoa2);

        resultados.push(`${animal.nome} - ${destino}`);

        if (destino === 'pessoa 1') {
          pessoa1.adotar(animal);
        } else if (destino === 'pessoa 2') {
          pessoa2.adotar(animal);
        }
      }

      return { lista: resultados.sort() };

    } catch (erro) {
      return { erro: erro.message };
    }
  }

  decidirDestino(animal, pessoa1, pessoa2) {
    const p1Pode = this.pessoaPodeAdotarAnimal(pessoa1, animal);
    const p2Pode = this.pessoaPodeAdotarAnimal(pessoa2, animal);

    if (p1Pode && p2Pode) return 'abrigo'; // em caso de empate
    if (p1Pode) return 'pessoa 1';
    if (p2Pode) return 'pessoa 2';
    return 'abrigo';
  }

  pessoaPodeAdotarAnimal(pessoa, animal) {
    // regras de adoção para uma pessoa
    if (!pessoa.podeAdotar()) return false;

    if (animal.tipo === 'gato' && !this.respeitaRegraGato(pessoa, animal)) {
      return false;
    }

    if (animal.nome === 'Loco') {
      return this.temBrinquedosParaLoco(pessoa, animal);
    }
    
    return this.temBrinquedosNaOrdem(pessoa, animal);
  }

  respeitaRegraGato(pessoa, novoGato) {
    const brinquedosDeGatosAdotados = new Set(
      pessoa.animaisAdotados
        .filter(a => a.tipo === 'gato')
        .flatMap(g => g.brinquedos)
    );
    return !novoGato.brinquedos.some(b => brinquedosDeGatosAdotados.has(b));
  }
  
  temBrinquedosNaOrdem(pessoa, animal) {
    let indiceBrinquedoAnimal = 0;
    for (const brinquedoPessoa of pessoa.brinquedos) {
      if (brinquedoPessoa === animal.brinquedos[indiceBrinquedoAnimal]) {
        indiceBrinquedoAnimal++;
      }
      if (indiceBrinquedoAnimal === animal.brinquedos.length) return true;
    }
    return false;
  }

  temBrinquedosParaLoco(pessoa, loco) {
    if (pessoa.animaisAdotados.length === 0) return false;
    const setBrinquedosPessoa = new Set(pessoa.brinquedos);
    return loco.brinquedos.every(b => setBrinquedosPessoa.has(b));
  }

  // metodos de validacao 

  validaEntradaAnimais(animais) {
    if (new Set(animais).size !== animais.length) throw new Error('Animal duplicado');
    for (const nome of animais) {
      if (!this.animais[nome]) throw new Error('Animal inválido');
    }
  }

  validaEntradaBrinquedos(brinquedos) {
    if (new Set(brinquedos).size !== brinquedos.length) throw new Error('Brinquedo inválido');
    for (const b of brinquedos) {
      if (!this.todosOsBrinquedos.has(b)) throw new Error('Brinquedo inválido');
    }
    return brinquedos;
  }
}

export { AbrigoAnimais as AbrigoAnimais };