/**
 * Тип коррекции:
 * - OnOwn — Самостоятельно
 * - AsPrescribed — По предписанию налогового органа
 * @readonly
 * @enum {number}
 */
export const CorrectionTypes = Object.freeze({
    /** Самостоятельно. */
    OnOwn: 0,
    /** По предписанию налогового органа. Рекомендуется заполнять номер предписания. */
    AsPrescribed: 1,
});
