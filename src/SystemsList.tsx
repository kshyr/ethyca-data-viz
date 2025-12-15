import { Flex, type UseDisclosureReturn } from "@chakra-ui/react";
import SystemsGroup from "./SystemsGroup";
import type { System, SystemsGroup as SystemsGroupType } from "./types";

type SystemsListProps = {
  systemsGroups: SystemsGroupType[];
  setDrawerSystem: React.Dispatch<React.SetStateAction<System>>;
  onDrawerOpen: UseDisclosureReturn["onOpen"];
  onSystemRemove: (system: System) => void;
};

export default function SystemsList({
  systemsGroups,
  setDrawerSystem,
  onDrawerOpen,
  onSystemRemove,
}: SystemsListProps) {
  return (
    <Flex bg="gray.300" flex={1} p={4} gap={8} overflow="auto">
      {systemsGroups.map(({ label, systems }) => (
        <SystemsGroup
          key={label}
          systems={systems}
          label={label}
          setDrawerSystem={setDrawerSystem}
          onDrawerOpen={onDrawerOpen}
          onSystemRemove={onSystemRemove}
        />
      ))}
    </Flex>
  );
}
