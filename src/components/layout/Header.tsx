/**
 * Header - Barra de navegação superior
 */

import { AppBar, Toolbar, Typography, Box } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import styled from 'styled-components';
import HomeIcon from '@mui/icons-material/Home';
import PeopleIcon from '@mui/icons-material/People';
import CategoryIcon from '@mui/icons-material/Category';
import ReceiptIcon from '@mui/icons-material/Receipt';

const StyledAppBar = styled(AppBar)`
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
`;

const NavButton = styled(RouterLink)`
  margin-left: 16px !important;
  color: white !important;
  text-decoration: none;
  padding: 6px 16px;
  border-radius: 4px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  transition: background-color 0.2s;
  
  &:hover {
    background-color: rgba(255, 255, 255, 0.1);
  }
  
  svg {
    font-size: 1.25rem;
  }
`;

const Logo = styled(Typography)`
  flex-grow: 1;
  font-weight: 600 !important;
`;

export default function Header() {
  return (
    <StyledAppBar position="static">
      <Toolbar>
        <Logo variant="h6">
          Controle de Gastos
        </Logo>
        
        <Box>
          <NavButton to="/">
            <HomeIcon />
            Dashboard
          </NavButton>
          
          <NavButton to="/pessoas">
            <PeopleIcon />
            Pessoas
          </NavButton>
          
          <NavButton to="/categorias">
            <CategoryIcon />
            Categorias
          </NavButton>
          
          <NavButton to="/transacoes">
            <ReceiptIcon />
            Transações
          </NavButton>
        </Box>
      </Toolbar>
    </StyledAppBar>
  );
}
