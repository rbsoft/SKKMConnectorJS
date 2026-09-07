/**Стиль разделительной линии: 0 — сплошная; 1 — жирная; 2 — штриховая; 3 — пунктирная; 4 — двойная.*/
export var LineStyle;
(function (LineStyle) {
    /**Сплошная линия (по умолчанию).*/
    LineStyle[LineStyle["Solid"] = 0] = "Solid";
    /** Жирная линия.*/
    LineStyle[LineStyle["Bold"] = 1] = "Bold";
    /**Штриховая линия.*/
    LineStyle[LineStyle["Dashed"] = 2] = "Dashed";
    /**Пунктирная линия.*/
    LineStyle[LineStyle["Dotted"] = 3] = "Dotted";
    /**Двойная линия.*/
    LineStyle[LineStyle["Double"] = 4] = "Double";
})(LineStyle || (LineStyle = {}));
