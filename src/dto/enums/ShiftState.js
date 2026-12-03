/**
 * Состояние кассовой смены.
 * @readonly
 * @enum {number}
 */
export const ShiftState = Object.freeze({
    /** Смена закрыта. */
    Closed: 1,
    /** Смена открыта. */
    Opened: 2,
    /** Смена истекла (открыта более 24 часов). */
    Expired: 3,
});
