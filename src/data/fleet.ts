export type MachineStatus = 'On site' | 'Available';

export type Machine = {
  id: string;
  name: string;
  operator: string;
  operatorId: string;
  status: MachineStatus;
};

export type WorkRecord = {
  id: string;
  machineId: string;
  machineName: string;
  operator: string;
  operatorId: string;
  date: string;
  startTime: string;
  endTime: string;
  duration: string;
  location: string;
  status: 'Completed' | 'In progress';
  total: string;
};

export const machines: Machine[] = [
  {
    id: 'CT-482',
    name: 'Loader',
    operator: 'Omar D.',
    operatorId: '00353819',
    status: 'On site',
  },
  {
    id: 'MD-97',
    name: 'Dumper',
    operator: 'A. Hassan',
    operatorId: '053204',
    status: 'On site',
  },
  {
    id: 'KR-3',
    name: 'Truck',
    operator: 'Unassigned',
    operatorId: '—',
    status: 'Available',
  },
];

export const initialWorkRecords: WorkRecord[] = [
  {
    id: 'CT-482-01',
    machineId: 'CT-482',
    machineName: 'Loader',
    operator: 'Omar D.',
    operatorId: '00353819',
    date: '23 October 2026',
    startTime: '06:30 AM',
    endTime: '04:00 PM',
    duration: '9 h 30 min',
    location: 'Site A',
    status: 'Completed',
    total: '320,150 IQD',
  },
];

export const hourlyRate = 33700;

export function summarizeShift(startTime: string, endTime: string) {
  const toMinutes = (value: string) => {
    const match = /^(\d{1,2}):([0-5]\d)\s*(AM|PM)$/i.exec(value.trim());
    if (!match) {
      return null;
    }

    const hours = Number(match[1]);
    const minutes = Number(match[2]);
    if (hours < 1 || hours > 12) {
      return null;
    }

    const normalizedHours = (hours % 12) + (match[3].toUpperCase() === 'PM' ? 12 : 0);
    return normalizedHours * 60 + minutes;
  };

  const start = toMinutes(startTime);
  const end = toMinutes(endTime);
  if (start === null || end === null || end <= start) {
    return null;
  }

  const durationMinutes = end - start;
  const hours = Math.floor(durationMinutes / 60);
  const minutes = durationMinutes % 60;
  const total = Math.round((durationMinutes / 60) * hourlyRate);

  return {
    duration: `${hours} h ${String(minutes).padStart(2, '0')} min`,
    total: `${new Intl.NumberFormat('en-US').format(total)} IQD`,
  };
}
