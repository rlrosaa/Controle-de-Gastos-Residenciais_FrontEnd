/**
 * CategoriasPage - Listagem e gerenciamento de categorias
 */

import { useState } from 'react';
import { Box, Chip } from '@mui/material';
import { useCategorias, useDeleteCategoria, useCreateCategoria, useUpdateCategoria } from '@/features/categorias/hooks';
import { 
  PageHeader, 
  DataTable, 
  LoadingSpinner, 
  ErrorMessage,
  FormModal,
  type Column 
} from '@/components/ui';
import { formatCurrency } from '@/utils';
import { FinalidadeCategoriaEnum, type CategoriaDto, type Categoria } from '@/domain/types';
import CategoriaForm from '@/features/categorias/CategoriaForm';
import { useToast } from '@/contexts/ToastContext';

const finalidadeLabels = {
  [FinalidadeCategoriaEnum.Despesa]: 'Despesa',
  [FinalidadeCategoriaEnum.Receita]: 'Receita',
  [FinalidadeCategoriaEnum.Ambas]: 'Ambas',
};

const finalidadeColors = {
  [FinalidadeCategoriaEnum.Despesa]: 'error' as const,
  [FinalidadeCategoriaEnum.Receita]: 'success' as const,
  [FinalidadeCategoriaEnum.Ambas]: 'info' as const,
};

export default function CategoriasPage() {
  const { data, loading, error, refetch } = useCategorias();
  const { mutate: deleteCategoria } = useDeleteCategoria();
  const { mutate: createCategoria } = useCreateCategoria();
  const { mutate: updateCategoria } = useUpdateCategoria();
  const { success, error: showError } = useToast();
  const [deleting, setDeleting] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingCategoria, setEditingCategoria] = useState<CategoriaDto | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleAdd = () => {
    setEditingCategoria(null);
    setModalOpen(true);
  };

  const handleEdit = (categoria: CategoriaDto) => {
    setEditingCategoria(categoria);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setEditingCategoria(null);
  };

  const handleSubmit = async (categoriaData: Categoria) => {
    setSubmitting(true);

    const result = editingCategoria
      ? await updateCategoria({ ...categoriaData, id: editingCategoria.id })
      : await createCategoria(categoriaData);

    setSubmitting(false);

    if (result.data) {
      handleCloseModal();
      refetch();
      success(editingCategoria ? 'Categoria atualizada com sucesso!' : 'Categoria criada com sucesso!');
    } else {
      showError(result.error || 'Erro ao salvar categoria. Tente novamente.');
    }
  };

  const handleDelete = async (categoria: CategoriaDto) => {
    if (!confirm(`Deseja realmente excluir a categoria "${categoria.descricao}"?`)) {
      return;
    }

    if (!categoria.id) return;

    setDeleting(true);
    const result = await deleteCategoria(categoria.id);
    setDeleting(false);

    if (result.data) {
      refetch();
      success('Categoria excluída com sucesso!');
    } else {
      showError(result.error || 'Erro ao excluir categoria. Tente novamente.');
    }
  };

  if (loading || deleting) {
    return <LoadingSpinner />;
  }

  if (error) {
    return <ErrorMessage message={error} />;
  }

  const columns: Column<CategoriaDto>[] = [
    {
      field: 'descricao',
      headerName: 'Descrição',
      width: '30%',
    },
    {
      field: 'finalidade',
      headerName: 'Finalidade',
      width: '15%',
      align: 'center',
      render: (value) => (
        <Chip
          label={finalidadeLabels[Number(value) as keyof typeof finalidadeLabels]}
          color={finalidadeColors[Number(value) as keyof typeof finalidadeColors]}
          size="small"
        />
      ),
    },
    {
      field: 'totalReceitas',
      headerName: 'Receitas',
      width: '20%',
      align: 'right',
      render: (value) => formatCurrency(Number(value)),
    },
    {
      field: 'totalDespesas',
      headerName: 'Despesas',
      width: '20%',
      align: 'right',
      render: (value) => formatCurrency(Number(value)),
    },
    {
      field: 'saldo',
      headerName: 'Saldo',
      width: '15%',
      align: 'right',
      render: (value) => (
        <Box sx={{ color: Number(value) >= 0 ? '#2e7d32' : '#d32f2f', fontWeight: 600 }}>
          {formatCurrency(Number(value))}
        </Box>
      ),
    },
  ];

  return (
    <>
      <PageHeader 
        title="Categorias" 
        onAdd={handleAdd}
        addButtonLabel="Nova Categoria"
      />

      <DataTable
        columns={columns}
        rows={data?.categorias || []}
        idField="id"
        onEdit={handleEdit}
        onDelete={handleDelete}
        emptyMessage="Nenhuma categoria cadastrada"
      />

      {data?.totaisGerais && (
        <Box sx={{ mt: 3, p: 2, bgcolor: '#f5f5f5', borderRadius: 1 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', fontWeight: 600 }}>
            <span>Totais Gerais:</span>
            <Box sx={{ display: 'flex', gap: 4 }}>
              <span style={{ color: '#2e7d32' }}>
                Receitas: {formatCurrency(data.totaisGerais.totalReceitas ?? 0)}
              </span>
              <span style={{ color: '#d32f2f' }}>
                Despesas: {formatCurrency(data.totaisGerais.totalDespesas ?? 0)}
              </span>
              <span style={{ color: (data.totaisGerais.saldoLiquido ?? 0) >= 0 ? '#2e7d32' : '#d32f2f' }}>
                Saldo: {formatCurrency(data.totaisGerais.saldoLiquido ?? 0)}
              </span>
            </Box>
          </Box>
        </Box>
      )}

      <FormModal
        open={modalOpen}
        title={editingCategoria ? 'Editar Categoria' : 'Nova Categoria'}
        onClose={handleCloseModal}
        onSubmit={() => {
          const form = document.getElementById('categoria-form') as HTMLFormElement;
          form?.requestSubmit();
        }}
        isSubmitting={submitting}
      >
        <CategoriaForm 
          categoria={editingCategoria || undefined}
          onSubmit={handleSubmit}
        />
      </FormModal>
    </>
  );
}
