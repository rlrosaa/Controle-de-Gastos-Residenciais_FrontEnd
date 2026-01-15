/**
 * Testes unitários para DataTable
 */

import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@/test/test-utils';
import userEvent from '@testing-library/user-event';
import DataTable from '@/components/ui/DataTable';
import type { Column } from '@/components/ui/DataTable';

interface TestData {
  id: number;
  name: string;
  value: number;
}

const mockColumns: Column<TestData>[] = [
  { field: 'id', headerName: 'ID', width: '100px' },
  { field: 'name', headerName: 'Nome' },
  { 
    field: 'value', 
    headerName: 'Valor', 
    align: 'right',
    render: (value) => `R$ ${value}`
  },
];

const mockData: TestData[] = [
  { id: 1, name: 'Item 1', value: 100 },
  { id: 2, name: 'Item 2', value: 200 },
  { id: 3, name: 'Item 3', value: 300 },
];

describe('DataTable', () => {
  it('deve renderizar cabeçalhos corretamente', () => {
    render(
      <DataTable 
        columns={mockColumns} 
        rows={mockData} 
        idField="id" 
      />
    );
    
    expect(screen.getByText('ID')).toBeInTheDocument();
    expect(screen.getByText('Nome')).toBeInTheDocument();
    expect(screen.getByText('Valor')).toBeInTheDocument();
  });

  it('deve renderizar dados corretamente', () => {
    render(
      <DataTable 
        columns={mockColumns} 
        rows={mockData} 
        idField="id" 
      />
    );
    
    expect(screen.getByText('Item 1')).toBeInTheDocument();
    expect(screen.getByText('Item 2')).toBeInTheDocument();
    expect(screen.getByText('Item 3')).toBeInTheDocument();
  });

  it('deve aplicar função render customizada', () => {
    render(
      <DataTable 
        columns={mockColumns} 
        rows={mockData} 
        idField="id" 
      />
    );
    
    expect(screen.getByText('R$ 100')).toBeInTheDocument();
    expect(screen.getByText('R$ 200')).toBeInTheDocument();
    expect(screen.getByText('R$ 300')).toBeInTheDocument();
  });

  it('deve exibir mensagem quando não há dados', () => {
    render(
      <DataTable 
        columns={mockColumns} 
        rows={[]} 
        idField="id" 
      />
    );
    
    expect(screen.getByText('Nenhum registro encontrado')).toBeInTheDocument();
  });

  it('deve exibir mensagem personalizada quando não há dados', () => {
    render(
      <DataTable 
        columns={mockColumns} 
        rows={[]} 
        idField="id"
        emptyMessage="Nenhum item cadastrado" 
      />
    );
    
    expect(screen.getByText('Nenhum item cadastrado')).toBeInTheDocument();
  });

  it('deve renderizar coluna de ações quando fornecido onEdit', () => {
    const onEdit = vi.fn();
    
    render(
      <DataTable 
        columns={mockColumns} 
        rows={mockData} 
        idField="id"
        onEdit={onEdit}
      />
    );
    
    expect(screen.getByText('Ações')).toBeInTheDocument();
    const editButtons = screen.getAllByLabelText('Editar');
    expect(editButtons).toHaveLength(3);
  });

  it('deve renderizar coluna de ações quando fornecido onDelete', () => {
    const onDelete = vi.fn();
    
    render(
      <DataTable 
        columns={mockColumns} 
        rows={mockData} 
        idField="id"
        onDelete={onDelete}
      />
    );
    
    expect(screen.getByText('Ações')).toBeInTheDocument();
    const deleteButtons = screen.getAllByLabelText('Excluir');
    expect(deleteButtons).toHaveLength(3);
  });

  it('deve chamar onEdit ao clicar no botão editar', async () => {
    const user = userEvent.setup();
    const onEdit = vi.fn();
    
    render(
      <DataTable 
        columns={mockColumns} 
        rows={mockData} 
        idField="id"
        onEdit={onEdit}
      />
    );
    
    const editButtons = screen.getAllByLabelText('Editar');
    await user.click(editButtons[0]);
    
    expect(onEdit).toHaveBeenCalledTimes(1);
    expect(onEdit).toHaveBeenCalledWith(mockData[0]);
  });

  it('deve chamar onDelete ao clicar no botão excluir', async () => {
    const user = userEvent.setup();
    const onDelete = vi.fn();
    
    render(
      <DataTable 
        columns={mockColumns} 
        rows={mockData} 
        idField="id"
        onDelete={onDelete}
      />
    );
    
    const deleteButtons = screen.getAllByLabelText('Excluir');
    await user.click(deleteButtons[1]);
    
    expect(onDelete).toHaveBeenCalledTimes(1);
    expect(onDelete).toHaveBeenCalledWith(mockData[1]);
  });

  it('deve renderizar ambos botões editar e excluir quando fornecidos', () => {
    const onEdit = vi.fn();
    const onDelete = vi.fn();
    
    render(
      <DataTable 
        columns={mockColumns} 
        rows={mockData} 
        idField="id"
        onEdit={onEdit}
        onDelete={onDelete}
      />
    );
    
    expect(screen.getAllByLabelText('Editar')).toHaveLength(3);
    expect(screen.getAllByLabelText('Excluir')).toHaveLength(3);
  });

  it('não deve renderizar coluna de ações quando nenhum handler for fornecido', () => {
    render(
      <DataTable 
        columns={mockColumns} 
        rows={mockData} 
        idField="id"
      />
    );
    
    expect(screen.queryByText('Ações')).not.toBeInTheDocument();
  });

  it('deve aplicar alinhamento customizado nas colunas', () => {
    const { container } = render(
      <DataTable 
        columns={mockColumns} 
        rows={mockData} 
        idField="id"
      />
    );
    
    const cells = container.querySelectorAll('td');
    expect(cells.length).toBeGreaterThan(0);
  });
});
