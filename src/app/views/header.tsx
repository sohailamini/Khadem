import React, { useState, useEffect } from "react";
import {
  Box,
  Text,
  Button,
  Avatar,
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  MenuDivider,
  VStack,
  HStack,
} from "@chakra-ui/react";
import { useRouter } from "next/navigation";
import { useAuth } from "../context/AuthContext";
import { FaUser, FaSignOutAlt, FaCog } from "react-icons/fa";

export const Header = () => {
  const router = useRouter();
  const { user, isAuthenticated, logout } = useAuth();
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  const list = [
    { name: "Home", id: "home" },
    { name: "Services", id: "services" },
    { name: "How it works?", id: "how-it-works" },
    { name: "Providers", id: "providers" },
  ];

  useEffect(() => {
    let timeoutId: NodeJS.Timeout;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const scrollDifference = Math.abs(currentScrollY - lastScrollY);

      // Only trigger if scroll difference is significant (prevents tiny movements)
      if (scrollDifference < 5) return;

      const scrollingDown = currentScrollY > lastScrollY;
      const scrollingUp = currentScrollY < lastScrollY;

      // Clear previous timeout
      clearTimeout(timeoutId);

      if (scrollingDown && currentScrollY > 80) {
        // Scrolling down and past initial 80px
        timeoutId = setTimeout(() => setIsVisible(false), 100);
      } else if (scrollingUp) {
        // Scrolling up - show header immediately
        setIsVisible(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearTimeout(timeoutId);
    };
  }, [lastScrollY]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const headerHeight = 80; // Approximate header height
      const elementPosition = element.offsetTop - headerHeight;

      window.scrollTo({
        top: elementPosition,
        behavior: "smooth",
      });
    }
  };

  const handleLogin = () => {
    router.push("/login");
  };

  const handleSignup = () => {
    router.push("/register");
  };

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  return (
    <Box
      position="fixed"
      top={0}
      left={0}
      right={0}
      zIndex={1000}
      bg="rgba(255, 255, 255, 0.95)"
      backdropFilter="blur(10px)"
      boxShadow="0 4px 20px rgba(0, 0, 0, 0.1)"
      transform={isVisible ? "translateY(0)" : "translateY(-100%)"}
      transition="all 0.3s ease-in-out"
      display="flex"
      p={4}
      alignItems="center"
      borderBottom="1px solid"
      borderColor="gray.200"
    >
      <Text fontSize="xl" color="#FF6C37" fontWeight="bold" mx="4">
        KhedmatYar
      </Text>
      <Box
        flex="1"
        justifyContent="center"
        as="ul"
        m="0 auto"
        display="flex"
        gap={10}
        listStyleType="none"
      >
        {list.map((nav, i) => (
          <li key={i}>
            <Text
              cursor="pointer"
              color="gray.500"
              position="relative"
              onClick={() => scrollToSection(nav.id)}
              transition="all 0.3s ease"
              _active={{
                transform: "scale(0.95)",
                transition: "transform 0.1s ease",
              }}
              _after={{
                content: '""',
                position: "absolute",
                bottom: "-4px",
                left: "0",
                width: "0%",
                height: "2px",
                bg: "#FF6C37",
                transition: "width 0.3s ease",
              }}
              _hover={{
                color: "gray.700",
                transform: "translateY(-2px)",
                _after: {
                  width: "100%",
                },
              }}
            >
              {nav.name}
            </Text>
          </li>
        ))}
      </Box>
      <Box display="flex" alignItems="center" gap="2">
        {!isAuthenticated && (
          <Button
            bg="#FF6C37"
            _hover={{ bg: "#f6632e" }}
            size="sm"
            color="#fff"
          >
            Apply as a Service Provider
          </Button>
        )}

        {isAuthenticated ? (
          // User Profile Dropdown
          <Menu>
            <MenuButton
              as={Button}
              variant="ghost"
              size="sm"
              px={3}
              py={2}
              _hover={{ bg: "gray.100" }}
              _active={{ bg: "gray.200" }}
              transition="all 0.2s ease"
            >
              <HStack spacing={3}>
                <Avatar
                  size="sm"
                  name={user?.name}
                  src={user?.avatar}
                  bg="#FF6C37"
                  color="white"
                />
                <VStack
                  spacing={0}
                  align="start"
                  display={{ base: "none", md: "flex" }}
                >
                  <Text fontSize="sm" fontWeight="medium" color="gray.800">
                    {user?.name}
                  </Text>
                  <Text fontSize="xs" color="gray.500">
                    {user?.email}
                  </Text>
                </VStack>
              </HStack>
            </MenuButton>
            <MenuList
              bg="white"
              border="1px solid"
              borderColor="gray.200"
              boxShadow="lg"
              borderRadius="lg"
              py={2}
            >
              <MenuItem
                icon={<FaUser />}
                onClick={() => router.push("/profile")}
                _hover={{ bg: "gray.50" }}
                fontSize="sm"
              >
                Profile
              </MenuItem>
              <MenuItem
                icon={<FaCog />}
                onClick={() => router.push("/settings")}
                _hover={{ bg: "gray.50" }}
                fontSize="sm"
              >
                Settings
              </MenuItem>
              <MenuDivider />
              <MenuItem
                icon={<FaSignOutAlt />}
                onClick={handleLogout}
                _hover={{ bg: "red.50" }}
                color="red.600"
                fontSize="sm"
              >
                Sign Out
              </MenuItem>
            </MenuList>
          </Menu>
        ) : (
          // Login/Signup Links
          <HStack spacing={1}>
            <Text
              color="gray.600"
              cursor="pointer"
              textDecoration="underline"
              onClick={handleLogin}
              _hover={{ color: "#FF6C37" }}
              transition="color 0.2s ease"
            >
              Login{" "}
            </Text>
            <Text color="gray.600">/</Text>
            <Text
              color="gray.600"
              cursor="pointer"
              textDecoration="underline"
              onClick={handleSignup}
              _hover={{ color: "#FF6C37" }}
              transition="color 0.2s ease"
            >
              Signup
            </Text>
          </HStack>
        )}
      </Box>
    </Box>
  );
};
