
import React from 'react';
import { Box, Text } from '@chakra-ui/react';

interface AdBannerProps {
  width?: string;
  height?: string;
}

const AdBanner: React.FC<AdBannerProps> = ({ width = '100%', height = '100px' }) => {
  return (
    <Box
      width={width}
      height={height}
      bg="gray.200"
      border="2px dashed"
      borderColor="gray.400"
      display="flex"
      alignItems="center"
      justifyContent="center"
      my={4}
      borderRadius="md"
    >
      <Text color="gray.500" fontWeight="bold">Bloco de Anúncio</Text>
    </Box>
  );
};

export default AdBanner;
