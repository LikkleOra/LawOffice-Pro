export type Case = {
  id: string;
  title: string;
  clientName: string;
  caseType: 'Corporate' | 'Litigation' | 'Family Law';
  status: 'Open' | 'In Progress' | 'Closed' | 'On Hold';
  lastUpdate: string;
  deadline?: string;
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

export const cases: Case[] = [
  { id: 'CASE-001', title: 'Innovate Corp vs. Alpha Inc.', clientName: 'Innovate Corp', caseType: 'Litigation', status: 'In Progress', lastUpdate: '2023-10-25T10:00:00Z', deadline: '2023-11-30' },
  { id: 'CASE-002', title: 'Acquisition of Beta LLC', clientName: 'Innovate Corp', caseType: 'Corporate', status: 'Open', lastUpdate: '2023-10-22T14:30:00Z', deadline: '2024-01-15' },
  { id: 'CASE-003', title: 'Smith Family Trust', clientName: 'Jane Smith', caseType: 'Family Law', status: 'Closed', lastUpdate: '2023-09-15T11:00:00Z' },
  { id: 'CASE-004', title: 'Patent Filing for "Quantum Leap"', clientName: 'Quantum Innovations', caseType: 'Corporate', status: 'On Hold', lastUpdate: '2023-10-20T09:00:00Z' },
  { id: 'CASE-005', title: 'Employment Dispute Resolution', clientName: 'Michael Brown', caseType: 'Litigation', status: 'In Progress', lastUpdate: '2023-10-26T16:45:00Z', deadline: '2023-12-20' },
];

export const documents: Document[] = [
  { id: 'DOC-001', name: 'Initial Complaint.pdf', type: 'PDF', size: '2.5 MB', uploadDate: '2023-10-01', caseId: 'CASE-001', status: 'Approved' },
  { id: 'DOC-002', name: 'Discovery Request.docx', type: 'DOCX', size: '1.2 MB', uploadDate: '2023-10-05', caseId: 'CASE-001', status: 'Pending Review' },
  { id: 'DOC-003', name: 'Merger Agreement Draft.docx', type: 'DOCX', size: '3.1 MB', uploadDate: '2023-10-10', caseId: 'CASE-002', status: 'Approved' },
  { id: 'DOC-004', name: 'Evidence_Photo_A.jpg', type: 'JPG', size: '5.8 MB', uploadDate: '2023-10-12', caseId: 'CASE-001', status: 'Rejected' },
  { id: 'DOC-005', name: 'Trust Deed.pdf', type: 'PDF', size: '800 KB', uploadDate: '2023-08-20', caseId: 'CASE-003', status: 'Approved' },
];

export const appointments: Appointment[] = [
  { id: 'APT-001', title: 'Case Strategy Meeting', date: new Date(new Date().setDate(new Date().getDate() + 2)), clientName: 'Innovate Corp', status: 'Confirmed' },
  { id: 'APT-002', title: 'Deposition Prep', date: new Date(new Date().setDate(new Date().getDate() + 7)), clientName: 'Michael Brown', status: 'Confirmed' },
  { id: 'APT-003', title: 'Initial Consultation', date: new Date(new Date().setDate(new Date().getDate() + 3)), clientName: 'New Lead Inc.', status: 'Pending' },
  { id: 'APT-004', title: 'Document Signing', date: new Date(new Date().setDate(new Date().getDate() + 5)), clientName: 'Jane Smith', status: 'Canceled' },
];

export const feedback: Feedback[] = [
    {
      id: 'FB-001',
      clientName: 'Jane Smith',
      caseTitle: 'Smith Family Trust',
      rating: 5,
      comment: "The team was incredibly professional and handled my family's case with the utmost care and sensitivity. They were always available to answer my questions and made a difficult process feel manageable. I couldn't have asked for better representation. Truly outstanding service.",
      date: '2023-09-20',
    },
    {
      id: 'FB-002',
      clientName: 'Generic Biz',
      caseTitle: 'Contract Negotiation',
      rating: 4,
      comment: "Overall, a very positive experience. The legal advice was sound and helped us secure a favorable deal. Communication was mostly good, though sometimes responses could be a bit slow during peak times. The final outcome was excellent, and their expertise was clear. I would recommend their services.",
      date: '2023-07-11',
    },
];

export const recentActivities = [
    { user: 'You', action: 'uploaded', document: 'Discovery Request.docx', time: '2h ago' },
    { user: 'Michael Brown', action: 'sent a message regarding', document: 'CASE-005', time: '5h ago' },
    { user: 'You', action: 'updated status for', document: 'CASE-001 to In Progress', time: '1d ago' },
    { user: 'Jane Smith', action: 'submitted feedback for', document: 'CASE-003', time: '2d ago' },
];
