import { Position } from "./Position.js";

/** Фискальная строка чека. */
export class FiscalLine extends Position {
    /** Наименование товара*/
    Name = "";
    /** Код товара*/
    ProductCode;
    /** Количество товара*/
    Quantity = 1;
    /** Цена единицы товара с учетом скидок/наценок*/
    PriceWithDiscount = 0;
    /** Конечная сумма по позиции чека с учетом всех скидок/наценок*/
    SumWithDiscount = 0;
    /** Сумма скидок и наценок*/
    DiscountSum = 0;
    /** Ставка НДС. Обязательна: сервер отклоняет позицию без ставки*/
    Tax = "";
    /** Сумма НДС за предмет расчета*/
    TaxSum = 0;
    /** Отдел, по которому ведется продажа*/
    Department = 0;
    /** Признак способа расчета*/
    SignMethodCalculation;
    /** Признак предмета расчета*/
    SignCalculationObject;
    /** Единица измерения предмета расчета*/
    MeasurementUnit;
    /** Мера количества предмета расчета*/
    MeasureOfQuantity;
    /** Сумма акциза с учетом копеек*/
    ExciseAmount;
    /** Цифровой код страны происхождения товара*/
    CountryOfOrigin;
    /** Регистрационный номер таможенной декларации*/
    CustomsDeclaration;
    /** Признак агента по предмету расчета*/
    SignSubjectCalculationAgent;
    /** Данные агента*/
    AgentData;
    /** Данные поставщика*/
    Vendor;
    /** Данные кода товарной номенклатуры*/
    GoodCodeData;
    /** Код контрольной марки*/
    MarkingCode;
    /** Описание частичного выбытия*/
    FractionalQuantity;
    /** Отраслевой реквизит*/
    IndustryAttribute;
    /** Дополнительный реквизит предмета расчета*/
    AdditionalAttribute;
}
