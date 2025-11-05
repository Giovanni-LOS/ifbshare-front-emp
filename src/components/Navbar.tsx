import { Box, Container, Flex, HStack, Text  } from "@chakra-ui/react";
import { Link } from "react-router-dom";
import { ColorModeButton } from "./ui/color-mode.jsx";
import "../global.css";
import logo from "../assets/icon.svg";
import {useUserProfileStore} from "@/store/user.ts";
import {useEffect, useState} from "react";
import { toaster } from "./ui/toaster.jsx";
import CreatePostButton from "./CreatePostButton";
import UserStats from "./UserStats";


const Navbar = () => {

    const [nickname, setNickname] = useState("Conta");
    const { getUserProfile, user, loggedIn } = useUserProfileStore();

    useEffect(() => {
        const fetchUserProfile = async () => {
            const { success, message } = await getUserProfile();
            if (!success) {
                const errorMessage = typeof message === 'string' ? message : 'Falha ao carregar dados do usuário.';
                toaster.create({ description: errorMessage, title: 'Error', type: "error" });
            }
        };
        fetchUserProfile();
    }, [getUserProfile]);


    useEffect(() => {
        if (loggedIn) {
            setNickname(user.nickname);
        }
    }, [user]);


    return (
        <Container p="0" maxW="100vw" px={33} bg={{base: "var(--mint-green)", _dark: "var(--mint-green)"}}>
            <Flex
                h={16}
                alignItems={"center"}
                justifyContent={"space-between"}
                flexDir={{
                    base: "column",
                    sm: "row",
                }}
            >
                <HStack spacing={8} alignItems={'center'}>
                    <Link to="/">
                        <HStack>
                            <img src={logo} alt="Logo" width={50} height={50} />
                            <Text fontSize="2xl" fontWeight="bold" className="nabla-font">
                                IFB Share
                            </Text>
                        </HStack>
                    </Link>
                    <HStack as={'nav'} spacing={4} display={{ base: 'none', md: 'flex' }}>
                        <Link to="/"><Text>Home</Text></Link>
                        <Link to="/profile"><Text>{nickname}</Text></Link>
                    </HStack>
                </HStack>

                <Flex alignItems={'center'} gap={4}>
                    {loggedIn && (
                        <UserStats level={5} currentPoints={1250} pointsToNextLevel={1500} />
                    )}
                    <CreatePostButton />
                    <ColorModeButton />
                    {/* Aqui podemos adicionar o Avatar do usuário no futuro */}
                </Flex>
            </Flex>
        </Container>
    );
};
export default Navbar;