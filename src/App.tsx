import { useMemo, useState } from "react";
import { Flex, useDisclosure } from "@chakra-ui/react";
import { SYSTEMS_DATA } from "./data";
import Header from "./Header";
import SystemsList from "./SystemsList";
import { GroupBy, type System } from "./types";
import SystemDrawer from "./SystemDrawer";

function App() {
  const [systems, setSystems] = useState<System[]>(SYSTEMS_DATA);
  const [groupBy, setGroupBy] = useState<GroupBy>(GroupBy.Type);
  const [selectedDrawerSystem, setSelectedDrawerSystem] = useState<System>(
    systems[0],
  );
  const drawerDisclosure = useDisclosure();

  const systemsGroups = useMemo(() => {
    let groups: Record<string, System[]> = {};

    if (groupBy === GroupBy.Type) {
      groups = systems.reduce(
        (acc, system) => {
          const key = system.system_type;
          acc[key] = acc[key] || [];
          acc[key].push(system);
          return acc;
        },
        {} as Record<string, System[]>,
      );
    }

    if (groupBy === GroupBy.DataUse) {
      systems.forEach((system) => {
        if (system.privacy_declarations) {
          system.privacy_declarations.forEach((declaration) => {
            const dataUseKey = declaration.data_use;

            groups[dataUseKey] = groups[dataUseKey] || [];

            if (!groups[dataUseKey].includes(system)) {
              groups[dataUseKey].push(system);
            }
          });
        }
      });
    }

    return Object.entries(groups).map(([key, systems]) => ({
      label: key,
      systems: systems,
    }));
  }, [systems, groupBy]);

  return (
    <Flex fontFamily="Noto Sans" minH="100dvh" h="full" direction="column">
      <Header groupBy={groupBy} setGroupBy={setGroupBy} />
      <SystemsList
        onDrawerOpen={drawerDisclosure.onOpen}
        setDrawerSystem={setSelectedDrawerSystem}
        systemsGroups={systemsGroups}
        onSystemRemove={(system: System) => {
          setSystems(systems.filter((s) => s.fides_key !== system.fides_key));
        }}
      />
      <SystemDrawer
        disclosure={drawerDisclosure}
        system={selectedDrawerSystem}
      />
    </Flex>
  );
}

export default App;
