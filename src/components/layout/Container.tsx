/**
 * Container - Wrapper responsivo com padding
 */

import { Container as MuiContainer } from '@mui/material';
import styled from 'styled-components';

const StyledContainer = styled(MuiContainer)`
  padding-top: 32px;
  padding-bottom: 32px;
  min-height: calc(100vh - 64px);
  width: 100%;
  max-width: 100% !important;
  
  @media (min-width: 1200px) {
    padding-left: 48px;
    padding-right: 48px;
  }
  
  @media (max-width: 1199px) {
    padding-left: 24px;
    padding-right: 24px;
  }
  
  @media (max-width: 600px) {
    padding-left: 16px;
    padding-right: 16px;
    padding-top: 16px;
  }
`;

interface ContainerProps {
  children: React.ReactNode;
}

export default function Container({ children }: ContainerProps) {
  return (
    <StyledContainer maxWidth={false} disableGutters>
      {children}
    </StyledContainer>
  );
}
