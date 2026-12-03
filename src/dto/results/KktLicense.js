/**
 * Лицензия ККТ.
 */
export class KktLicense {
    /** Номер лицензии. @type {number} */
    Number = 0;

    /** Наименование лицензии. @type {string | null} */
    Name = null;

    /** Действует с. @type {Date | null} */
    ValidFrom = null;

    /** Действует до. @type {Date | null} */
    ValidUntil = null;

    /** Версия узла. @type {string | null} */
    UnitVersion = null;

    /** Описание лицензии. @type {string | null} */
    Description = null;

    /** Признак активной лицензии. @type {boolean} */
    IsActive = false;

    /**
     * @param {Partial<KktLicense>} [init]
     */
    constructor(init) {
        if (init) {
            Object.assign(this, init);
        }
    }
}
