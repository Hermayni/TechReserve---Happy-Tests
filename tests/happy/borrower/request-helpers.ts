import path from 'path';

export type EquipmentName = 'Arm Chairs' | 'Flag Pole' | 'Foldable Table' | 'Microphone' | 'Panel Boards';

export interface RequestData {
  participants: number;
  startDate: string;
  startHourLabel: string;
  startMeridiem: 'AM' | 'PM';
  endHourLabel: string;
  endMeridiem: 'AM' | 'PM';
  activityName: string;
  purpose: string;
  reservationType: string;
  venueIndex: number;
  equipmentQuantities: Record<EquipmentName, number>;
  proposalFilePath: string;
}

const activityNames = [
  'Tech Innovation Workshop',
  'Campus Leadership Seminar',
  'Design Thinking Bootcamp',
  'Research Presentation Day',
  'Community Outreach Forum',
  'Digital Media Training',
];

const purposeOptions = [
  'Academic Class',
  'Thesis Defense',
  'Seminar',
  'Student Organization Event - Academic',
  'Student Organization Event - Non-Academic',
  'Department Activity',
  'Faculty Meeting',
  'Examination / Assessment',
  'Project/Capstone Presentation',
  'Orientation Program',
  'Performance/Production',
  'General Assembly',
  'Others: Specify',
];

const reservationTypes = ['Both', 'Venue', 'Equipment'];

const equipmentOptions = [
  'Arm Chairs',
  'Flag Pole',
  'Foldable Table',
  'Microphone',
  'Panel Boards',
];

const proposalFiles = [
  '[DONE]-DaTams-Appendix D Community Research.pdf',
  'Activity-Proposal-A.pdf',
  'Activity-Proposal-B.pdf',
];

const supportingDocumentsDir = path.resolve(
  __dirname,
  '..',
  '..',
  'fixtures',
  'supporting-documents',
);

function randomFrom<T>(items: T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffle<T>(items: T[]): T[] {
  return [...items].sort(() => Math.random() - 0.5);
}

function randomFutureDate(daysFromNowMin: number, daysFromNowMax: number): string {
  const date = new Date();
  date.setDate(date.getDate() + randomInt(daysFromNowMin, daysFromNowMax));
  return date.toISOString().slice(0, 10);
}

function formatHourLabel(hour24: number): string {
  if (hour24 === 0) return '12';
  if (hour24 <= 12) return hour24.toString().padStart(2, '0');
  return String(hour24 - 12).padStart(2, '0');
}

export function generateRequestData(): RequestData {
  const participants = randomInt(20, 120);
  const startDate = randomFutureDate(7, 28);
  const startHour24 = randomInt(8, 14);
  const endHour24 = randomInt(startHour24 + 1, Math.min(startHour24 + 4, 18));
  const startHourLabel = formatHourLabel(startHour24);
  const endHourLabel = formatHourLabel(endHour24);
  const startMeridiem = startHour24 >= 12 ? 'PM' : 'AM';
  const endMeridiem = endHour24 >= 12 ? 'PM' : 'AM';
  const activityName = randomFrom(activityNames);
  const purpose = randomFrom(purposeOptions);
  const reservationType = randomFrom(reservationTypes);
  const venueIndex = randomInt(0, 3);

  const chosenEquipment = shuffle(equipmentOptions).slice(0, randomInt(2, equipmentOptions.length));
  const equipmentQuantities: Record<string, number> = {};

  for (const equipment of equipmentOptions) {
    if (chosenEquipment.includes(equipment)) {
      equipmentQuantities[equipment] = randomInt(1, equipment === 'Arm Chairs' ? 80 : equipment === 'Flag Pole' ? 4 : equipment === 'Foldable Table' ? 5 : equipment === 'Microphone' ? 6 : 4);
    } else {
      equipmentQuantities[equipment] = 0;
    }
  }

  const proposalFile = randomFrom(proposalFiles);

  return {
    participants,
    startDate,
    startHourLabel,
    startMeridiem,
    endHourLabel,
    endMeridiem,
    activityName,
    purpose,
    reservationType,
    venueIndex,
    equipmentQuantities,
    proposalFilePath: path.join(supportingDocumentsDir, proposalFile),
  };
}


