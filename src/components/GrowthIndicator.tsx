import React from 'react';
import { Stack, Typography, Box } from '@mui/material';
import { styled } from '@mui/material/styles';
import GrowthArrowIcon from '../assets/icons/GrowthArrowIcon';

const GrowthContainer = styled(Stack)(({ theme }) => ({
  alignItems: 'center',
  gap: theme.spacing(0.5)
}));

const GrowthDot = styled(Box)(({ theme }) => ({
  width: 10,
  height: 10,
  borderRadius: '50%',
  border: `2px solid ${theme.palette.success.main}`,
  backgroundColor: 'transparent'
}));

interface GrowthIndicatorProps {
  percentage: string;
  description: string;
}

const GrowthIndicator: React.FC<GrowthIndicatorProps> = ({ percentage, description }) => {
  return (
    <Stack direction="row" spacing={1} alignItems="center">
      <GrowthContainer direction="row">
        <GrowthArrowIcon width={15} height={9} color="#12b76a" />
        <Typography variant="body2" sx={{ color: 'success.light' }}>
          {percentage}
        </Typography>
      </GrowthContainer>
      <Typography variant="body2" color="text.secondary" sx={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
        {description}
      </Typography>
      <GrowthDot />
    </Stack>
  );
};

export default GrowthIndicator;