// classes.js

export class Gasto {
  constructor(descricao, valor, categoria) {
    this.descricao = descricao;
    this.valor = valor;
    this.categoria = categoria;
  }
}

export class ControleGastos {
  constructor() {
    this.gastos = [];
  }

  adicionar(gasto) {
    this.gastos.push(gasto);
  }

  remover(index) {
    this.gastos = this.gastos.filter((_, i) => i !== index);
  }

  listar() {
    return this.gastos;
  }

  total() {
    return this.gastos.reduce((acc, gasto) => acc + gasto.valor, 0);
  }
}