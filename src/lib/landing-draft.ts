// The landing page's kuitansi leaf saves its values here; a new invoice picks them up once.
export const LANDING_DRAFT_KEY = 'invoicepdf:landing-draft';
export type LandingDraft = { client: string; amount: number; purpose: string };
