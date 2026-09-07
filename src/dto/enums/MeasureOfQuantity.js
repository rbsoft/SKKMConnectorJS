/**Мера количества предмета расчёта (таблица 114 ФФД). */
/**Для прочих значений таблицы используйте явное приведение: <c>(MeasureOfQuantity)42</c>. */
export var MeasureOfQuantity;
(function (MeasureOfQuantity) {
    /**Штука или единица (поштучная реализация). */
    MeasureOfQuantity[MeasureOfQuantity["Piece"] = 0] = "Piece";
    /**Грамм. */
    MeasureOfQuantity[MeasureOfQuantity["Gram"] = 10] = "Gram";
    /**Килограмм. */
    MeasureOfQuantity[MeasureOfQuantity["Kilogram"] = 11] = "Kilogram";
    /**Тонна. */
    MeasureOfQuantity[MeasureOfQuantity["Tonne"] = 12] = "Tonne";
    /**Сантиметр. */
    MeasureOfQuantity[MeasureOfQuantity["Centimeter"] = 20] = "Centimeter";
    /**Дециметр. */
    MeasureOfQuantity[MeasureOfQuantity["Decimeter"] = 21] = "Decimeter";
    /**Метр. */
    MeasureOfQuantity[MeasureOfQuantity["Meter"] = 22] = "Meter";
    /**Квадратный сантиметр. */
    MeasureOfQuantity[MeasureOfQuantity["SquareCentimeter"] = 30] = "SquareCentimeter";
    /**Квадратный дециметр. */
    MeasureOfQuantity[MeasureOfQuantity["SquareDecimeter"] = 31] = "SquareDecimeter";
    /**Квадратный метр. */
    MeasureOfQuantity[MeasureOfQuantity["SquareMeter"] = 32] = "SquareMeter";
    /**Миллилитр. */
    MeasureOfQuantity[MeasureOfQuantity["Milliliter"] = 40] = "Milliliter";
    /**Литр. */
    MeasureOfQuantity[MeasureOfQuantity["Liter"] = 41] = "Liter";
    /**Кубический метр. */
    MeasureOfQuantity[MeasureOfQuantity["CubicMeter"] = 42] = "CubicMeter";
    /**Киловатт-час. */
    MeasureOfQuantity[MeasureOfQuantity["KilowattHour"] = 50] = "KilowattHour";
    /**Гигакалория. */
    MeasureOfQuantity[MeasureOfQuantity["Gigacalorie"] = 51] = "Gigacalorie";
    /**Сутки. */
    MeasureOfQuantity[MeasureOfQuantity["Day"] = 70] = "Day";
    /**Час. */
    MeasureOfQuantity[MeasureOfQuantity["Hour"] = 71] = "Hour";
    /**Минута. */
    MeasureOfQuantity[MeasureOfQuantity["Minute"] = 72] = "Minute";
    /**Секунда. */
    MeasureOfQuantity[MeasureOfQuantity["Second"] = 73] = "Second";
    /**Килобайт. */
    MeasureOfQuantity[MeasureOfQuantity["Kilobyte"] = 80] = "Kilobyte";
    /**Мегабайт. */
    MeasureOfQuantity[MeasureOfQuantity["Megabyte"] = 81] = "Megabyte";
    /**Гигабайт. */
    MeasureOfQuantity[MeasureOfQuantity["Gigabyte"] = 82] = "Gigabyte";
    /**Терабайт. */
    MeasureOfQuantity[MeasureOfQuantity["Terabyte"] = 83] = "Terabyte";
    /**Иная единица измерения. */
    MeasureOfQuantity[MeasureOfQuantity["Other"] = 255] = "Other";
})(MeasureOfQuantity || (MeasureOfQuantity = {}));
