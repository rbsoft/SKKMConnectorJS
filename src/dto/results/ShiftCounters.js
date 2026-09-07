/** Счетчики фискальных операций за кассовую смену. */
export class ShiftCounters {
    /** Общая сумма коррекций за смену. */
    SumCorrection = 0;
    /** Количество коррекций за смену. */
    NumberCorrections = 0;
    /** Приход. */
    Sales;
    /** Возврат прихода. */
    SalesReturn;
    /** Коррекция прихода. */
    SalesCorrection;
    /** Коррекция возврата прихода. */
    SalesReturnCorrection;
    /** Расход. */
    Purchases;
    /** Возврат расхода. */
    PurchasesReturn;
    /** Коррекция расхода. */
    PurchasesCorrection;
    /** Коррекция возврата расхода. */
    PurchasesReturnCorrection;
}
