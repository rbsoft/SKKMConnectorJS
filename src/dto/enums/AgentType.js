/**
 * Признак агента (тег 1222 ФФД):
 * - BankPaymentAgent — Банковский платёжный агент
 * - BankPaymentSubagent — Банковский платёжный субагент
 * - PaymentAgent — Платёжный агент
 * - PaymentSubagent — Платёжный субагент
 * - Attorney — Поверенный
 * - Commissioner — Комиссионер
 * - Agent — Агент (иной тип)
 * @readonly
 * @enum {number}
 */
export const AgentType = Object.freeze({
    /** Банковский платёжный агент. */
    BankPaymentAgent: 0,
    /** Банковский платёжный субагент. */
    BankPaymentSubagent: 1,
    /** Платёжный агент. */
    PaymentAgent: 2,
    /** Платёжный субагент. */
    PaymentSubagent: 3,
    /** Поверенный. */
    Attorney: 4,
    /** Комиссионер. */
    Commissioner: 5,
    /** Агент (иной тип). */
    Agent: 6,
});
