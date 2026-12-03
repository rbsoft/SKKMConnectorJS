/**
 * Статус лицензии Сервера ККМ.
 * @readonly
 * @enum {number}
 */
export const LicenseStatus = Object.freeze({
    /** Проверка ещё не проводилась. */
    None: 0,
    /** Лицензия присутствует. */
    Ok: 1,
    /** Лицензия отсутствует. */
    Fail: 2,
    /** Лицензия заблокирована. */
    Blocked: 3,
});
