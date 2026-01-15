/**
 * PageHeader - Cabeçalho de página com título e ações
 */

import { Box, Typography, Button } from '@mui/material';
import styled from 'styled-components';
import AddIcon from '@mui/icons-material/Add';

const HeaderContainer = styled(Box)`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  gap: 16px;
  flex-wrap: wrap;
  
  @media (max-width: 600px) {
    margin-bottom: 16px;
    
    button {
      width: 100%;
    }
  }
`;

const Title = styled(Typography)`
  font-weight: 600 !important;
  color: #333;
`;

interface PageHeaderProps {
  title: string;
  onAdd?: () => void;
  addButtonLabel?: string;
}

export default function PageHeader({ 
  title, 
  onAdd, 
  addButtonLabel = 'Novo' 
}: PageHeaderProps) {
  return (
    <HeaderContainer>
      <Title variant="h4">{title}</Title>
      {onAdd && (
        <Button
          variant="contained"
          color="primary"
          startIcon={<AddIcon />}
          onClick={onAdd}
        >
          {addButtonLabel}
        </Button>
      )}
    </HeaderContainer>
  );
}
