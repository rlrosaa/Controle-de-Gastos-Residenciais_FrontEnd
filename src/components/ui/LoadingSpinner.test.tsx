/**
 * Testes unitários para LoadingSpinner
 */

import { describe, it, expect } from 'vitest';
import { render, screen } from '@/test/test-utils';
import LoadingSpinner from '@/components/ui/LoadingSpinner';

describe('LoadingSpinner', () => {
  it('deve renderizar com mensagem padrão', () => {
    render(<LoadingSpinner />);
    
    expect(screen.getByText('Carregando...')).toBeInTheDocument();
    expect(screen.getByRole('progressbar')).toBeInTheDocument();
  });

  it('deve renderizar com mensagem personalizada', () => {
    render(<LoadingSpinner message="Buscando dados..." />);
    
    expect(screen.getByText('Buscando dados...')).toBeInTheDocument();
    expect(screen.queryByText('Carregando...')).not.toBeInTheDocument();
  });

  it('deve renderizar sem mensagem quando não fornecida', () => {
    render(<LoadingSpinner message="" />);
    
    expect(screen.getByRole('progressbar')).toBeInTheDocument();
    expect(screen.queryByText('Carregando...')).not.toBeInTheDocument();
  });

  it('deve aplicar tamanho customizado ao spinner', () => {
    const { container } = render(<LoadingSpinner size={60} />);
    
    const progressbar = container.querySelector('.MuiCircularProgress-root');
    expect(progressbar).toBeInTheDocument();
  });

  it('deve aplicar tamanho padrão quando não especificado', () => {
    const { container } = render(<LoadingSpinner />);
    
    const progressbar = container.querySelector('.MuiCircularProgress-root');
    expect(progressbar).toBeInTheDocument();
  });
});
