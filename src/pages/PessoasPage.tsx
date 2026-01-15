/**
 * PessoasPage - Listagem e gerenciamento de pessoas
 */

import { useState } from 'react';
import { Box, Chip } from '@mui/material';
import { usePessoas, useDeletePessoa, useCreatePessoa, useUpdatePessoa } from '@/features/pessoas/hooks';
import { 
  PageHeader, 
  DataTable, 
  LoadingSpinner, 
  ErrorMessage,
  FormModal,
  type Column 
} from '@/components/ui';
import { formatCurrency } from '@/utils';
import type { PessoaDto, Pessoa } from '@/domain/types';
import PessoaForm from '@/features/pessoas/PessoaForm';
import { useToast } from '@/contexts/ToastContext';

export default function PessoasPage() {
  const { data, loading, error, refetch } = usePessoas();
  const { mutate: deletePessoa } = useDeletePessoa();
  const { mutate: createPessoa } = useCreatePessoa();
  const { mutate: updatePessoa } = useUpdatePessoa();
  const { success, error: showError } = useToast();
  const [deleting, setDeleting] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingPessoa, setEditingPessoa] = useState<PessoaDto | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleAdd = () => {
    setEditingPessoa(null);
    setModalOpen(true);
  };

  const handleEdit = (pessoa: PessoaDto) => {
    setEditingPessoa(pessoa);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setEditingPessoa(null);
  };

  const handleSubmit = async (pessoaData: Pessoa) => {
    setSubmitting(true);

    const result = editingPessoa
      ? await updatePessoa({ ...pessoaData, id: editingPessoa.id })
      : await createPessoa(pessoaData);

    setSubmitting(false);

    if (result.data) {
      handleCloseModal();
      refetch();
      success(editingPessoa ? 'Pessoa atualizada com sucesso!' : 'Pessoa criada com sucesso!');
    } else {
      showError(result.error || 'Erro ao salvar pessoa. Tente novamente.');
    }
  };

  const handleDelete = async (pessoa: PessoaDto) => {
    if (!confirm(`Deseja realmente excluir ${pessoa.nome}? Todas as transações associadas serão removidas.`)) {
      return;
    }

    if (!pessoa.id) return;

    setDeleting(true);
    const result = await deletePessoa(pessoa.id);
    setDeleting(false);

    if (result.data) {
      refetch();
      success('Pessoa excluída com sucesso!');
    } else {
      showError(result.error || 'Erro ao excluir pessoa. Tente novamente.');
    }
  };

  if (loading || deleting) {
    return <LoadingSpinner />;
  }

  if (error) {
    return <ErrorMessage message={error} />;
  }

  const columns: Column<PessoaDto>[] = [
    {
      field: 'nome',
      headerName: 'Nome',
      width: '30%',
    },
    {
      field: 'idade',
      headerName: 'Idade',
      width: '15%',
      align: 'center',
      render: (value, row) => (
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
          <span>{value}</span>
          {(row.idade ?? 0) < 18 && (
            <Chip 
              label="Menor" 
              size="small" 
              color="warning"
              sx={{ position: 'absolute', left: '60%', ml: 1 }}
            />
          )}
        </Box>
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
        title="Pessoas" 
        onAdd={handleAdd}
        addButtonLabel="Nova Pessoa"
      />

      <DataTable
        columns={columns}
        rows={data?.pessoas || []}
        idField="id"
        onEdit={handleEdit}
        onDelete={handleDelete}
        emptyMessage="Nenhuma pessoa cadastrada"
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
        title={editingPessoa ? 'Editar Pessoa' : 'Nova Pessoa'}
        onClose={handleCloseModal}
        onSubmit={() => {
          const form = document.getElementById('pessoa-form') as HTMLFormElement;
          form?.requestSubmit();
        }}
        isSubmitting={submitting}
      >
        <PessoaForm 
          pessoa={editingPessoa || undefined}
          onSubmit={handleSubmit}
        />
      </FormModal>
    </>
  );
}
