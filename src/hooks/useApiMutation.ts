/**
 * Hook genérico para operações POST/PUT/DELETE (mutations)
 * 
 * Gerencia loading e error state para operações de escrita
 */

import { useState } from 'react';

interface MutationState {
  loading: boolean;
  error: string | null;
}

interface MutationResult<T> {
  data: T | null;
  error: string | null;
}

export function useApiMutation<TInput, TOutput>(
  mutationFn: (input: TInput) => Promise<TOutput>
) {
  const [state, setState] = useState<MutationState>({
    loading: false,
    error: null,
  });

  const mutate = async (input: TInput): Promise<MutationResult<TOutput>> => {
    setState({ loading: true, error: null });

    try {
      const result = await mutationFn(input);
      setState({ loading: false, error: null });
      return { data: result, error: null };
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : 'Erro ao executar operação';
      setState({ loading: false, error: errorMessage });
      return { data: null, error: errorMessage };
    }
  };

  const reset = () => {
    setState({ loading: false, error: null });
  };

  return { ...state, mutate, reset };
}
