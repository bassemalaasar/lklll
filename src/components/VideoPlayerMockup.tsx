import React from 'react';
import { Card, Stack, Typography, Box } from '@mui/material';
import { styled } from '@mui/material/styles';
import PauseButtonIcon from '../assets/icons/PauseButtonIcon';
import VolumeIcon from '../assets/icons/VolumeIcon';

const VideoCard = styled(Card)(({ theme }) => ({
  borderRadius: 12,
  border: '0.5px solid rgba(0, 0, 0, 0.10)',
  backgroundImage: 'url(/assets/images/video-background.jpg)',
  backgroundRepeat: 'no-repeat',
  backgroundSize: 'cover',
  backgroundPosition: '50%',
  width: 535,
  height: 396,
  position: 'relative',
  display: 'flex',
  alignItems: 'flex-end',
  padding: theme.spacing(2)
}));

const ControlsContainer = styled(Stack)(({ theme }) => ({
  backgroundColor: 'rgba(0, 0, 0, 0.5)',
  borderRadius: theme.spacing(1),
  padding: theme.spacing(1),
  gap: theme.spacing(0.25)
}));

const ProgressContainer = styled(Stack)(({ theme }) => ({
  alignItems: 'center',
  gap: theme.spacing(1)
}));

const ProgressBar = styled(Box)(({ theme }) => ({
  width: 102,
  height: 8,
  borderRadius: 9999,
  backgroundColor: 'rgba(255, 255, 255, 0.3)',
  position: 'relative',
  '&::after': {
    content: '""',
    position: 'absolute',
    left: 0,
    top: 0,
    width: '60%',
    height: '100%',
    borderRadius: 9999,
    backgroundColor: theme.palette.common.white
  }
}));

interface VideoPlayerMockupProps {
  timestamp: string;
}

const VideoPlayerMockup: React.FC<VideoPlayerMockupProps> = ({ timestamp }) => {
  return (
    <VideoCard>
      <ControlsContainer direction="row">
        <PauseButtonIcon width={12} height={14} color="#ffffff" />
        <VolumeIcon width={15} height={12} color="#ffffff" />
        <ProgressContainer direction="row">
          <Typography variant="caption" color="white">
            {timestamp}
          </Typography>
          <ProgressBar />
        </ProgressContainer>
      </ControlsContainer>
    </VideoCard>
  );
};

export default VideoPlayerMockup;