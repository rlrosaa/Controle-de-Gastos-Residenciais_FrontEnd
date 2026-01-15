/**
 * Testes unitários para utilitários de formatação
 */

import { describe, it, expect } from 'vitest';
import { formatCurrency, formatNumber } from '@/utils/format';

describe('formatCurrency', () => {
  it('deve formatar números positivos corretamente', () => {
    const result = formatCurrency(1234.56);
    expect(result).toContain('1.234,56');
    expect(result).toContain('R$');
  });

  it('deve formatar zero corretamente', () => {
    const result = formatCurrency(0);
    expect(result).toContain('0,00');
    expect(result).toContain('R$');
  });

  it('deve formatar números negativos corretamente', () => {
    const result = formatCurrency(-1234.56);
    expect(result).toContain('1.234,56');
    expect(result).toMatch(/[-−]/); // hífen ou sinal de menos
  });

  it('deve formatar valores decimais corretamente', () => {
    const result = formatCurrency(10.5);
    expect(result).toContain('10,50');
    expect(result).toContain('R$');
  });

  it('deve formatar valores grandes corretamente', () => {
    const result = formatCurrency(1234567.89);
    expect(result).toContain('1.234.567,89');
    expect(result).toContain('R$');
  });

  it('deve arredondar valores com mais de 2 casas decimais', () => {
    const result = formatCurrency(10.999);
    expect(result).toContain('11,00');
    expect(result).toContain('R$');
  });
});

describe('formatNumber', () => {
  it('deve formatar com 2 casas decimais por padrão', () => {
    expect(formatNumber(1234.56)).toBe('1.234,56');
  });

  it('deve respeitar o número de casas decimais especificado', () => {
    expect(formatNumber(1234.5678, 3)).toBe('1.234,568');
  });

  it('deve formatar sem casas decimais quando especificado', () => {
    expect(formatNumber(1234.56, 0)).toBe('1.235');
  });

  it('deve adicionar zeros à direita quando necessário', () => {
    expect(formatNumber(10, 2)).toBe('10,00');
  });

  it('deve formatar números negativos', () => {
    expect(formatNumber(-1234.56, 2)).toBe('-1.234,56');
  });

  it('deve formatar zero corretamente', () => {
    expect(formatNumber(0, 2)).toBe('0,00');
  });
});
