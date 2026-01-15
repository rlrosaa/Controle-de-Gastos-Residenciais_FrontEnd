/**
 * DataTable - Tabela responsiva com Material UI
 */

import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Tooltip,
} from '@mui/material';
import styled from 'styled-components';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';

const StyledTableContainer = styled(TableContainer)`
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  width: 100%;
  overflow-x: auto;
  background-color: white;
  border-radius: 4px;
  
  @media (max-width: 600px) {
    th, td {
      padding: 8px;
      font-size: 0.875rem;
    }
  }
`;

const StyledTableHead = styled(TableHead)`
  background-color: #f5f5f5;
  
  th {
    font-weight: 600;
    color: #333;
  }
`;

const ActionsCell = styled(TableCell)`
  white-space: nowrap;
`;

export interface Column<T> {
  field: keyof T;
  headerName: string;
  width?: string;
  align?: 'left' | 'center' | 'right';
  render?: (value: T[keyof T], row: T) => React.ReactNode;
}

interface DataTableProps<T> {
  columns: Column<T>[];
  rows: T[];
  idField: keyof T;
  onEdit?: (row: T) => void;
  onDelete?: (row: T) => void;
  emptyMessage?: string;
}

export default function DataTable<T>({
  columns,
  rows,
  idField,
  onEdit,
  onDelete,
  emptyMessage = 'Nenhum registro encontrado',
}: DataTableProps<T>) {
  return (
    <StyledTableContainer>
      <Table>
        <StyledTableHead>
          <TableRow>
            {columns.map((column) => (
              <TableCell
                key={String(column.field)}
                align={column.align || 'left'}
                style={{ width: column.width }}
              >
                {column.headerName}
              </TableCell>
            ))}
            {(onEdit || onDelete) && (
              <TableCell align="right">Ações</TableCell>
            )}
          </TableRow>
        </StyledTableHead>
        
        <TableBody>
          {rows.length === 0 ? (
            <TableRow>
              <TableCell
                colSpan={columns.length + (onEdit || onDelete ? 1 : 0)}
                align="center"
              >
                {emptyMessage}
              </TableCell>
            </TableRow>
          ) : (
            rows.map((row) => (
              <TableRow key={String(row[idField])} hover>
                {columns.map((column) => (
                  <TableCell
                    key={String(column.field)}
                    align={column.align || 'left'}
                  >
                    {column.render
                      ? column.render(row[column.field], row)
                      : String(row[column.field] ?? '')}
                  </TableCell>
                ))}
                
                {(onEdit || onDelete) && (
                  <ActionsCell align="right">
                    {onEdit && (
                      <Tooltip title="Editar">
                        <IconButton
                          size="small"
                          color="primary"
                          onClick={() => onEdit(row)}
                        >
                          <EditIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>
                    )}
                    {onDelete && (
                      <Tooltip title="Excluir">
                        <IconButton
                          size="small"
                          color="error"
                          onClick={() => onDelete(row)}
                        >
                          <DeleteIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>
                    )}
                  </ActionsCell>
                )}
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </StyledTableContainer>
  );
}
