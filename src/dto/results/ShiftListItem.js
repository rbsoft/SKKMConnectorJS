/** Элемент списка отчётов. */
export class ShiftListItem {
    /** Результат обработки. */
    ResultCode = 0;
    /** Описание результата. */
    ResultDescription;
    /** Дата создания документа. */
    Date = new Date().toISOString();
    /** Идентификатор документа. */
    DocId;
    /** Номер сессии (смены). */
    ShiftNumber = 0;
    /** Имя устройства. */
    DeviceName;
    /** Идентификатор терминала, с которого пришёл документ. */
    TerminalId;
}
