/**
 * Результат проверки одного кода маркировки (`CodeMarkInfo` и элемент `codes`).
 */
export class CodeMarkInfo {
    /** Полный КИ/КиЗ. @type {string} */
    Cis = "";

    /** PNG DataMatrix в Base64. @type {string} */
    DataMatrix = "";

    /** Структура КИ/КиЗ валидна. @type {boolean} */
    Valid = false;

    /** КИ/КиЗ без криптоподписи. @type {string} */
    PrintView = "";

    /** Товарные группы. @type {number[]} */
    GroupIds = [];

    /** Криптопроверка пройдена. @type {boolean} */
    Verified = false;

    /** Статус «В обороте». @type {boolean} */
    Realizable = false;

    /** КМ нанесён на упаковку. @type {boolean} */
    Utilised = false;

    /** КМ найден. @type {boolean} */
    Found = false;

    /** Срок годности. @type {string} */
    ExpireDate = "";

    /** Вариативные сроки годности. @type {string} */
    VariableExpirations = "";

    /** Дата производства. @type {string} */
    ProductionDate = "";

    /** Вес, г. @type {number | null} */
    ProductWeight = null;

    /** Ветеринарный документ. @type {string} */
    PrVetDocument = "";

    /** КМ принадлежит ИНН из запроса. @type {boolean | null} */
    IsOwner = null;

    /** Код ошибки проверки КМ. 0 — ошибки нет. @type {number | null} */
    ErrorCode = null;

    /** Сервисный код элемента. @type {string} */
    ServiceCode = "";

    /** Текст ошибки. @type {string} */
    Message = "";

    /** Прослеживаемость в товарной группе включена. @type {boolean} */
    IsTracking = false;

    /** Товар продан. @type {boolean} */
    Sold = false;

    /** GTIN. @type {string} */
    Gtin = "";

    /** Тип упаковки. @type {string} */
    PackageType = "";

    /** КИ агрегата. @type {string} */
    Parent = "";

    /** ИНН производителя. @type {string} */
    ProducerInn = "";

    /** Максимальная розничная цена, коп. @type {number | null} */
    Mrp = null;

    /** Серая зона. @type {boolean} */
    GrayZone = false;

    /** Единая минимальная цена, коп. @type {number | null} */
    Smp = null;

    /** КМ заблокирован. @type {boolean} */
    IsBlocked = false;

    /** Некорректный GTIN. @type {boolean} */
    IsGreyGtin = false;

    /** Органы, установившие блокировку. @type {string[]} */
    Ogvs = [];

    /** Количество единиц, объём или вес во вложении. @type {number | null} */
    InnerUnitCount = null;

    /** Продано или возвращено. @type {number | null} */
    SoldUnitCount = null;

    /** Номер серии. @type {string} */
    ProductionSerialNumber = "";

    /** Номер партии. @type {string} */
    ProductionBatchNumber = "";

    /** Заводской номер. @type {string} */
    FactorySerialNumber = "";

    /** Ёмкость групповой упаковки. @type {number | null} */
    PackageQuantity = null;

    /** Выбытие, допускающее продажу. @type {number | null} */
    EliminationState = null;

    /**
     * @param {Partial<CodeMarkInfo>} [init]
     */
    constructor(init) {
        if (init) {
            Object.assign(this, init);
        }
    }
}
