/**
 * API Service para Categorias
 * 
 * Centraliza todas as chamadas HTTP relacionadas à entidade Categoria
 */

import { apiClient } from '@/lib/api/client';
import type {
  Categoria,
  CategoriaDto,
  ListaCategoriasDto,
} from '@/domain/types';

export const categoriasApi = {
  /**
   * Lista todas as categorias com totais calculados
   * Retorna também totais gerais de todas as categorias
   */
  getAll: (): Promise<ListaCategoriasDto> => {
    return apiClient.get<ListaCategoriasDto>('/api/Categorias');
  },

  /**
   * Busca uma categoria específica por ID
   * @param id - Identificador da categoria
   */
  getById: (id: number): Promise<CategoriaDto> => {
    return apiClient.get<CategoriaDto>(`/api/Categorias/${id}`);
  },

  /**
   * Cria uma nova categoria
   * @param categoria - Dados da categoria (sem id)
   */
  create: (categoria: Categoria): Promise<CategoriaDto> => {
    return apiClient.post<CategoriaDto>('/api/Categorias', categoria);
  },

  /**
   * Atualiza uma categoria existente
   * @param categoria - Dados completos da categoria (com id)
   */
  update: (categoria: Categoria): Promise<CategoriaDto> => {
    return apiClient.put<CategoriaDto>('/api/Categorias/update', categoria);
  },

  /**
   * Deleta uma categoria
   * @param id - Identificador da categoria
   */
  delete: (id: number): Promise<void> => {
    return apiClient.delete<void>(`/api/Categorias/${id}`);
  },
};
