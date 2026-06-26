import path from 'path';

export interface SignUpData {
  firstName: string;
  lastName: string;
  idNumber: string;
  department: string;
  email: string;
  password: string;
}

const firstNames = ['Ari', 'Lina', 'Mara', 'Nico', 'Sofia', 'Evan', 'Jasper', 'Ria', 'Noel', 'Kira'];
const lastNames = ['Santos', 'Reyes', 'Garcia', 'Lopez', 'Cruz', 'Valdez', 'Morales', 'Ramos', 'Navarro', 'Delos Reyes'];
const departments = [
  'Information Technology',
  'Computer Science',
  'Multimedia and Arts',
  'Civil Engineering',
  'Mechanical Engineering',
  'Computer Engineering',
  'Electronics Engineering',
  'Electrical Engineering',
];
const EMAIL_LOCAL_BASE = 'prdelossantos';
const EMAIL_DOMAIN = 'fit.edu.ph';
const PASSWORD = 'Paricce123';

function randomFrom<T>(items: T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

function randomFiveDigits(): string {
  return Math.floor(Math.random() * 100000)
    .toString()
    .padStart(5, '0');
}

function randomPlusSuffix(): number {
  return Math.floor(1 + Math.random() * 9999);
}

export function generateSignUpData(): SignUpData {
  const firstName = randomFrom(firstNames);
  const lastName = randomFrom(lastNames);
  const year = 2000 + Math.floor(Math.random() * 24);
  const idNumber = `${year}${randomFiveDigits()}`;
  const department = randomFrom(departments);
  const email = `${EMAIL_LOCAL_BASE}+${randomPlusSuffix()}@${EMAIL_DOMAIN}`;

  return {
    firstName,
    lastName,
    idNumber,
    department,
    email,
    password: PASSWORD,
  };
}

export const SUPPORTING_FILE_PATH = path.join(
  __dirname,
  '..',
  '..',
  'fixtures',
  'supporting-documents',
  '[DONE]-DaTams-Appendix D Community Research.pdf',
);
