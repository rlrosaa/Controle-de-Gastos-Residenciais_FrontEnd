/**
 * Custom hooks para feature de Pessoas
 */

import { pessoasApi } from './api';
import { useApiQuery, useApiMutation } from '@/hooks';

/**
 * Hook para listar todas as pessoas com totais
 * Retorna: { data, loading, error, refetch }
 */
export const usePessoas = () => {
  return useApiQuery(() => pessoasApi.getAll(), []);
};

/**
 * Hook para criar uma nova pessoa
 * Retorna: { loading, error, mutate, reset }
 */
export const useCreatePessoa = () => {
  return useApiMutation(pessoasApi.create);
};

/**
 * Hook para atualizar uma pessoa
 * Retorna: { loading, error, mutate, reset }
 */
export const useUpdatePessoa = () => {
  return useApiMutation(pessoasApi.update);
};

/**
 * Hook para deletar uma pessoa
 * ATENÇÃO: Deleta todas transações associadas em cascade
 * Retorna: { loading, error, mutate, reset }
 */
export const useDeletePessoa = () => {
  return useApiMutation(pessoasApi.delete);
};
