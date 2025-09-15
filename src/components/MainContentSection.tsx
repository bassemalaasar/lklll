import React from 'react';
import { Stack, Typography, Link, Box } from '@mui/material';
import { styled } from '@mui/material/styles';
import VerifiedOutlinedIcon from '@mui/icons-material/VerifiedOutlined';
import SelectionBoxIcon from '../assets/icons/SelectionBoxIcon';

const ContentContainer = styled(Stack)(({ theme }) => ({
  gap: theme.spacing(5),
  maxWidth: 600
}));

const IconAndHeadingContainer = styled(Stack)(({ theme }) => ({
  gap: theme.spacing(7)
}));

const HeadingContainer = styled(Stack)(({ theme }) => ({
  gap: theme.spacing(3)
}));

const HeadingWrapper = styled(Box)({
  position: 'relative'
});

const SelectionOverlay = styled(Box)({
  position: 'absolute',
  top: 0,
  left: 210,
  zIndex: 1
});

const DiscountCode = styled(Typography)(({ theme }) => ({
  border: `2px dashed ${theme.palette.primary.main}`,
  padding: theme.spacing(1, 2),
  borderRadius: theme.spacing(1),
  display: 'inline-block',
  fontFamily: 'Inter, sans-serif',
  fontSize: '20px',
  fontWeight: 600,
  letterSpacing: '1px',
  color: theme.palette.primary.main
}));

const LinksContainer = styled(Stack)(({ theme }) => ({
  direction: 'row',
  gap: theme.spacing(3)
}));

const ActionLink = styled(Link)(({ theme }) => ({
  fontFamily: 'Inter, sans-serif',
  fontSize: '20px',
  fontWeight: 500,
  textDecorationLine: 'underline',
  color: theme.palette.primary.main,
  cursor: 'pointer',
  '&:hover': {
    textDecoration: 'underline'
  }
}));

interface MainContentSectionProps {
  mainHeading: string;
  description: string;
  discountCode: string;
  previewLink: string;
  websiteLink: string;
}

const MainContentSection: React.FC<MainContentSectionProps> = ({
  mainHeading,
  description,
  discountCode,
  previewLink,
  websiteLink
}) => {
  return (
    <ContentContainer>
      <IconAndHeadingContainer>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <VerifiedOutlinedIcon sx={{ fontSize: 80, color: 'primary.main' }} />
          <Typography variant="body1" color="text.primary" sx={{ fontWeight: 600 }}>
            #1 Design & Tech
          </Typography>
        </Box>
        
        <HeadingContainer>
          <HeadingWrapper>
            <Typography variant="h1" color="text.primary">
              {mainHeading}
            </Typography>
            <SelectionOverlay>
              <SelectionBoxIcon width={324} height={72} color="#6941c6" />
            </SelectionOverlay>
          </HeadingWrapper>
          
          <Typography variant="subtitle1" color="text.secondary">
            {description}
          </Typography>
        </HeadingContainer>
      </IconAndHeadingContainer>
      
      <DiscountCode>
        {discountCode}
      </DiscountCode>
      
      <LinksContainer direction="row">
        <ActionLink href="#" underline="always">
          {previewLink}
        </ActionLink>
        <ActionLink href="#" underline="always">
          {websiteLink}
        </ActionLink>
      </LinksContainer>
    </ContentContainer>
  );
};

export default MainContentSection;