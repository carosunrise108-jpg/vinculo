// Máquina de estados de la membresía (18-VENTA-HOTMART.md). Un evento viejo reentregado
// nunca debe poder resucitar un refund/chargeback — eso se aplica en la RPC apply_hotmart_event.

export type Status = 'none' | 'trialing' | 'active' | 'past_due' | 'cancelled' | 'expired' | 'refunded' | 'chargeback';

export interface PerfilAcceso {
  status: Status;
  access_until: string | null;
  grace_ends_at: string | null;
}

export const DIAS_DE_GRACIA = 5;

/** ¿Esta cuenta puede entrar a la app? El status solo NO decide: cancelled y past_due consultan
 * su fecha (acceso hasta el fin de lo ya pagado / periodo de gracia por pago fallido). 'none'
 * (cuenta creada sin compra), expired, refunded y chargeback NO entran (18-VENTA-HOTMART.md). */
export function tieneAcceso(p: PerfilAcceso | null, ahora: Date = new Date()): boolean {
  if (!p) return false;
  if (p.status === 'trialing' || p.status === 'active') {
    // Si pasó la fecha del siguiente cobro y no llegó un pago nuevo (p. ej. efectivo sin
    // renovar), se corta aunque Hotmart no haya avisado. Sin fecha, manda el status.
    if (!p.access_until) return true;
    return ahora.getTime() < new Date(p.access_until).getTime() + DIAS_DE_GRACIA * 86_400_000;
  }
  if (p.status === 'cancelled') return !!p.access_until && ahora < new Date(p.access_until);
  if (p.status === 'past_due') return !!p.grace_ends_at && ahora < new Date(p.grace_ends_at);
  return false;
}

// La prueba gratis NO tiene evento propio: llega como PURCHASE_APPROVED con valor 0
// (verificado con una compra real el 2026-12-07).
export const EVENT_TO_STATUS: Record<string, Status> = {
  PURCHASE_APPROVED: 'active',
  PURCHASE_COMPLETE: 'active',
  PURCHASE_DELAYED: 'past_due',
  SUBSCRIPTION_CANCELLATION: 'cancelled',
  PURCHASE_EXPIRED: 'expired',
  PURCHASE_REFUNDED: 'refunded',
  PURCHASE_CHARGEBACK: 'chargeback',
};

export const PLAN_CHANGE_EVENT = 'SWITCH_PLAN';

export function statusForEvent(event: string, valorPagado?: number): Status | null {
  const status = EVENT_TO_STATUS[event] ?? null;
  return status === 'active' && valorPagado === 0 ? 'trialing' : status;
}
