import React from 'react';
import { Card, Stack, Typography, Box } from '@mui/material';
import { PieChart } from '@mui/x-charts/PieChart';
import { styled } from '@mui/material/styles';
import { accountBalanceData } from './PromotionalCTAMockData';

const BalanceCard = styled(Card)(({ theme }) => ({
  padding: theme.spacing(3),
  borderRadius: 12,
  border: '1px solid rgba(0, 0, 0, 0.10)',
  boxShadow: '0px 1px 2px rgba(10, 13, 18, 0.05)',
  backgroundColor: theme.palette.background.paper,
  width: 384,
  height: 170
}));

const ChartContainer = styled(Box)({
  width: 120,
  height: 120
});

interface AccountBalanceCardProps {
  accountType: string;
  balanceLabel: string;
  balance: string;
}

const AccountBalanceCard: React.FC<AccountBalanceCardProps> = ({ 
  accountType, 
  balanceLabel, 
  balance 
}) => {
  return (
    <BalanceCard>
      <Stack direction="row" spacing={3} alignItems="center">
        <ChartContainer>
          <PieChart
            series={[
              {
                data: accountBalanceData,
                innerRadius: 40,
                outerRadius: 60,
                paddingAngle: 0,
                cornerRadius: 0,
                startAngle: 0,
                endAngle: 360
              }
            ]}
            width={120}
            height={120}
            margin={{ top: 0, right: 0, bottom: 0, left: 0 }}
            skipAnimation={false}
          />
        </ChartContainer>
        
        <Stack spacing={3}>
          <Typography variant="body1" color="text.primary">
            {accountType}
          </Typography>
          <Stack spacing={1}>
            <Typography variant="body2" color="text.secondary">
              {balanceLabel}
            </Typography>
            <Typography variant="h5" color="text.primary">
              {balance}
            </Typography>
          </Stack>
        </Stack>
      </Stack>
    </BalanceCard>
  );
};

export default AccountBalanceCard;