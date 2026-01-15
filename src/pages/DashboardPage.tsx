/**
 * DashboardPage - Visão geral do sistema com métricas principais
 */

import { Box } from '@mui/material';
import { usePessoas } from '@/features/pessoas/hooks';
import { useCategorias } from '@/features/categorias/hooks';
import { PageHeader, StatsCard, LoadingSpinner, ErrorMessage } from '@/components/ui';
import { formatCurrency } from '@/utils';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import TrendingDownIcon from '@mui/icons-material/TrendingDown';
import PeopleIcon from '@mui/icons-material/People';

export default function DashboardPage() {
  const { data: pessoasData, loading: pessoasLoading, error: pessoasError } = usePessoas();
  const { loading: categoriasLoading, error: categoriasError } = useCategorias();

  if (pessoasLoading || categoriasLoading) {
    return <LoadingSpinner message="Carregando dashboard..." />;
  }

  if (pessoasError) {
    return <ErrorMessage message={pessoasError} title="Erro ao carregar dados de pessoas" />;
  }

  if (categoriasError) {
    return <ErrorMessage message={categoriasError} title="Erro ao carregar dados de categorias" />;
  }

  const totais = pessoasData?.totaisGerais || {
    totalReceitas: 0,
    totalDespesas: 0,
    saldoLiquido: 0,
  };

  const numeroPessoas = pessoasData?.pessoas?.length || 0;

  return (
    <>
      <PageHeader title="Dashboard" />

      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3 }}>
        <Box sx={{ flex: { xs: '1 1 100%', sm: '1 1 calc(50% - 12px)', md: '1 1 calc(25% - 18px)' } }}>
          <StatsCard
            label="Total de Pessoas"
            value={numeroPessoas}
            icon={<PeopleIcon />}
            color="#1976d2"
          />
        </Box>

        <Box sx={{ flex: { xs: '1 1 100%', sm: '1 1 calc(50% - 12px)', md: '1 1 calc(25% - 18px)' } }}>
          <StatsCard
            label="Total de Receitas"
            value={formatCurrency(totais.totalReceitas ?? 0)}
            icon={<TrendingUpIcon />}
            color="#2e7d32"
          />
        </Box>

        <Box sx={{ flex: { xs: '1 1 100%', sm: '1 1 calc(50% - 12px)', md: '1 1 calc(25% - 18px)' } }}>
          <StatsCard
            label="Total de Despesas"
            value={formatCurrency(totais.totalDespesas ?? 0)}
            icon={<TrendingDownIcon />}
            color="#d32f2f"
          />
        </Box>

        <Box sx={{ flex: { xs: '1 1 100%', sm: '1 1 calc(50% - 12px)', md: '1 1 calc(25% - 18px)' } }}>
          <StatsCard
            label="Saldo Líquido"
            value={formatCurrency(totais.saldoLiquido ?? 0)}
            icon={<AccountBalanceWalletIcon />}
            color={(totais.saldoLiquido ?? 0) >= 0 ? '#2e7d32' : '#d32f2f'}
          />
        </Box>
      </Box>
    </>
  );
}
