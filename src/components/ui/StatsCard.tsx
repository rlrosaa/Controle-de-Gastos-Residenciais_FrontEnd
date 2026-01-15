/**
 * StatsCard - Card para exibir métricas/estatísticas
 */

import { Card, CardContent, Typography, Box } from '@mui/material';
import styled from 'styled-components';

const StyledCard = styled(Card)`
  height: 100%;
  transition: transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out;
  
  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  }
`;

const IconContainer = styled(Box)<{ color: string }>`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  border-radius: 8px;
  background-color: ${props => props.color};
  margin-bottom: 16px;
  
  svg {
    color: white;
    font-size: 24px;
  }
`;

const Value = styled(Typography)`
  font-weight: 600 !important;
  margin-bottom: 4px !important;
`;

const Label = styled(Typography)`
  color: #666;
`;

interface StatsCardProps {
  label: string;
  value: string | number;
  icon?: React.ReactNode;
  color?: string;
}

export default function StatsCard({ 
  label, 
  value, 
  icon,
  color = '#1976d2' 
}: StatsCardProps) {
  return (
    <StyledCard>
      <CardContent>
        {icon && <IconContainer color={color}>{icon}</IconContainer>}
        <Value variant="h5">{value}</Value>
        <Label variant="body2">{label}</Label>
      </CardContent>
    </StyledCard>
  );
}
