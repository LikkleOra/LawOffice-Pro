export type Case = {
  id: string;
  title: string;
  clientName: string;
  caseType: 'Corporate' | 'Litigation' | 'Family Law';
  status: 'Open' | 'In Progress' | 'Closed' | 'On Hold';
  lastUpdate: string;
  deadline?: string;
  lawyer: string;
};

export type Document = {
  id: string;
  name: string;
  type: 'PDF' | 'DOCX' | 'PNG' | 'JPG';
  size: string;
  uploadDate: string;
  caseId: string;
  status: 'Approved' | 'Pending Review' | 'Rejected';
};

export type Appointment = {
  id: string;
  title: string;
  date: Date;
  clientName: string;
  status: 'Confirmed' | 'Pending' | 'Canceled';
};

export type Feedback = {
  id: string;
  clientName: string;
  caseTitle: string;
  rating: number;
  comment: string;
  date: string;
};

const LAWYERS = [
  'David Cohen',
  'Sarah Chen',
  'Michael Rodriguez',
  'Emily White',
  'Chris Lee',
  'Jessica Taylor',
  'Daniel Brown',
  'Amanda Wilson',
  'James Miller'
];

const CLIENTS = Array.from({ length: 90 }, (_, i) => `Client #${i + 1}`);

const CASE_TYPES: Case['caseType'][] = ['Corporate', 'Litigation', 'Family Law'];
const CASE_STATUSES: Case['status'][] = ['Open', 'In Progress', 'Closed', 'On Hold'];
const DOC_STATUSES: Document['status'][] = ['Approved', 'Pending Review', 'Rejected'];
const DOC_TYPES: Document['type'][] = ['PDF', 'DOCX', 'PNG', 'JPG'];
const APPOINTMENT_STATUSES: Appointment['status'][] = ['Confirmed', 'Pending', 'Canceled'];

function getRandomElement<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function getRandomDate(start: Date, end: Date): Date {
    return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
}

export const cases: Case[] = Array.from({ length: 150 }, (_, i) => {
  const clientName = getRandomElement(CLIENTS);
  const lawyer = getRandomElement(LAWYERS);
  const status = getRandomElement(CASE_STATUSES);
  const lastUpdate = getRandomDate(new Date(2023, 0, 1), new Date()).toISOString();
  const deadline = status === 'Open' || status === 'In Progress' ? getRandomDate(new Date(), new Date(2025, 0, 1)).toISOString() : undefined;
  
  return {
    id: `CASE-${String(i + 1).padStart(3, '0')}`,
    title: `Case #${i + 1} for ${clientName}`,
    clientName,
    caseType: getRandomElement(CASE_TYPES),
    status,
    lastUpdate,
    deadline,
    lawyer,
  };
});

export const documents: Document[] = cases.flatMap((c) => 
  Array.from({ length: Math.floor(Math.random() * 4) + 1 }, (_, i) => ({
    id: `DOC-${c.id}-${i}`,
    name: `Document ${i + 1} for ${c.id}.${getRandomElement(DOC_TYPES).toLowerCase()}`,
    type: getRandomElement(DOC_TYPES),
    size: `${(Math.random() * 5 + 0.5).toFixed(1)} MB`,
    uploadDate: getRandomDate(new Date(c.lastUpdate), new Date()).toISOString(),
    caseId: c.id,
    status: getRandomElement(DOC_STATUSES),
  }))
);

export const appointments: Appointment[] = Array.from({ length: 50 }, (_, i) => ({
  id: `APT-${String(i + 1).padStart(3, '0')}`,
  title: `Meeting for Case #${Math.floor(Math.random() * cases.length)}`,
  date: getRandomDate(new Date(), new Date(new Date().getTime() + 30 * 24 * 60 * 60 * 1000)),
  clientName: getRandomElement(CLIENTS),
  status: getRandomElement(APPOINTMENT_STATUSES),
}));


export const feedback: Feedback[] = cases
  .filter(c => c.status === 'Closed' && Math.random() > 0.7)
  .map((c, i) => ({
    id: `FB-${String(i + 1).padStart(3, '0')}`,
    clientName: c.clientName,
    caseTitle: c.title,
    rating: Math.floor(Math.random() * 3) + 3, // Ratings between 3 and 5
    comment: `This is a sample feedback comment for ${c.title}. The service was ${getRandomElement(['excellent', 'very professional', 'good', 'satisfactory'])}.`,
    date: getRandomDate(new Date(c.lastUpdate), new Date()).toISOString(),
  }));

export const recentActivities = [
    { user: 'You', action: 'uploaded', document: 'Discovery Request.docx', time: '2h ago' },
    { user: 'Michael Rodriguez', action: 'sent a message regarding', document: 'CASE-089', time: '5h ago' },
    { user: 'You', action: 'updated status for', document: 'CASE-001 to In Progress', time: '1d ago' },
    { user: 'Client #42', action: 'submitted feedback for', document: 'CASE-055', time: '2d ago' },
    { user: 'Sarah Chen', action: 'approved document', document: 'Evidence_Photo_B.jpg', time: '3d ago' },
    { user: 'Client #12', action: 'requested an appointment', document: '', time: '4d ago' },
];