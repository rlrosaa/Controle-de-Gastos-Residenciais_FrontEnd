/**
 * API Service para Pessoas
 * 
 * Centraliza todas as chamadas HTTP relacionadas à entidade Pessoa
 */

import { apiClient } from '@/lib/api/client';
import type { Pessoa, PessoaDto, ListaPessoasDto } from '@/domain/types';

export const pessoasApi = {
  /**
   * Lista todas as pessoas com totais calculados
   * Retorna também totais gerais de todas as pessoas
   */
  getAll: (): Promise<ListaPessoasDto> => {
    return apiClient.get<ListaPessoasDto>('/api/Pessoas');
  },

  /**
   * Cria uma nova pessoa
   * @param pessoa - Dados da pessoa (sem id)
   */
  create: (pessoa: Pessoa): Promise<PessoaDto> => {
    return apiClient.post<PessoaDto>('/api/Pessoas', pessoa);
  },

  /**
   * Atualiza uma pessoa existente
   * @param pessoa - Dados completos da pessoa (com id)
   */
  update: (pessoa: Pessoa): Promise<PessoaDto> => {
    return apiClient.put<PessoaDto>('/api/Pessoas/update', pessoa);
  },

  /**
   * Deleta uma pessoa
   * ATENÇÃO: Todas as transações associadas serão deletadas (cascade)
   * @param id - Identificador da pessoa
   */
  delete: (id: number): Promise<void> => {
    return apiClient.delete<void>(`/api/Pessoas/${id}`);
  },
};
