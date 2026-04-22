// utils.js

export const validarGasto = (descricao, valor) => {
  if (!descricao || descricao.trim() === '') {
    return 'Descrição inválida';
  }

  if (isNaN(valor) || valor <= 0) {
    return 'Valor inválido';
  }

  return null;
};

export const formatarMoeda = (valor) => {
  return valor.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  });
};