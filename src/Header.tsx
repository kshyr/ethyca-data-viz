import { Button, ButtonGroup, HStack, Spacer, Text } from "@chakra-ui/react";
import { GroupBy } from "./types";

type HeaderProps = {
  groupBy: GroupBy;
  setGroupBy: React.Dispatch<React.SetStateAction<GroupBy>>;
};

export default function Header({ groupBy, setGroupBy }: HeaderProps) {
  return (
    <HStack bg="gray.200" w="full" p={4} borderBottom="1px solid">
      <Spacer />
      <HStack>
        <Text>Layout: </Text>
        <ButtonGroup isAttached>
          <Button
            isActive={groupBy === GroupBy.Type}
            onClick={() => setGroupBy(GroupBy.Type)}
          >
            By Type
          </Button>
          <Button
            isActive={groupBy === GroupBy.DataUse}
            onClick={() => setGroupBy(GroupBy.DataUse)}
          >
            By Data Use
          </Button>
        </ButtonGroup>
      </HStack>
    </HStack>
  );
}
