export type AdminNoteCategory = 'instruction' | 'warning' | 'security' | 'customs' | 'customer';

export interface AdminPrivateNote {
  id: string;
  tracking_number: string;
  category: AdminNoteCategory;
  text: string;
  author: string;
  created_at: string;
  is_pinned?: boolean;
}

const STORAGE_KEY = 'fedeexx_admin_private_notes_v1';

const INITIAL_NOTES: AdminPrivateNote[] = [
  {
    id: 'note-1',
    tracking_number: 'NXG982347102',
    category: 'instruction',
    text: 'Priority Air transit: Requires dual signature confirmation upon delivery. Contact consignee 30 mins prior.',
    author: 'fedeex14@outlook.com',
    created_at: '2026-09-01 07:30',
    is_pinned: true
  },
  {
    id: 'note-2',
    tracking_number: 'NXG773918234',
    category: 'warning',
    text: 'Temperature sensitive payload: Maintain cargo bay between 2°C and 8°C. Check telemetry sensors at Tokyo Hub.',
    author: 'fedeex14@outlook.com',
    created_at: '2026-09-01 06:15',
    is_pinned: true
  }
];

export function getAllAdminNotes(): AdminPrivateNote[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch (e) {
    console.error('Error loading admin notes:', e);
  }
  return INITIAL_NOTES;
}

export function saveAllAdminNotes(notes: AdminPrivateNote[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
  } catch (e) {
    console.error('Error saving admin notes:', e);
  }
}

export function getAdminNotesForShipment(trackingNumber: string): AdminPrivateNote[] {
  const all = getAllAdminNotes();
  const normalized = trackingNumber.trim().toUpperCase();
  return all.filter(n => n.tracking_number.trim().toUpperCase() === normalized);
}

export function addAdminNote(
  trackingNumber: string,
  text: string,
  category: AdminNoteCategory = 'instruction',
  author: string = 'fedeex14@outlook.com',
  isPinned: boolean = false
): AdminPrivateNote {
  const all = getAllAdminNotes();
  const now = new Date().toISOString().replace('T', ' ').substring(0, 16);
  const newNote: AdminPrivateNote = {
    id: `note-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
    tracking_number: trackingNumber.trim().toUpperCase(),
    category,
    text,
    author,
    created_at: now,
    is_pinned: isPinned
  };

  const updated = [newNote, ...all];
  saveAllAdminNotes(updated);
  return newNote;
}

export function deleteAdminNote(noteId: string): void {
  const all = getAllAdminNotes();
  const filtered = all.filter(n => n.id !== noteId);
  saveAllAdminNotes(filtered);
}

export function togglePinAdminNote(noteId: string): void {
  const all = getAllAdminNotes();
  const updated = all.map(n => n.id === noteId ? { ...n, is_pinned: !n.is_pinned } : n);
  saveAllAdminNotes(updated);
}
