/**
 * TransacoesPage - Listagem e gerenciamento de transações
 */

import { useState } from 'react';
import { Box, Chip } from '@mui/material';
import { useTransacoes, useDeleteTransacao, useCreateTransacao, useUpdateTransacao } from '@/features/transacoes/hooks';
import { 
  PageHeader, 
  DataTable, 
  LoadingSpinner, 
  ErrorMessage,
  FormModal,
  type Column 
} from '@/components/ui';
import { formatCurrency } from '@/utils';
import { TipoTransacaoEnum, type TransacaoDto, type Transacao } from '@/domain/types';
import TransacaoForm from '@/features/transacoes/TransacaoForm';
import { useToast } from '@/contexts/ToastContext';

export default function TransacoesPage() {
  const { data, loading, error, refetch } = useTransacoes();
  const { mutate: deleteTransacao } = useDeleteTransacao();
  const { mutate: createTransacao } = useCreateTransacao();
  const { mutate: updateTransacao } = useUpdateTransacao();
  const { success, error: showError } = useToast();
  const [deleting, setDeleting] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTransacao, setEditingTransacao] = useState<TransacaoDto | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleAdd = () => {
    setEditingTransacao(null);
    setModalOpen(true);
  };

  const handleEdit = (transacao: TransacaoDto) => {
    setEditingTransacao(transacao);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setEditingTransacao(null);
  };

  const handleSubmit = async (transacaoData: Transacao) => {
    setSubmitting(true);

    const result = editingTransacao
      ? await updateTransacao({ ...transacaoData, id: editingTransacao.id })
      : await createTransacao(transacaoData);

    setSubmitting(false);

    if (result.data) {
      handleCloseModal();
      refetch();
      success(editingTransacao ? 'Transação atualizada com sucesso!' : 'Transação criada com sucesso!');
    } else {
      showError(result.error || 'Erro ao salvar transação. Tente novamente.');
    }
  };

  const handleDelete = async (transacao: TransacaoDto) => {
    if (!confirm(`Deseja realmente excluir a transação "${transacao.descricao}"?`)) {
      return;
    }

    if (!transacao.id) return;

    setDeleting(true);
    const result = await deleteTransacao(transacao.id);
    setDeleting(false);

    if (result.data) {
      refetch();
      success('Transação excluída com sucesso!');
    } else {
      showError(result.error || 'Erro ao excluir transação. Tente novamente.');
    }
  };

  if (loading || deleting) {
    return <LoadingSpinner />;
  }

  if (error) {
    return <ErrorMessage message={error} />;
  }

  const columns: Column<TransacaoDto>[] = [
    {
      field: 'descricao',
      headerName: 'Descrição',
      width: '25%',
    },
    {
      field: 'tipo',
      headerName: 'Tipo',
      width: '12%',
      align: 'center',
      render: (value) => (
        <Chip
          label={Number(value) === TipoTransacaoEnum.Receita ? 'Receita' : 'Despesa'}
          color={Number(value) === TipoTransacaoEnum.Receita ? 'success' : 'error'}
          size="small"
        />
      ),
    },
    {
      field: 'valor',
      headerName: 'Valor',
      width: '15%',
      align: 'right',
      render: (value, row) => (
        <Box sx={{ 
          color: row.tipo === TipoTransacaoEnum.Receita ? '#2e7d32' : '#d32f2f',
          fontWeight: 600
        }}>
          {formatCurrency(Number(value))}
        </Box>
      ),
    },
    {
      field: 'pessoaNome',
      headerName: 'Pessoa',
      width: '20%',
    },
    {
      field: 'categoriaNome',
      headerName: 'Categoria',
      width: '20%',
    },
  ];

  return (
    <>
      <PageHeader 
        title="Transações" 
        onAdd={handleAdd}
        addButtonLabel="Nova Transação"
      />

      <DataTable
        columns={columns}
        rows={data || []}
        idField="id"
        onEdit={handleEdit}
        onDelete={handleDelete}
        emptyMessage="Nenhuma transação cadastrada"
      />

      <FormModal
        open={modalOpen}
        title={editingTransacao ? 'Editar Transação' : 'Nova Transação'}
        onClose={handleCloseModal}
        onSubmit={() => {
          const form = document.getElementById('transacao-form') as HTMLFormElement;
          form?.requestSubmit();
        }}
        isSubmitting={submitting}
      >
        <TransacaoForm 
          transacao={editingTransacao || undefined}
          onSubmit={handleSubmit}
        />
      </FormModal>
    </>
  );
}
