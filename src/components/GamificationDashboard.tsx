
import React from 'react';
import { Box, Text, SimpleGrid, VStack, HStack, Button } from '@chakra-ui/react';
import { FaFileUpload, FaStar, FaMedal, FaBookReader } from 'react-icons/fa';

// Dados de exemplo para as conquistas
const achievements = [
  { name: 'Iniciante', icon: FaStar, unlocked: true, description: 'Fez seu primeiro upload.' },
  { name: 'Uploader Mestre', icon: FaFileUpload, unlocked: true, description: 'Enviou 10 materiais.' },
  { name: 'Ajudante da Comunidade', icon: FaMedal, unlocked: false, description: 'Recebeu 20 avaliações positivas.' },
  { name: 'Leitor Ávido', icon: FaBookReader, unlocked: true, description: 'Visualizou 25 materiais.' },
  { name: 'Veterano Ativo', icon: FaStar, unlocked: false, description: 'Completou 1 ano na plataforma.' },
  { name: 'Colaborador Top', icon: FaMedal, unlocked: false, description: 'Seu material foi o mais baixado do mês.' },
];

// Dados de exemplo para as missões
const missions = [
    { name: 'Faça 3 uploads de provas de Cálculo', current: 1, target: 3 },
    { name: 'Avalie 5 resumos de Programação', current: 4, target: 5 },
]

const GamificationDashboard = () => {
  // Simulação de dados do usuário
  const freeDownloads = { current: 2, limit: 5 };

  return (
    <Box className="w-full mt-8" borderWidth="1px" borderRadius="md" p={6}>
        <VStack spacing={6} align="stretch">
                {/* Seção Freemium */}
                <Box>
                    <HStack justify="space-between" align="center">
                        <Text fontSize="md">
                            Você usou <Text as="b">{freeDownloads.current}</Text> de <Text as="b">{freeDownloads.limit}</Text> downloads gratuitos este mês.
                        </Text>
                        <Button colorScheme="yellow" size="sm">Upgrade para Ilimitado</Button>
                    </HStack>
                </Box>

                {/* Seção de Missões */}
                <Box>
                    <Text fontSize="xl" fontWeight="bold" mb={4}>Missões Semanais</Text>
                    <VStack spacing={4} align="stretch">
                        {missions.map(mission => (
                            <Box key={mission.name}>
                                <Text fontSize="md" mb={1}>{mission.name}</Text>
                                <HStack>
                                    <Box h="1.5" className="flex-grow" bg="gray.200" borderRadius="md">
                                        <Box h="1.5" bg="blue.500" borderRadius="md" style={{ width: `${(mission.current / mission.target) * 100}%` }} />
                                    </Box>
                                    <Text fontSize="sm" color="gray.500">{mission.current}/{mission.target}</Text>
                                </HStack>
                            </Box>
                        ))}
                    </VStack>
                </Box>

                {/* Seção de Conquistas */}
                <Box>
                    <Text fontSize="xl" fontWeight="bold" mb={4}>Conquistas</Text>
                    <SimpleGrid columns={{ base: 3, sm: 4, md: 6 }} spacing={4}>
                    {achievements.map((ach, index) => (
                        <VStack key={index} title={ach.description}>
                        <Box
                            p={4}
                            borderRadius="full"
                            bg={ach.unlocked ? 'blue.500' : 'gray.200'}
                            color={ach.unlocked ? 'white' : 'gray.500'}
                            className="transition-all duration-300"
                        >
                            <ach.icon size="2em" />
                        </Box>
                        <Text fontSize="sm" textAlign="center" fontWeight={ach.unlocked ? 'semibold' : 'normal'}>
                            {ach.name}
                        </Text>
                        </VStack>
                    ))}
                    </SimpleGrid>
                </Box>
            </VStack>
    </Box>
  );
};

export default GamificationDashboard;
