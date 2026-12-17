import { router } from 'expo-router';

import { MachineCard } from '../../components/fleet';
import { Screen, ScreenHeader, SectionTitle } from '../../components/ui';
import { machines } from '../../data/fleet';

export default function DispatchScreen() {
  return (
    <Screen>
      <ScreenHeader
        title="Dispatch"
        subtitle="Check where each machine is working."
        eyebrow="Fleet operations"
      />
      <SectionTitle title="On site" />
      {machines.filter((machine) => machine.status === 'On site').map((machine) => (
        <MachineCard
          key={machine.id}
          machine={machine}
          action="Bring back to base"
          onAction={() =>
            router.push({ pathname: '/return/[machineId]/confirm', params: { machineId: machine.id } })
          }
        />
      ))}
      <SectionTitle title="Available" />
      {machines.filter((machine) => machine.status === 'Available').map((machine) => (
        <MachineCard key={machine.id} machine={machine} />
      ))}
    </Screen>
  );
}
