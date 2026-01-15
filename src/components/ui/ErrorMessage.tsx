/**
 * ErrorMessage - Componente para exibir mensagens de erro
 */

import { Alert, AlertTitle, Box } from '@mui/material';
import styled from 'styled-components';

const ErrorContainer = styled(Box)`
  margin: 24px 0;
`;

interface ErrorMessageProps {
  message: string;
  title?: string;
}

export default function ErrorMessage({ 
  message, 
  title = 'Erro' 
}: ErrorMessageProps) {
  return (
    <ErrorContainer>
      <Alert severity="error">
        <AlertTitle>{title}</AlertTitle>
        {message}
      </Alert>
    </ErrorContainer>
  );
}
