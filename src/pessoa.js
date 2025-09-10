export class Pessoa {
  constructor(numero, brinquedos) {
    this.numero = numero;
    this.brinquedos = brinquedos;
    this.animaisAdotados = [];
  }

  podeAdotar() {
    return this.animaisAdotados.length < 3;
  }

  adotar(animal) {
    this.animaisAdotados.push(animal);
  }
}