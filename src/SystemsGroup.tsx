import {
  HStack,
  Stack,
  Text,
  type UseDisclosureReturn,
} from "@chakra-ui/react";
import SystemCard from "./SystemCard";
import type { System, SystemsGroup } from "./types";

type SystemsGroupProps = SystemsGroup & {
  setDrawerSystem: React.Dispatch<React.SetStateAction<System>>;
  onDrawerOpen: UseDisclosureReturn["onOpen"];
  onSystemRemove: (system: System) => void;
};

export default function SystemsGroup({
  systems,
  label,
  setDrawerSystem,
  onDrawerOpen,
  onSystemRemove,
}: SystemsGroupProps) {
  return (
    <Stack gap={4} h="full">
      <HStack>
        <Text fontWeight={800} fontSize="lg">
          {label} ({systems.length})
        </Text>
      </HStack>
      {systems.map((system) => (
        <SystemCard
          onClick={() => {
            setDrawerSystem(system);
            onDrawerOpen();
          }}
          onRemove={onSystemRemove}
          system={system}
        />
      ))}
    </Stack>
  );
}
