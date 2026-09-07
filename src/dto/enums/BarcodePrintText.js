/**Способ печати текста штрихкода (для одномерных)*/
export var BarcodePrintText;
(function (BarcodePrintText) {
    /**Не печатать. */
    BarcodePrintText[BarcodePrintText["None"] = 0] = "None";
    /**Печатать снизу. */
    BarcodePrintText[BarcodePrintText["Below"] = 1] = "Below";
    /**Печатать сверху. */
    BarcodePrintText[BarcodePrintText["Above"] = 2] = "Above";
    /**Печатать сверху и снизу. */
    BarcodePrintText[BarcodePrintText["AboveAndBelow"] = 3] = "AboveAndBelow";
})(BarcodePrintText || (BarcodePrintText = {}));
