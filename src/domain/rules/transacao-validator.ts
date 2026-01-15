/**
 * Regras de validação para transações
 */

import type {
  PessoaDto,
  CategoriaDto,
  TipoTransacao,
} from '@/domain/types';
import { TipoTransacaoEnum, FinalidadeCategoriaEnum } from '@/domain/types';

export interface ValidationResult {
  isValid: boolean;
  message?: string;
}

/**
 * Valida se uma pessoa pode criar transação do tipo especificado
 */
export function validatePessoaIdade(
  pessoa: PessoaDto,
  tipo: TipoTransacao
): ValidationResult {
  if ((pessoa.idade ?? 0) < 18 && tipo === TipoTransacaoEnum.Receita) {
    return {
      isValid: false,
      message: 'Menores de 18 anos só podem registrar despesas',
    };
  }

  return { isValid: true };
}

/**
 * Valida se a categoria é compatível com o tipo de transação
 */
export function validateCategoriaCompatibility(
  tipo: TipoTransacao,
  categoria: CategoriaDto
): ValidationResult {
  const { finalidade } = categoria;

  // Categoria "Ambas" aceita qualquer tipo
  if (finalidade === FinalidadeCategoriaEnum.Ambas) {
    return { isValid: true };
  }

  // Despesa só pode usar categoria Despesa
  if (tipo === TipoTransacaoEnum.Despesa) {
    if (finalidade === FinalidadeCategoriaEnum.Despesa) {
      return { isValid: true };
    }
    return {
      isValid: false,
      message: `Categoria "${categoria.descricao}" só aceita receitas`,
    };
  }

  // Receita só pode usar categoria Receita
  if (tipo === TipoTransacaoEnum.Receita) {
    if (finalidade === FinalidadeCategoriaEnum.Receita) {
      return { isValid: true };
    }
    return {
      isValid: false,
      message: `Categoria "${categoria.descricao}" só aceita despesas`,
    };
  }

  return { isValid: false };
}

/**
 * Validação completa para criação de transação
 * Combina todas as regras de negócio
 */
export function canCreateTransacao(
  pessoa: PessoaDto,
  categoria: CategoriaDto,
  tipo: TipoTransacao
): ValidationResult {
  // Valida idade da pessoa
  const idadeValidation = validatePessoaIdade(pessoa, tipo);
  if (!idadeValidation.isValid) {
    return idadeValidation;
  }

  // Valida compatibilidade de categoria
  const categoriaValidation = validateCategoriaCompatibility(tipo, categoria);
  if (!categoriaValidation.isValid) {
    return categoriaValidation;
  }

  return { isValid: true };
}
