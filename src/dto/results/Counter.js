/**
 * Строка таблицы счётчиков (`SkkmConnector.Counter`): итоги по одному типу операции.
 */
export class Counter {
    /** Тип операции: «Приход», «Возврат прихода», «Расход», «Возврат расхода». @type {string} */
    Operation = "";

    /** Количество операций. @type {number} */
    Count = 0;

    /** Сумма операций. @type {number} */
    Sum = 0;

    /** Количество коррекций этого типа операции. @type {number} */
    SalesCorrectionCount = 0;

    /** Сумма коррекций этого типа операции. @type {number} */
    SalesCorrectionSum = 0;

    /** Сумма оплат наличными. @type {number} */
    Cash = 0;

    /** Сумма оплат безналичными. @type {number} */
    Electronically = 0;

    /** Сумма оплат авансом. @type {number} */
    Prepaid = 0;

    /** Сумма оплат в кредит. @type {number} */
    Credit = 0;

    /** Сумма оплат встречным предоставлением. @type {number} */
    Barter = 0;

    /** Сумма предоставленных скидок. @type {number} */
    DiscountSum = 0;

    /** Количество предоставленных скидок. @type {number} */
    DiscountCount = 0;

    /** Сумма надбавок. @type {number} */
    AddingSum = 0;

    /** Количество надбавок. @type {number} */
    AddingCount = 0;

    /**
     * @param {Partial<Counter>} [init]
     */
    constructor(init) {
        if (init) {
            Object.assign(this, init);
        }
    }
}
