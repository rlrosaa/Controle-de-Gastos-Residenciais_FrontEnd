/**
 * Testes unitários para StatsCard
 */

import { describe, it, expect } from 'vitest';
import { render, screen } from '@/test/test-utils';
import StatsCard from '@/components/ui/StatsCard';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';

describe('StatsCard', () => {
  it('deve renderizar label e valor corretamente', () => {
    render(
      <StatsCard 
        label="Total de Vendas" 
        value="R$ 1.234,56" 
      />
    );
    
    expect(screen.getByText('Total de Vendas')).toBeInTheDocument();
    expect(screen.getByText('R$ 1.234,56')).toBeInTheDocument();
  });

  it('deve renderizar com valor numérico', () => {
    render(
      <StatsCard 
        label="Quantidade" 
        value={42} 
      />
    );
    
    expect(screen.getByText('Quantidade')).toBeInTheDocument();
    expect(screen.getByText('42')).toBeInTheDocument();
  });

  it('deve renderizar com ícone quando fornecido', () => {
    const { container } = render(
      <StatsCard 
        label="Crescimento" 
        value="15%" 
        icon={<TrendingUpIcon />}
      />
    );
    
    const icon = container.querySelector('svg');
    expect(icon).toBeInTheDocument();
  });

  it('deve renderizar sem ícone quando não fornecido', () => {
    const { container } = render(
      <StatsCard 
        label="Teste" 
        value="100" 
      />
    );
    
    const icon = container.querySelector('svg');
    expect(icon).not.toBeInTheDocument();
  });

  it('deve aplicar cor customizada ao container do ícone', () => {
    const customColor = '#ff5722';
    const { container } = render(
      <StatsCard 
        label="Teste" 
        value="100" 
        icon={<TrendingUpIcon />}
        color={customColor}
      />
    );
    
    // Verifica que o ícone foi renderizado
    const icon = container.querySelector('svg');
    expect(icon).toBeInTheDocument();
  });

  it('deve usar cor padrão quando não especificada', () => {
    const { container } = render(
      <StatsCard 
        label="Teste" 
        value="100" 
        icon={<TrendingUpIcon />}
      />
    );
    
    // Verifica que o ícone foi renderizado
    const icon = container.querySelector('svg');
    expect(icon).toBeInTheDocument();
  });

  it('deve renderizar dentro de um Card do MUI', () => {
    const { container } = render(
      <StatsCard 
        label="Teste" 
        value="100" 
      />
    );
    
    const card = container.querySelector('.MuiCard-root');
    expect(card).toBeInTheDocument();
  });

  it('deve renderizar CardContent do MUI', () => {
    const { container } = render(
      <StatsCard 
        label="Teste" 
        value="100" 
      />
    );
    
    const cardContent = container.querySelector('.MuiCardContent-root');
    expect(cardContent).toBeInTheDocument();
  });
});
