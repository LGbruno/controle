// app.js

import { Gasto, ControleGastos } from './classes.js';
import { validarGasto, formatarMoeda } from './utils.js';

const controle = new ControleGastos();

// DOM
const form = document.querySelector('#form-gasto');
const lista = document.querySelector('#lista-gastos');
const totalEl = document.querySelector('#total');

// Atualiza UI
const atualizarUI = () => {
  lista.innerHTML = '';

  controle.listar().map((gasto, index) => {
    const li = document.createElement('li');
    li.setAttribute('data-categoria', gasto.categoria);

    const span = document.createElement('span');
    span.textContent = `${gasto.descricao} - ${formatarMoeda(gasto.valor)} (${gasto.categoria})`;

    const botao = document.createElement('button');
    botao.textContent = 'Remover';

    // 🔥 sem onclick (boa prática)
    botao.addEventListener('click', () => {
      controle.remover(index);
      atualizarUI();
    });

    li.appendChild(span);
    li.appendChild(botao);
    lista.appendChild(li);
  });

  totalEl.textContent = formatarMoeda(controle.total());
};

// Evento do formulário
form.addEventListener('submit', (e) => {
  e.preventDefault();

  const descricao = document.querySelector('#descricao').value;
  const valor = parseFloat(document.querySelector('#valor').value);
  const categoria = document.querySelector('#categoria').value;

  const erro = validarGasto(descricao, valor);

  if (erro) {
    alert(erro);
    return;
  }

  const gasto = new Gasto(descricao, valor, categoria);
  controle.adicionar(gasto);

  atualizarUI();
  form.reset();
});