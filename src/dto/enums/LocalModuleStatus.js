/**
 * Статус локального модуля.
 * @readonly
 * @enum {number}
 */
export const LocalModuleStatus = Object.freeze({
    /** Неизвестно. */
    Unknown: 0,
    /** Готов. */
    Ready: 1,
    /** Инициализация. */
    Initialization: 2,
    /** Ошибка. */
    Failure: 3,
    /** Не настроен. */
    NotConfigured: 4,
});
