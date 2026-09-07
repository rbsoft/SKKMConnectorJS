/** Лицензия ККТ. */
export class KktLicense {
    /** Номер лицензии. */
    Number = 0;
    /** Наименование лицензии. */
    Name;
    /** Действует с. */
    ValidFrom = new Date().toISOString();
    /** Действует до. */
    ValidUntil = new Date().toISOString();
    /** Версия узла. */
    UnitVersion;
    /** Описание лицензии. */
    Description;
    /** Признак активной лицензии. */
    IsActive = false;
}
