/**
 * Custom hooks para feature de Categorias
 */

import { categoriasApi } from './api';
import { useApiQuery, useApiMutation } from '@/hooks';

/**
 * Hook para listar todas as categorias com totais
 * Retorna: { data, loading, error, refetch }
 */
export const useCategorias = () => {
  return useApiQuery(() => categoriasApi.getAll(), []);
};

/**
 * Hook para buscar categoria por ID
 * Retorna: { data, loading, error, refetch }
 */
export const useCategoria = (id: number) => {
  return useApiQuery(() => categoriasApi.getById(id), [id]);
};

/**
 * Hook para criar uma nova categoria
 * Retorna: { loading, error, mutate, reset }
 */
export const useCreateCategoria = () => {
  return useApiMutation(categoriasApi.create);
};

/**
 * Hook para atualizar uma categoria
 * Retorna: { loading, error, mutate, reset }
 */
export const useUpdateCategoria = () => {
  return useApiMutation(categoriasApi.update);
};

/**
 * Hook para deletar uma categoria
 * Retorna: { loading, error, mutate, reset }
 */
export const useDeleteCategoria = () => {
  return useApiMutation(categoriasApi.delete);
};
