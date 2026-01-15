/**
 * LoadingSpinner - Indicador de carregamento
 */

import { Box, CircularProgress, Typography } from '@mui/material';
import styled from 'styled-components';

const SpinnerContainer = styled(Box)`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 48px;
  gap: 16px;
`;

interface LoadingSpinnerProps {
  message?: string;
  size?: number;
}

export default function LoadingSpinner({ 
  message = 'Carregando...', 
  size = 40 
}: LoadingSpinnerProps) {
  return (
    <SpinnerContainer>
      <CircularProgress size={size} />
      {message && (
        <Typography variant="body2" color="textSecondary">
          {message}
        </Typography>
      )}
    </SpinnerContainer>
  );
}
