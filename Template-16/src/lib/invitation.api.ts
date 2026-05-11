/**
 * Invitation API Service
 * Handles all communication with the backend for invitation data
 */

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api';

export interface Invitee {
  firstName: string;
  lastName: string;
  phoneNumber: string;
  label: string;
}

export interface WeddingData {
  id: string;
  groomName: string;
  brideName: string;
  weddingDate: string; // ISO format
  invitationCardUrl: string;
}

export interface InvitationData {
  uniqueCode: string;
  personalizedInvitationUrl: string;
  isUsed: boolean;
  qrCodeUrl: string;
  invitee: Invitee;
  wedding: WeddingData;
}

export interface CheckInResponse {
  message: string;
  isUsed: boolean;
}

/**
 * Fetch invitation data by unique code
 */
export async function fetchInvitation(code: string): Promise<InvitationData> {
  if (!code || !code.match(/^INV-[A-Z0-9]{8}$/)) {
    throw new Error('Invalid invitation code format');
  }

  try {
    const response = await fetch(`${API_BASE_URL}/public/invitations/${code}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      if (response.status === 404) {
        throw new Error('Invitation not found');
      }
      throw new Error(`API error: ${response.status}`);
    }

    const data = await response.json();
    return data as InvitationData;
  } catch (error) {
    console.error('Failed to fetch invitation:', error);
    throw error;
  }
}

/**
 * Check in a guest (mark invitation as used)
 */
export async function checkInGuest(code: string): Promise<CheckInResponse> {
  if (!code || !code.match(/^INV-[A-Z0-9]{8}$/)) {
    throw new Error('Invalid invitation code format');
  }

  try {
    const response = await fetch(`${API_BASE_URL}/public/invitations/${code}/check-in`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      if (response.status === 404) {
        throw new Error('Invitation not found');
      }
      throw new Error(`API error: ${response.status}`);
    }

    const data = await response.json();
    return data as CheckInResponse;
  } catch (error) {
    console.error('Failed to check in guest:', error);
    throw error;
  }
}

/**
 * Get invitation code from URL query parameters
 */
export function getInvitationCodeFromUrl(): string | null {
  const params = new URLSearchParams(window.location.search);
  return params.get('code');
}

/**
 * Format guest name
 */
export function formatGuestName(invitee: Invitee): string {
  const name = `${invitee.firstName} ${invitee.lastName}`.trim();
  return name || invitee.label || 'Guest';
}

/**
 * Parse ISO date string to Date object
 */
export function parseWeddingDate(isoString: string): Date {
  return new Date(isoString);
}

/**
 * Calculate days until wedding
 */
export function daysUntilWedding(weddingDate: Date): number {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  const wedding = new Date(weddingDate);
  wedding.setHours(0, 0, 0, 0);
  
  const diff = wedding.getTime() - today.getTime();
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}
