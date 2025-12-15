import {
  Badge,
  Code,
  Flex,
  HStack,
  Icon,
  IconButton,
  Spacer,
  Stack,
  Text,
} from "@chakra-ui/react";
import type { ElementType } from "react";
import {
  BlocksIcon,
  DatabaseIcon,
  LayoutGrid,
  ServerCogIcon,
  XIcon,
} from "lucide-react";
import type { System } from "./types";
import { getShortCategory } from "./data";

type SystemCardProps = {
  onClick: () => void;
  onRemove: (system: System) => void;
  system: System;
};

const systemTypeIconMap: Record<string, ElementType> = {
  Application: LayoutGrid,
  Service: ServerCogIcon,
  Database: DatabaseIcon,
  Integration: BlocksIcon,
};

export default function SystemCard({
  system,
  onClick,
  onRemove,
}: SystemCardProps) {
  return (
    <Flex
      role="group"
      _hover={{ borderColor: "gray.500" }}
      cursor="pointer"
      onClick={onClick}
      minW="320px"
      bg="gray.50"
      direction="column"
      rounded="md"
      border="1px solid"
      borderColor="gray.400"
      pos="relative"
    >
      <IconButton
        aria-label="Remove System"
        _groupHover={{
          opacity: 1,
        }}
        opacity={0}
        isRound
        bg="gray.400"
        icon={<XIcon size={16} />}
        pos="absolute"
        top={-2}
        right={-2}
        size="xs"
        onClick={(e) => {
          e.stopPropagation();
          onRemove(system);
        }}
      />
      <HStack
        roundedTop="md"
        bg="gray.200"
        p={3}
        borderBottom="1px solid"
        borderColor="gray.400"
      >
        <Text fontWeight={700}>{system.name}</Text>
        <Spacer />
        <Icon as={systemTypeIconMap?.[system.system_type]} />
      </HStack>

      <Stack p={2}>
        <HStack>
          <Text>Key: </Text>
          <Code>{system.fides_key}</Code>
        </HStack>

        <HStack wrap="wrap" gap={2}>
          {system.privacy_declarations.map((decl) =>
            decl.data_categories.map((c) => (
              <Badge key={c} fontSize="10px">
                {getShortCategory(c)}
              </Badge>
            )),
          )}
        </HStack>
      </Stack>
    </Flex>
  );
}
