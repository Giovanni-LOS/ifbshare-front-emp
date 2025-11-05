import React from 'react';
import { Box } from '@chakra-ui/react';
import Navbar from './components/Navbar';
import AdBanner from './components/AdBanner';

interface MainLayoutProps {
  children: React.ReactNode;
}

const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  return (
    <Box>
      <Navbar />
      <AdBanner height="60px" />
      <Box as="main">
        {children}
      </Box>
    </Box>
  );
};

export default MainLayout;
