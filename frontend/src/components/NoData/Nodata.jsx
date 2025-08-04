import { Box, Typography, Button } from '@mui/material';
import SentimentDissatisfiedIcon from '@mui/icons-material/SentimentDissatisfied';

function NoData({ text }) {
  return (
    <Box sx={{ textAlign: 'center', py: 5 }}>
      <SentimentDissatisfiedIcon sx={{ fontSize: 60, color: 'grey.400' }} />
      <Typography variant="h6" color="text.secondary" sx={{ mt: 2 }}>{text}</Typography>
    </Box>
  );
}

export default NoData;