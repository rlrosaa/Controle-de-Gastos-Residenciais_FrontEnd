/**
 * Testes unitários para ErrorMessage
 */

import { describe, it, expect } from 'vitest';
import { render, screen } from '@/test/test-utils';
import ErrorMessage from '@/components/ui/ErrorMessage';

describe('ErrorMessage', () => {
  it('deve renderizar mensagem de erro com título padrão', () => {
    render(<ErrorMessage message="Ocorreu um erro" />);
    
    expect(screen.getByText('Erro')).toBeInTheDocument();
    expect(screen.getByText('Ocorreu um erro')).toBeInTheDocument();
  });

  it('deve renderizar com título personalizado', () => {
    render(
      <ErrorMessage 
        message="Falha na conexão" 
        title="Erro de Rede" 
      />
    );
    
    expect(screen.getByText('Erro de Rede')).toBeInTheDocument();
    expect(screen.getByText('Falha na conexão')).toBeInTheDocument();
  });

  it('deve renderizar com severidade error', () => {
    const { container } = render(<ErrorMessage message="Teste" />);
    
    const alert = container.querySelector('.MuiAlert-standardError');
    expect(alert).toBeInTheDocument();
  });

  it('deve renderizar mensagens longas corretamente', () => {
    const longMessage = 'Esta é uma mensagem de erro muito longa que deve ser exibida completamente sem problemas de renderização';
    render(<ErrorMessage message={longMessage} />);
    
    expect(screen.getByText(longMessage)).toBeInTheDocument();
  });

  it('deve renderizar com estrutura correta de Alert do MUI', () => {
    const { container } = render(
      <ErrorMessage message="Teste" title="Título Teste" />
    );
    
    expect(container.querySelector('.MuiAlert-root')).toBeInTheDocument();
    expect(container.querySelector('.MuiAlertTitle-root')).toBeInTheDocument();
  });
});
