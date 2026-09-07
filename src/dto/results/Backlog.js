/** Данные о непереданных документах. */
export class Backlog {
    /** Количество непереданных документов. */
    DocumentsCounter = 0;
    /** Номер первого непереданного документа. */
    DocumentFirstNumber = 0;
    /** Дата и время первого из непереданных документов. */
    DocumentFirstDateTime = new Date().toISOString();
}
