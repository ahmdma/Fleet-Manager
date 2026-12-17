import {
  createContext,
  type PropsWithChildren,
  useCallback,
  useContext,
  useMemo,
  useState,
} from 'react';

import { initialWorkRecords, summarizeShift, type WorkRecord } from '../data/fleet';

type FleetContextValue = {
  records: WorkRecord[];
  addWorkRecord: (
    location: string,
    startTime: string,
    endTime: string,
    shiftDate: string,
  ) => string;
};

const FleetContext = createContext<FleetContextValue | undefined>(undefined);

export function FleetProvider({ children }: PropsWithChildren) {
  const [records, setRecords] = useState(initialWorkRecords);

  const addWorkRecord = useCallback(
    (location: string, startTime: string, endTime: string, shiftDate: string) => {
      const shift = summarizeShift(startTime, endTime);
      if (!shift) {
        throw new Error('Cannot add a work record with an invalid shift time range');
      }

      const id = `WR-${Date.now()}`;
      const record: WorkRecord = {
        id,
        machineId: 'CT-482',
        machineName: 'Loader',
        operator: 'Omar D.',
        operatorId: '00353819',
        date: shiftDate,
        startTime,
        endTime,
        duration: shift.duration,
        location,
        status: 'Completed',
        total: shift.total,
      };

      setRecords((current) => [record, ...current]);
      return id;
    },
    [],
  );

  const value = useMemo(() => ({ records, addWorkRecord }), [records, addWorkRecord]);

  return <FleetContext.Provider value={value}>{children}</FleetContext.Provider>;
}

export function useFleet() {
  const context = useContext(FleetContext);
  if (!context) {
    throw new Error('useFleet must be used within FleetProvider');
  }
  return context;
}
