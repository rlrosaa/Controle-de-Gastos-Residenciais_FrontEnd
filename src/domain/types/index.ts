/**
 * Tipos de domínio exportados do schema OpenAPI
 * Gerado automaticamente via: npx openapi-typescript src/api/swagger.json -o src/domain/types/api-schema.d.ts
 */

import type { components } from './api-schema';

// ============================================================================
// ENTITIES (Domain Models)
// ============================================================================

export type Pessoa = components['schemas']['Pessoa'];
export type Categoria = components['schemas']['Categoria'];
export type Transacao = components['schemas']['Transacao'];

// ============================================================================
// DTOs (Data Transfer Objects)
// ============================================================================

export type PessoaDto = components['schemas']['PessoaDto'];
export type CategoriaDto = components['schemas']['CategoriaDto'];
export type TransacaoDto = components['schemas']['TransacaoDto'];

// ============================================================================
// AGGREGATE DTOs
// ============================================================================

export type ListaPessoasDto = components['schemas']['ListaPessoasDto'];
export type ListaCategoriasDto = components['schemas']['ListaCategoriasDto'];

// ============================================================================
// VALUE OBJECTS
// ============================================================================

export type TotaisDto = components['schemas']['TotaisDto'];
export type TipoTransacao = components['schemas']['TipoTransacao'];
export type FinalidadeCategoria = components['schemas']['FinalidadeCategoria'];

// ============================================================================
// ENUMS (type-safe)
// ============================================================================

/**
 * Tipo de transação financeira
 * - 0: Despesa (saída de dinheiro)
 * - 1: Receita (entrada de dinheiro)
 */
export const TipoTransacaoEnum = {
  Despesa: 0,
  Receita: 1,
} as const;

export type TipoTransacaoEnum = typeof TipoTransacaoEnum[keyof typeof TipoTransacaoEnum];

/**
 * Finalidade de uma categoria
 * - 0: Apenas Despesas
 * - 1: Apenas Receitas
 * - 2: Ambas (Despesas e Receitas)
 */
export const FinalidadeCategoriaEnum = {
  Despesa: 0,
  Receita: 1,
  Ambas: 2,
} as const;

export type FinalidadeCategoriaEnum = typeof FinalidadeCategoriaEnum[keyof typeof FinalidadeCategoriaEnum];

// ============================================================================
// HELPER TYPES
// ============================================================================

/**
 * Input para criação de Pessoa (sem id)
 */
export type CreatePessoaInput = Omit<Pessoa, 'id' | 'transacoes'>;

/**
 * Input para criação de Categoria (sem id)
 */
export type CreateCategoriaInput = Omit<Categoria, 'id' | 'transacoes'>;

/**
 * Input para criação de Transação (sem id)
 */
export type CreateTransacaoInput = Omit<Transacao, 'id' | 'pessoa' | 'categoria'>;
