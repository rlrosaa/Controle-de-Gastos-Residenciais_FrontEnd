/**
 * API Service para Transações
 * 
 * Centraliza todas as chamadas HTTP relacionadas à entidade Transação
 */

import { apiClient } from '@/lib/api/client';
import type { Transacao, TransacaoDto } from '@/domain/types';

export const transacoesApi = {
  /**
   * Lista todas as transações
   * Retorna transações com nomes de pessoa e categoria denormalizados
   */
  getAll: (): Promise<TransacaoDto[]> => {
    return apiClient.get<TransacaoDto[]>('/api/Transacoes');
  },

  /**
   * Busca uma transação específica por ID
   * @param id - Identificador da transação
   */
  getById: (id: number): Promise<TransacaoDto> => {
    return apiClient.get<TransacaoDto>(`/api/Transacoes/${id}`);
  },

  /**
   * Cria uma nova transação
   * @param transacao - Dados da transação (sem id)
   */
  create: (transacao: Transacao): Promise<TransacaoDto> => {
    return apiClient.post<TransacaoDto>('/api/Transacoes', transacao);
  },

  /**
   * Atualiza uma transação existente
   * @param transacao - Dados completos da transação (com id)
   */
  update: (transacao: Transacao): Promise<TransacaoDto> => {
    return apiClient.put<TransacaoDto>('/api/Transacoes/update', transacao);
  },

  /**
   * Deleta uma transação
   * @param id - Identificador da transação
   */
  delete: (id: number): Promise<void> => {
    return apiClient.delete<void>(`/api/Transacoes/${id}`);
  },
};
