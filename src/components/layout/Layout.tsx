/**
 * Layout - Template principal da aplicação
 */

import { Box } from '@mui/material';
import styled from 'styled-components';
import Header from './Header';
import Container from './Container';

const LayoutWrapper = styled(Box)`
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  width: 100%;
  background-color: #f5f5f5;
  margin: 0;
  padding: 0;
`;

const MainContent = styled.main`
  flex: 1;
  width: 100%;
`;

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <LayoutWrapper>
      <Header />
      <MainContent>
        <Container>
          {children}
        </Container>
      </MainContent>
    </LayoutWrapper>
  );
}
