/**
 * Мера количества предмета расчёта (таблица 114 ФФД).
 * @readonly
 * @enum {number}
 */
export const MeasureOfQuantity = Object.freeze({
    /** Штука или единица (поштучная реализация). */
    Piece: 0,
    /** Грамм. */
    Gram: 10,
    /** Килограмм. */
    Kilogram: 11,
    /** Тонна. */
    Tonne: 12,
    /** Сантиметр. */
    Centimeter: 20,
    /** Дециметр. */
    Decimeter: 21,
    /** Метр. */
    Meter: 22,
    /** Квадратный сантиметр. */
    SquareCentimeter: 30,
    /** Квадратный дециметр. */
    SquareDecimeter: 31,
    /** Квадратный метр. */
    SquareMeter: 32,
    /** Миллилитр. */
    Milliliter: 40,
    /** Литр. */
    Liter: 41,
    /** Кубический метр. */
    CubicMeter: 42,
    /** Киловатт-час. */
    KilowattHour: 50,
    /** Гигакалория. */
    Gigacalorie: 51,
    /** Сутки. */
    Day: 70,
    /** Час. */
    Hour: 71,
    /** Минута. */
    Minute: 72,
    /** Секунда. */
    Second: 73,
    /** Килобайт. */
    Kilobyte: 80,
    /** Мегабайт. */
    Megabyte: 81,
    /** Гигабайт. */
    Gigabyte: 82,
    /** Терабайт. */
    Terabyte: 83,
    /** Иная единица измерения. */
    Other: 255,
});
