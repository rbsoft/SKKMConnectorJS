/**
 * Строка таблицы `ReportValues`.
 */
export class ReportValue {
    /** Ключ поля в JSON ответа. @type {string} */
    Key = "";

    /**
     * Значение поля строкой: логическое — `True` или `False`, число — как в ответе,
     * известное перечисление — именем элемента (`ShiftState` со значением 2 даёт `Opened`),
     * пустое (`null`) — пустая строка.
     * @type {string}
     */
    Value = "";

    /** Описание поля. @type {string} */
    Description = "";

    /**
     * @param {Partial<ReportValue>} [init]
     */
    constructor(init) {
        if (init) {
            Object.assign(this, init);
        }
    }
}
