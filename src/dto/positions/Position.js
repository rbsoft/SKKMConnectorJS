import { BarcodeType } from "../enums/BarcodeType.js";
import { PictureAlignment } from "../enums/PictureAlignment.js";
import { PrintAlignment } from "../enums/PrintAlignment.js";
import { TaxRate } from "../enums/TaxRate.js";

/**
 * Таблица строк документа (`SkkmConnector.Positions`).
 * @extends Array
 */
export class PositionTable extends Array {
    /**
     * Добавляет пустую строку (или переданный объект `Position`) и возвращает её.
     * @param {Position} [row]
     * @returns {Position}
     */
    Add(row = new Position()) {
        this.push(row);
        return row;
    }

    /**
     * Очищает все строки таблицы.
     */
    Clear() {
        this.length = 0;
    }

    /**
     * Количество строк в таблице.
     * @returns {number}
     */
    get Count() {
        return this.length;
    }
}

/**
 * Строка документа: одна строка таблицы `SkkmConnector.Positions`.
 * Вид строки определяется заполненными колонками:
 * - `FiscalString = true` — фискальная строка (товар, услуга), её добавляет `AddPosition`;
 * - `PictureValue` — картинка;
 * - `BarcodeValue` — штрихкод;
 * - `lineStyle` — разделительная линия;
 * - иначе — текст (`Text`), его добавляет `AddText`.
 */
export class Position {
    // ── Фискальная строка

    /** Признак фискальной строки (товар, услуга). @type {boolean} */
    FiscalString = false;

    /** Наименование товара или услуги. @type {string} */
    Name = "";

    /** Количество. @type {number} */
    Quantity = 1;

    /** Цена единицы с учётом скидок и наценок. @type {number} */
    PriceWithDiscount = 0;

    /** Сумма позиции с учётом скидок и наценок. @type {number} */
    SumWithDiscount = 0;

    /** Ставка НДС. @type {number} */
    Tax = TaxRate.None;

    /** Признак предмета расчёта. @type {number | null} */
    SignCalculationObject = null;

    /** Признак способа расчёта. @type {number | null} */
    SignMethodCalculation = null;

    /** Мера количества предмета расчёта (ФФД 1.2). @type {number | null} */
    MeasureOfQuantity = null;

    /** Единица измерения предмета расчёта. @type {string | null} */
    MeasurementUnit = null;

    /** Дополнительный реквизит предмета расчёта. @type {string | null} */
    AdditionalAttribute = null;

    /** Код маркировки (КИЗ) как есть. Передаётся в данных кода товара (`GoodCodeData.Barcode`). @type {string | null} */
    Cis = null;

    /** Считанный штрихкод маркировки в Base64. Передаётся в данных кода товара (`GoodCodeData.MarkingCode`). @type {string | null} */
    Cis_Base64 = null;

    /** Тип товара. @type {string | null} */
    CommodityGroup = null;

    /** Код страны происхождения. @type {string | null} */
    CountryOfOrigin = null;

    /** Номер таможенной декларации. @type {string | null} */
    CustomsDeclaration = null;

    /** Отдел (секция). @type {number} */
    Department = 0;

    /** Сумма скидки. @type {number} */
    DiscountSum = 0;

    /** Сумма акциза. @type {number | null} */
    ExciseAmount = null;

    /** Дробное количество маркированного товара: знаменатель. @type {number} */
    FractionalQuantityDenominator = 0;

    /** Дробное количество маркированного товара: числитель. @type {number} */
    FractionalQuantityNumerator = 0;

    /** GTIN (код товара). @type {string | null} */
    GTIN = null;

    /** Серийный номер товара. @type {string | null} */
    SerialNumber = null;

    /** Тип маркировки: «02» — мех, «05» — табак, «1520» — обувь. @type {string | null} */
    StampType = null;

    /** Отраслевой реквизит: идентификатор проверки кода маркировки (для онлайн-проверки — параметры UUID и Time). @type {string | null} */
    IndustryAttributeAttributeValue = null;

    /** Отраслевой реквизит: дата документа-основания в формате «DD.MM.YYYY». @type {string | null} */
    IndustryAttributeDocumentDate = null;

    /** Отраслевой реквизит: номер документа-основания. @type {string | null} */
    IndustryAttributeDocumentNumber = null;

    /** Отраслевой реквизит: идентификатор ФОИВ (тег 1262). @type {string | null} */
    IndustryAttributeIdentifierFoiv = null;

    /** Признак агента по предмету расчёта. @type {number | null} */
    SignSubjectCalculationAgent = null;

    /** Операция платёжного агента. @type {string | null} */
    PayingAgentOperation = null;

    /** Телефоны платёжного агента. @type {string[] | null} */
    PayingAgentPhone = null;

    /** Телефоны оператора по приёму платежей (тег 1074). @type {string[] | null} */
    ReceivePaymentsOperatorPhone = null;

    /** Адрес оператора перевода (тег 1005). @type {string | null} */
    MoneyTransferOperatorAddress = null;

    /** Наименование оператора перевода (тег 1026). @type {string | null} */
    MoneyTransferOperatorName = null;

    /** Телефоны оператора перевода (тег 1075). @type {string[] | null} */
    MoneyTransferOperatorPhone = null;

    /** ИНН оператора перевода (тег 1016). @type {string | null} */
    MoneyTransferOperatorVATIN = null;

    /** Наименование поставщика. @type {string | null} */
    VendorDataName = null;

    /** Телефоны поставщика. @type {string[] | null} */
    VendorDataPhones = null;

    /** ИНН поставщика. @type {string | null} */
    VendorDataVatin = null;

    /** Сумма НДС. @type {number} */
    TaxSum = 0;

    // ── Текст

    /**
     * Текст. Для текстовой строки — сама строка (поддерживаются префиксы `[big]`, `[bold]`, `[center]`, `[QR]`, `[line]` и др.);
     * для фискальной строки — текст, который печатается после неё.
     * @type {string | null}
     */
    Text = null;

    /** Шрифт текстовой строки. @type {number | null} */
    Font = null;

    /** Выравнивание текстовой строки. @type {number | null} */
    Alignment = null;

    /** Шрифт текста, который печатается после фискальной строки. @type {number | null} */
    TextFont = null;

    /** Выравнивание текста, который печатается после фискальной строки. @type {number | null} */
    TextAlignment = null;

    // ── Разделительная линия

    /** Стиль разделительной строки. Если задан, строка печатается как разделительная линия. @type {number | null} */
    lineStyle = null;

    // ── Штрихкод

    /** Тип штрихкода. @type {number} */
    BarcodeType = BarcodeType.QR;

    /** Значение штрихкода в текстовом виде или в Base64 (Base64 коннектор определяет сам). @type {string | null} */
    BarcodeValue = null;

    /** Выравнивание штрихкода. @type {number} */
    BarcodeAlignment = PrintAlignment.Center;

    // ── Картинка

    /** Картинка в Base64 (BMP или PNG). @type {string | null} */
    PictureValue = null;

    /** Выравнивание картинки. @type {number} */
    PictureAlignment = PictureAlignment.Center;

    /**
     * @param {Partial<Position>} [init]
     */
    constructor(init) {
        if (init) {
            Object.assign(this, init);
        }
    }
}
