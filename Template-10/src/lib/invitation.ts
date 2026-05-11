export interface InvitationData {
  uniqueCode: string;
  personalizedInvitationUrl: string;
  isUsed: boolean;
  qrCodeUrl: string | null;
  invitee: {
    firstName: string;
    lastName: string;
    phoneNumber: string | null;
    label: string | null;
  };
  wedding: {
    id: string;
    groomName: string;
    brideName: string;
    weddingDate: string | null;
    invitationCardUrl: string | null;
  };
}

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL?.replace(/\/+$/, "") || "http://localhost:8000";

export function getInvitationCodeFromUrl(): string | null {
  return new URLSearchParams(window.location.search).get("code");
}

function getCurrentInvitationUrl() {
  if (typeof window === "undefined") {
    return "http://127.0.0.1:5184/Template-10/index.html";
  }

  return `${window.location.origin}${window.location.pathname}`;
}

export function buildDemoInvitation(): InvitationData {
  const invitationCardUrl = getCurrentInvitationUrl();
  const personalizedInvitationUrl = `${invitationCardUrl}?code=INV-DEMO0001`;
  const weddingDate = new Date();
  weddingDate.setDate(weddingDate.getDate() + 30);

  return {
    uniqueCode: "INV-DEMO0001",
    personalizedInvitationUrl,
    isUsed: false,
    qrCodeUrl:
      "https://api.qrserver.com/v1/create-qr-code/?size=256x256&data=" +
      encodeURIComponent(personalizedInvitationUrl),
    invitee: {
      firstName: "Demo",
      lastName: "Guest",
      phoneNumber: null,
      label: null,
    },
    wedding: {
      id: "demo-wedding",
      groomName: "Demo Groom",
      brideName: "Demo Bride",
      weddingDate: weddingDate.toISOString(),
      invitationCardUrl,
    },
  };
}

export async function fetchPublicInvitation(code: string): Promise<InvitationData> {
  const response = await fetch(
    `${API_BASE_URL}/api/public/invitations/${encodeURIComponent(code)}`,
    { headers: { Accept: "application/json" } }
  );

  if (!response.ok) {
    throw new Error("Unable to load invitation details.");
  }

  return (await response.json()) as InvitationData;
}

export async function checkInInvitation(code: string): Promise<{ message: string; isUsed: boolean }> {
  const response = await fetch(
    `${API_BASE_URL}/api/public/invitations/${encodeURIComponent(code)}/check-in`,
    { method: "POST", headers: { Accept: "application/json" } }
  );

  if (!response.ok) {
    throw new Error("Unable to check in.");
  }

  return (await response.json()) as { message: string; isUsed: boolean };
}
