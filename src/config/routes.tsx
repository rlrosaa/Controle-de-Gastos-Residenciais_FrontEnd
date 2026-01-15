/**
 * Configuração de rotas da aplicação
 */

import { createBrowserRouter } from 'react-router-dom';
import { Layout } from '@/components/layout';
import DashboardPage from '@/pages/DashboardPage';
import PessoasPage from '@/pages/PessoasPage';
import CategoriasPage from '@/pages/CategoriasPage';
import TransacoesPage from '@/pages/TransacoesPage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: (
      <Layout>
        <DashboardPage />
      </Layout>
    ),
  },
  {
    path: '/pessoas',
    element: (
      <Layout>
        <PessoasPage />
      </Layout>
    ),
  },
  {
    path: '/categorias',
    element: (
      <Layout>
        <CategoriasPage />
      </Layout>
    ),
  },
  {
    path: '/transacoes',
    element: (
      <Layout>
        <TransacoesPage />
      </Layout>
    ),
  },
]);
