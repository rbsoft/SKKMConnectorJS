/** Вложенный блок OutputParameters в ответе сервера. */
export class FiscalOutputParameters {
    /** Номер чека за смену. */
    NumberOfChecks = 0;
    /** Дата и время ККТ. */
    DateTime;
    /** Номер смены. */
    ShiftNumber = 0;
    /** Номер фискального документа / чека. */
    CheckNumber = 0;
    /** Остаток наличных в ящике. */
    CashBalance = 0;
    /** Срок действия ФН. */
    FnValidityDate;
    /** Очередь непереданных документов. */
    Backlog;
    /** Предупреждения ФН. */
    FnWarnings;
    /** Остаток ресурса ФН в днях. */
    ResourcesFn = 0;
}
