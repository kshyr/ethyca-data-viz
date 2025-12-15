import {
  Badge,
  Box,
  Code,
  Divider,
  Drawer,
  DrawerBody,
  DrawerCloseButton,
  DrawerContent,
  DrawerHeader,
  DrawerOverlay,
  HStack,
  Stack,
  Tag,
  TagLabel,
  TagLeftIcon,
  Text,
  type UseDisclosureReturn,
} from "@chakra-ui/react";
import { useRef } from "react";
import type { System } from "./types";
import { ViewIcon } from "lucide-react";
import { getShortCategory } from "./data";

type SystemDrawerProps = { disclosure: UseDisclosureReturn; system: System };

export default function SystemDrawer({
  system,
  disclosure,
}: SystemDrawerProps) {
  const { isOpen, onClose } = disclosure;
  const btnRef = useRef(null);

  return (
    <Drawer
      isOpen={isOpen}
      placement="right"
      onClose={onClose}
      finalFocusRef={btnRef}
    >
      <DrawerOverlay />
      <DrawerContent>
        <DrawerCloseButton />
        <DrawerHeader borderBottomWidth="1px">{system?.name}</DrawerHeader>

        <DrawerBody>
          {system && (
            <Stack align="stretch" gap={6} py={4}>
              <Box>
                <HStack mb={2}>
                  <Badge colorScheme="purple" fontSize="0.8em">
                    {system.system_type}
                  </Badge>
                  <Code>{system.fides_key}</Code>
                </HStack>
                <Text color="gray.700">{system.description}</Text>
              </Box>

              <Divider />

              <Stack>
                <Text fontWeight={700} fontSize="lg">
                  System Dependencies
                </Text>
                {system.system_dependencies.length > 0 ? (
                  <HStack wrap="wrap" gap={2}>
                    {system.system_dependencies.map((dep) => (
                      <Tag
                        key={dep}
                        size="md"
                        borderRadius="full"
                        variant="subtle"
                        colorScheme="cyan"
                      >
                        <TagLeftIcon boxSize="12px" as={ViewIcon} />
                        <TagLabel>{dep}</TagLabel>
                      </Tag>
                    ))}
                  </HStack>
                ) : (
                  <Text fontSize="sm" fontStyle="italic" color="gray.500">
                    No dependencies declared.
                  </Text>
                )}
              </Stack>

              <Divider />

              <Stack>
                <Text fontWeight={700} fontSize="lg">
                  Privacy Declarations
                </Text>

                <Stack align="stretch" gap={4}>
                  {system.privacy_declarations.map((decl, i) => (
                    <Box
                      key={i}
                      p={3}
                      borderWidth="1px"
                      borderRadius="md"
                      bg="gray.50"
                    >
                      <Text fontWeight="bold" fontSize="sm" mb={2}>
                        {decl.name}
                      </Text>

                      <Stack align="start" spacing={2}>
                        <Box>
                          <Text
                            fontSize="xs"
                            fontWeight="bold"
                            color="gray.500"
                            mb={1}
                          >
                            DATA USE
                          </Text>
                          <Badge variant="outline" colorScheme="blue">
                            {decl.data_use}
                          </Badge>
                        </Box>

                        <Box width="100%">
                          <Text
                            fontSize="xs"
                            fontWeight="bold"
                            color="gray.500"
                            mb={1}
                          >
                            CATEGORIES
                          </Text>
                          <HStack wrap="wrap" spacing={1}>
                            {decl.data_categories.map((c) => (
                              <Badge key={c} fontSize="10px">
                                {getShortCategory(c)}
                              </Badge>
                            ))}
                          </HStack>
                        </Box>
                      </Stack>
                    </Box>
                  ))}
                </Stack>
              </Stack>
            </Stack>
          )}
        </DrawerBody>
      </DrawerContent>
    </Drawer>
  );
}
