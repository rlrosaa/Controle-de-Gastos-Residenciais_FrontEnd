/**
 * Testes unitários para regras de validação de transações
 */

import { describe, it, expect } from 'vitest';
import {
  validatePessoaIdade,
  validateCategoriaCompatibility,
  canCreateTransacao,
} from '@/domain/rules/transacao-validator';
import { TipoTransacaoEnum, FinalidadeCategoriaEnum } from '@/domain/types';
import type { PessoaDto, CategoriaDto } from '@/domain/types';

describe('validatePessoaIdade', () => {
  it('deve permitir menor de idade criar despesa', () => {
    const pessoa: PessoaDto = {
      id: 1,
      nome: 'João',
      idade: 16,
    };

    const result = validatePessoaIdade(pessoa, TipoTransacaoEnum.Despesa);
    expect(result.isValid).toBe(true);
    expect(result.message).toBeUndefined();
  });

  it('deve bloquear menor de idade criar receita', () => {
    const pessoa: PessoaDto = {
      id: 1,
      nome: 'João',
      idade: 17,
    };

    const result = validatePessoaIdade(pessoa, TipoTransacaoEnum.Receita);
    expect(result.isValid).toBe(false);
    expect(result.message).toBe('Menores de 18 anos só podem registrar despesas');
  });

  it('deve permitir maior de idade criar receita', () => {
    const pessoa: PessoaDto = {
      id: 1,
      nome: 'Maria',
      idade: 18,
    };

    const result = validatePessoaIdade(pessoa, TipoTransacaoEnum.Receita);
    expect(result.isValid).toBe(true);
  });

  it('deve permitir maior de idade criar despesa', () => {
    const pessoa: PessoaDto = {
      id: 1,
      nome: 'Maria',
      idade: 25,
    };

    const result = validatePessoaIdade(pessoa, TipoTransacaoEnum.Despesa);
    expect(result.isValid).toBe(true);
  });

  it('deve tratar idade undefined como 0', () => {
    const pessoa: PessoaDto = {
      id: 1,
      nome: 'Pedro',
    };

    const result = validatePessoaIdade(pessoa, TipoTransacaoEnum.Receita);
    expect(result.isValid).toBe(false);
  });
});

describe('validateCategoriaCompatibility', () => {
  it('deve aceitar categoria "Ambas" para despesa', () => {
    const categoria: CategoriaDto = {
      id: 1,
      descricao: 'Alimentação',
      finalidade: FinalidadeCategoriaEnum.Ambas,
    };

    const result = validateCategoriaCompatibility(
      TipoTransacaoEnum.Despesa,
      categoria
    );
    expect(result.isValid).toBe(true);
  });

  it('deve aceitar categoria "Ambas" para receita', () => {
    const categoria: CategoriaDto = {
      id: 1,
      descricao: 'Geral',
      finalidade: FinalidadeCategoriaEnum.Ambas,
    };

    const result = validateCategoriaCompatibility(
      TipoTransacaoEnum.Receita,
      categoria
    );
    expect(result.isValid).toBe(true);
  });

  it('deve aceitar categoria "Despesa" para despesa', () => {
    const categoria: CategoriaDto = {
      id: 1,
      descricao: 'Contas',
      finalidade: FinalidadeCategoriaEnum.Despesa,
    };

    const result = validateCategoriaCompatibility(
      TipoTransacaoEnum.Despesa,
      categoria
    );
    expect(result.isValid).toBe(true);
  });

  it('deve rejeitar categoria "Receita" para despesa', () => {
    const categoria: CategoriaDto = {
      id: 1,
      descricao: 'Salário',
      finalidade: FinalidadeCategoriaEnum.Receita,
    };

    const result = validateCategoriaCompatibility(
      TipoTransacaoEnum.Despesa,
      categoria
    );
    expect(result.isValid).toBe(false);
    expect(result.message).toBe('Categoria "Salário" só aceita receitas');
  });

  it('deve aceitar categoria "Receita" para receita', () => {
    const categoria: CategoriaDto = {
      id: 1,
      descricao: 'Salário',
      finalidade: FinalidadeCategoriaEnum.Receita,
    };

    const result = validateCategoriaCompatibility(
      TipoTransacaoEnum.Receita,
      categoria
    );
    expect(result.isValid).toBe(true);
  });

  it('deve rejeitar categoria "Despesa" para receita', () => {
    const categoria: CategoriaDto = {
      id: 1,
      descricao: 'Contas',
      finalidade: FinalidadeCategoriaEnum.Despesa,
    };

    const result = validateCategoriaCompatibility(
      TipoTransacaoEnum.Receita,
      categoria
    );
    expect(result.isValid).toBe(false);
    expect(result.message).toBe('Categoria "Contas" só aceita despesas');
  });
});

describe('canCreateTransacao', () => {
  it('deve permitir transação válida para maior de idade com categoria compatível', () => {
    const pessoa: PessoaDto = {
      id: 1,
      nome: 'Carlos',
      idade: 30,
    };

    const categoria: CategoriaDto = {
      id: 1,
      descricao: 'Salário',
      finalidade: FinalidadeCategoriaEnum.Receita,
    };

    const result = canCreateTransacao(
      pessoa,
      categoria,
      TipoTransacaoEnum.Receita
    );
    expect(result.isValid).toBe(true);
  });

  it('deve bloquear menor de idade criando receita', () => {
    const pessoa: PessoaDto = {
      id: 1,
      nome: 'Ana',
      idade: 15,
    };

    const categoria: CategoriaDto = {
      id: 1,
      descricao: 'Mesada',
      finalidade: FinalidadeCategoriaEnum.Ambas,
    };

    const result = canCreateTransacao(
      pessoa,
      categoria,
      TipoTransacaoEnum.Receita
    );
    expect(result.isValid).toBe(false);
    expect(result.message).toBe('Menores de 18 anos só podem registrar despesas');
  });

  it('deve bloquear categoria incompatível', () => {
    const pessoa: PessoaDto = {
      id: 1,
      nome: 'Paulo',
      idade: 40,
    };

    const categoria: CategoriaDto = {
      id: 1,
      descricao: 'Contas',
      finalidade: FinalidadeCategoriaEnum.Despesa,
    };

    const result = canCreateTransacao(
      pessoa,
      categoria,
      TipoTransacaoEnum.Receita
    );
    expect(result.isValid).toBe(false);
    expect(result.message).toBe('Categoria "Contas" só aceita despesas');
  });

  it('deve permitir despesa para menor de idade com categoria correta', () => {
    const pessoa: PessoaDto = {
      id: 1,
      nome: 'Lucas',
      idade: 16,
    };

    const categoria: CategoriaDto = {
      id: 1,
      descricao: 'Lanche',
      finalidade: FinalidadeCategoriaEnum.Despesa,
    };

    const result = canCreateTransacao(
      pessoa,
      categoria,
      TipoTransacaoEnum.Despesa
    );
    expect(result.isValid).toBe(true);
  });
});
