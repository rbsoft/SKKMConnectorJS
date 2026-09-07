/**Шрифт текстовой строки документа.*/
export var PrintFont;
(function (PrintFont) {
    /**Обычный*/
    PrintFont[PrintFont["Normal"] = 0] = "Normal";
    /**Жирный*/
    PrintFont[PrintFont["Bold"] = 1] = "Bold";
    /**Мелкий*/
    PrintFont[PrintFont["Small"] = 2] = "Small";
    /**Средний*/
    PrintFont[PrintFont["Medium"] = 3] = "Medium";
    /**Крупный*/
    PrintFont[PrintFont["Big"] = 4] = "Big";
    /**Заголовок 1*/
    PrintFont[PrintFont["H1"] = 5] = "H1";
    /**Заголовок 2*/
    PrintFont[PrintFont["H2"] = 6] = "H2";
    /** Заголовок 3*/
    PrintFont[PrintFont["H3"] = 7] = "H3";
    /**Заголовок 4*/
    PrintFont[PrintFont["H4"] = 8] = "H4";
    /**Заголовок 5*/
    PrintFont[PrintFont["H5"] = 9] = "H5";
})(PrintFont || (PrintFont = {}));
