
import React from 'react';
import {
  Modal, ModalOverlay, ModalContent, ModalHeader, ModalBody, ModalCloseButton
} from '@chakra-ui/modal';
import { Button, List, ListItem, Icon, VStack, Text, HStack } from '@chakra-ui/react';
import { FaCheckCircle, FaStar } from 'react-icons/fa';

interface UpgradeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const benefits = [
  'Downloads ilimitados de todos os materiais.',
  'Navegação sem anúncios publicitários.',
  'Acesso exclusivo a conteúdos verificados.',
  'Selo PRO para destacar seu perfil.',
];

const UpgradeModal: React.FC<UpgradeModalProps> = ({ isOpen, onClose }) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} isCentered size="lg">
      <ModalOverlay bg='blackAlpha.300' backdropFilter='blur(10px)' />
      <ModalContent borderRadius="xl">
        <ModalHeader 
          textAlign="center" 
          fontSize="2xl" 
          fontWeight="bold"
          borderTopRadius="xl"
          bg="blue.500"
          color="white"
        >
          <HStack justify="center">
            <FaStar />
            <Text>Seja um Membro PRO!</Text>
          </HStack>
        </ModalHeader>
        <ModalCloseButton color="white" />
        <ModalBody p={8}>
          <VStack spacing={4}>
            <Text fontSize="lg" textAlign="center">Desbloqueie todos os benefícios da plataforma e acelere seus estudos.</Text>
            <List spacing={3} w="100%">
              {benefits.map((benefit, index) => (
                <ListItem key={index} fontSize="md">
                  <Icon as={FaCheckCircle} color='green.500' mr={2} />
                  {benefit}
                </ListItem>
              ))}
            </List>
            <Button 
              colorScheme="blue" 
              size="lg" 
              w="100%" 
              mt={4}
              onClick={() => alert('Redirecionando para a página de pagamento...')}
            >
              Fazer Upgrade Agora
            </Button>
          </VStack>
        </ModalBody>
      </ModalContent>
    </Modal>
  );
};

export default UpgradeModal;
