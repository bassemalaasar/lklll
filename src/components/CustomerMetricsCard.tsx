import React from 'react';
import { Card, Stack, Typography, Box } from '@mui/material';
import { LineChart } from '@mui/x-charts/LineChart';
import { styled } from '@mui/material/styles';
import GrowthIndicator from './GrowthIndicator';
import { customerMetricsData } from './PromotionalCTAMockData';

const MetricsCard = styled(Card)(({ theme }) => ({
  padding: theme.spacing(3),
  borderRadius: 12,
  border: '1px solid rgba(0, 0, 0, 0.10)',
  boxShadow: '0px 4px 6px rgba(10, 13, 18, 0.03), 0px 12px 16px rgba(10, 13, 18, 0.08)',
  backgroundColor: theme.palette.background.paper,
  width: 390,
  height: 178
}));

const ChartContainer = styled(Box)({
  width: 50,
  height: 30,
  marginLeft: 'auto'
});

interface CustomerMetricsCardProps {
  title: string;
  value: string;
  growthPercentage: string;
  growthDescription: string;
}

const CustomerMetricsCard: React.FC<CustomerMetricsCardProps> = ({ 
  title, 
  value, 
  growthPercentage, 
  growthDescription 
}) => {
  return (
    <MetricsCard>
      <Stack spacing={3}>
        <Typography variant="body1" color="text.primary">
          {title}
        </Typography>
        
        <Stack direction="row" spacing={2} alignItems="flex-start">
          <Stack spacing={1}>
            <Typography variant="h4" color="text.primary">
              {value}
            </Typography>
            <GrowthIndicator 
              percentage={growthPercentage}
              description={growthDescription}
            />
          </Stack>
          
          <ChartContainer>
            <LineChart
              width={50}
              height={30}
              series={[
                {
                  data: customerMetricsData.map(item => item.customers),
                  color: '#12b76a',
                  curve: 'linear'
                }
              ]}
              xAxis={[{ 
                data: customerMetricsData.map(item => item.month),
                hideTooltip: true,
                disableLine: true,
                disableTicks: true
              }]}
              yAxis={[{ 
                hideTooltip: true,
                disableLine: true,
                disableTicks: true
              }]}
              margin={{ top: 5, right: 5, bottom: 5, left: 5 }}
              skipAnimation={false}
            />
          </ChartContainer>
        </Stack>
      </Stack>
    </MetricsCard>
  );
};

export default CustomerMetricsCard;