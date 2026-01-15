/**
 * FormModal - Modal genérico para formulários
 */

import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  IconButton,
} from '@mui/material';
import styled from 'styled-components';
import CloseIcon from '@mui/icons-material/Close';

const StyledDialogTitle = styled(DialogTitle)`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 24px !important;
  border-bottom: 1px solid #e0e0e0;
`;

const StyledDialogContent = styled(DialogContent)`
  padding: 24px !important;
  min-width: 500px;
  
  @media (max-width: 600px) {
    min-width: auto;
    width: 100%;
  }
`;

const StyledDialogActions = styled(DialogActions)`
  padding: 16px 24px !important;
  border-top: 1px solid #e0e0e0;
`;

interface FormModalProps {
  open: boolean;
  title: string;
  onClose: () => void;
  onSubmit: () => void;
  children: React.ReactNode;
  submitLabel?: string;
  cancelLabel?: string;
  isSubmitting?: boolean;
}

export default function FormModal({
  open,
  title,
  onClose,
  onSubmit,
  children,
  submitLabel = 'Salvar',
  cancelLabel = 'Cancelar',
  isSubmitting = false,
}: FormModalProps) {
  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <StyledDialogTitle>
        {title}
        <IconButton
          aria-label="fechar"
          onClick={onClose}
          size="small"
          disabled={isSubmitting}
        >
          <CloseIcon />
        </IconButton>
      </StyledDialogTitle>

      <StyledDialogContent>{children}</StyledDialogContent>

      <StyledDialogActions>
        <Button onClick={onClose} disabled={isSubmitting}>
          {cancelLabel}
        </Button>
        <Button
          onClick={onSubmit}
          variant="contained"
          color="primary"
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Salvando...' : submitLabel}
        </Button>
      </StyledDialogActions>
    </Dialog>
  );
}
