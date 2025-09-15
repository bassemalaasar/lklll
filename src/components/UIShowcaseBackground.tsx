import React from 'react';
import { Box, Typography } from '@mui/material';
import { styled } from '@mui/material/styles';
import CustomerMetricsCard from './CustomerMetricsCard';
import VideoPlayerMockup from './VideoPlayerMockup';
import AccountBalanceCard from './AccountBalanceCard';
import PurpleArrowIcon from '../assets/icons/PurpleArrowIcon';
import BlueArrowIcon from '../assets/icons/BlueArrowIcon';
import MeasurementLinesIcon from '../assets/icons/MeasurementLinesIcon';

const ShowcaseContainer = styled(Box)({
  position: 'relative',
  width: 742,
  height: 720,
  backgroundImage: 'url(/assets/backgrounds/ui-mockup-background.svg)',
  backgroundRepeat: 'no-repeat',
  backgroundSize: 'cover',
  backgroundPosition: 'center'
});

const AbsoluteBox = styled(Box)({
  position: 'absolute'
});

const UserName = styled(Typography)(({ theme }) => ({
  fontFamily: 'Inter, sans-serif',
  fontSize: '20px',
  fontWeight: 400,
  letterSpacing: '0.10px',
  color: theme.palette.common.white
}));

const MeasurementText = styled(Typography)(({ theme }) => ({
  fontFamily: 'Inter, sans-serif',
  fontSize: '12px',
  fontWeight: 500,
  color: theme.palette.error.main
}));

interface UIShowcaseBackgroundProps {
  customerData: {
    title: string;
    value: string;
    growthPercentage: string;
    growthDescription: string;
  };
  accountData: {
    accountType: string;
    balanceLabel: string;
    balance: string;
  };
  videoTimestamp: string;
  userName1: string;
  userName2: string;
  measurementText: string;
}

const UIShowcaseBackground: React.FC<UIShowcaseBackgroundProps> = ({
  customerData,
  accountData,
  videoTimestamp,
  userName1,
  userName2,
  measurementText
}) => {
  return (
    <ShowcaseContainer>
      {/* Purple Arrow */}
      <AbsoluteBox sx={{ top: 505, left: 14 }}>
        <PurpleArrowIcon width={25} height={28} color="#907cff" />
      </AbsoluteBox>
      
      {/* Customer Metrics Card */}
      <AbsoluteBox sx={{ top: 63, left: 110 }}>
        <CustomerMetricsCard {...customerData} />
      </AbsoluteBox>
      
      {/* Blue Arrow */}
      <AbsoluteBox sx={{ top: 381, left: 125 }}>
        <BlueArrowIcon width={25} height={28} color="#069afc" />
      </AbsoluteBox>
      
      {/* Video Player */}
      <AbsoluteBox sx={{ top: 154, left: 207 }}>
        <VideoPlayerMockup timestamp={videoTimestamp} />
      </AbsoluteBox>
      
      {/* User Name 1 */}
      <AbsoluteBox sx={{ top: 420, left: 158 }}>
        <UserName>{userName1}</UserName>
      </AbsoluteBox>
      
      {/* Account Balance Card */}
      <AbsoluteBox sx={{ top: 454, left: 358 }}>
        <AccountBalanceCard {...accountData} />
      </AbsoluteBox>
      
      {/* User Name 2 */}
      <AbsoluteBox sx={{ top: 544, left: 47 }}>
        <UserName>{userName2}</UserName>
      </AbsoluteBox>
      
      {/* Measurement Lines */}
      <AbsoluteBox sx={{ top: 454, left: 358 }}>
        <MeasurementLinesIcon width={25} height={200} color="#a4a7ae" />
      </AbsoluteBox>
      
      <AbsoluteBox sx={{ top: 454, left: 502 }}>
        <MeasurementLinesIcon width={25} height={200} color="#a4a7ae" />
      </AbsoluteBox>
      
      {/* Measurement Text */}
      <AbsoluteBox sx={{ top: 659, left: 355 }}>
        <MeasurementText>{measurementText}</MeasurementText>
      </AbsoluteBox>
      
      <AbsoluteBox sx={{ top: 659, left: 499 }}>
        <MeasurementText>{measurementText}</MeasurementText>
      </AbsoluteBox>
    </ShowcaseContainer>
  );
};

export default UIShowcaseBackground;