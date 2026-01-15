/**
 * Testes unitários para PageHeader
 */

import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@/test/test-utils';
import userEvent from '@testing-library/user-event';
import PageHeader from '@/components/ui/PageHeader';

describe('PageHeader', () => {
  it('deve renderizar título corretamente', () => {
    render(<PageHeader title="Minha Página" />);
    
    expect(screen.getByText('Minha Página')).toBeInTheDocument();
  });

  it('deve renderizar botão de adicionar quando onAdd é fornecido', () => {
    const onAdd = vi.fn();
    render(<PageHeader title="Teste" onAdd={onAdd} />);
    
    expect(screen.getByRole('button', { name: /novo/i })).toBeInTheDocument();
  });

  it('não deve renderizar botão quando onAdd não é fornecido', () => {
    render(<PageHeader title="Teste" />);
    
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('deve usar label padrão no botão quando não especificado', () => {
    const onAdd = vi.fn();
    render(<PageHeader title="Teste" onAdd={onAdd} />);
    
    expect(screen.getByText('Novo')).toBeInTheDocument();
  });

  it('deve usar label customizado no botão', () => {
    const onAdd = vi.fn();
    render(
      <PageHeader 
        title="Teste" 
        onAdd={onAdd} 
        addButtonLabel="Adicionar Item" 
      />
    );
    
    expect(screen.getByText('Adicionar Item')).toBeInTheDocument();
    expect(screen.queryByText('Novo')).not.toBeInTheDocument();
  });

  it('deve chamar onAdd ao clicar no botão', async () => {
    const user = userEvent.setup();
    const onAdd = vi.fn();
    
    render(<PageHeader title="Teste" onAdd={onAdd} />);
    
    const button = screen.getByRole('button', { name: /novo/i });
    await user.click(button);
    
    expect(onAdd).toHaveBeenCalledTimes(1);
  });

  it('deve renderizar ícone de adicionar no botão', () => {
    const onAdd = vi.fn();
    const { container } = render(<PageHeader title="Teste" onAdd={onAdd} />);
    
    const addIcon = container.querySelector('svg');
    expect(addIcon).toBeInTheDocument();
  });

  it('deve aplicar variante contained ao botão', () => {
    const onAdd = vi.fn();
    const { container } = render(<PageHeader title="Teste" onAdd={onAdd} />);
    
    const button = container.querySelector('.MuiButton-contained');
    expect(button).toBeInTheDocument();
  });

  it('deve aplicar cor primary ao botão', () => {
    const onAdd = vi.fn();
    const { container } = render(<PageHeader title="Teste" onAdd={onAdd} />);
    
    const button = container.querySelector('.MuiButton-colorPrimary');
    expect(button).toBeInTheDocument();
  });

  it('deve renderizar título com variante h4', () => {
    const { container } = render(<PageHeader title="Teste" />);
    
    const title = container.querySelector('.MuiTypography-h4');
    expect(title).toBeInTheDocument();
  });
});
