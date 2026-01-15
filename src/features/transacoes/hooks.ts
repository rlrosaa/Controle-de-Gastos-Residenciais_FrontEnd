/**
 * Custom hooks para feature de Transações
 */

import { transacoesApi } from './api';
import { useApiQuery, useApiMutation } from '@/hooks';

/**
 * Hook para listar todas as transações
 * Retorna: { data, loading, error, refetch }
 */
export const useTransacoes = () => {
  return useApiQuery(() => transacoesApi.getAll(), []);
};

/**
 * Hook para buscar transação por ID
 * Retorna: { data, loading, error, refetch }
 */
export const useTransacao = (id: number) => {
  return useApiQuery(() => transacoesApi.getById(id), [id]);
};

/**
 * Hook para criar uma nova transação
 * Retorna: { loading, error, mutate, reset }
 */
export const useCreateTransacao = () => {
  return useApiMutation(transacoesApi.create);
};

/**
 * Hook para atualizar uma transação
 * Retorna: { loading, error, mutate, reset }
 */
export const useUpdateTransacao = () => {
  return useApiMutation(transacoesApi.update);
};

/**
 * Hook para deletar uma transação
 * Retorna: { loading, error, mutate, reset }
 */
export const useDeleteTransacao = () => {
  return useApiMutation(transacoesApi.delete);
};
