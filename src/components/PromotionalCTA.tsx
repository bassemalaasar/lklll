import React from 'react';
import { Box, Stack } from '@mui/material';
import { styled } from '@mui/material/styles';
import { ThemeProvider } from '@mui/material/styles';
import MainContentSection from './MainContentSection';
import UIShowcaseBackground from './UIShowcaseBackground';
import { staticContent } from './PromotionalCTAMockData';
import theme from '../theme';

const CTAContainer = styled(Box)(({ theme }) => ({
  border: `16px solid ${theme.palette.primary.main}`,
  width: 1280,
  height: 720,
  display: 'flex',
  alignItems: 'stretch',
  backgroundColor: theme.palette.background.default
}));

const ContentSection = styled(Box)(({ theme }) => ({
  flex: '0 0 538px',
  padding: theme.spacing(9),
  display: 'flex',
  alignItems: 'center'
}));

const ShowcaseSection = styled(Box)({
  flex: 1,
  position: 'relative'
});

const PromotionalCTA: React.FC = () => {
  const customerData = {
    title: staticContent.totalCustomers.replace(/,/g, '') + ' customers',
    value: staticContent.totalCustomers,
    growthPercentage: staticContent.growthPercentage,
    growthDescription: staticContent.growthText
  };

  const accountData = {
    accountType: staticContent.accountType,
    balanceLabel: staticContent.balanceLabel,
    balance: staticContent.balance
  };

  return (
    <ThemeProvider theme={theme}>
      <CTAContainer>
        <ContentSection>
          <MainContentSection
            mainHeading={staticContent.mainHeading}
            description={staticContent.description}
            discountCode={staticContent.discountCode}
            previewLink={staticContent.previewLink}
            websiteLink={staticContent.websiteLink}
          />
        </ContentSection>
        
        <ShowcaseSection>
          <UIShowcaseBackground
            customerData={customerData}
            accountData={accountData}
            videoTimestamp={staticContent.videoTimestamp}
            userName1={staticContent.userName1}
            userName2={staticContent.userName2}
            measurementText={staticContent.measurementText}
          />
        </ShowcaseSection>
      </CTAContainer>
    </ThemeProvider>
  );
};

export default PromotionalCTA;