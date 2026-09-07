/**Тип строки печатного шаблона / печатной формы */
export var PrintLineType;
(function (PrintLineType) {
    /**Фискальная строка. */
    PrintLineType[PrintLineType["Fiscal"] = 0] = "Fiscal";
    /**Текстовая строка. */
    PrintLineType[PrintLineType["Text"] = 1] = "Text";
    /**Штрихкод. */
    PrintLineType[PrintLineType["Barcode"] = 2] = "Barcode";
    /**Изображение. */
    PrintLineType[PrintLineType["Picture"] = 3] = "Picture";
    /**Разделительная линия. */
    PrintLineType[PrintLineType["Separator"] = 4] = "Separator";
})(PrintLineType || (PrintLineType = {}));
