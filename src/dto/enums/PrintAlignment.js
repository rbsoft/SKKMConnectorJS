/**Выравнивание строки или штрихкода при печати*/
export var PrintAlignment;
(function (PrintAlignment) {
    /**По левому краю.*/
    PrintAlignment[PrintAlignment["Left"] = 0] = "Left";
    /**По правому краю.*/
    PrintAlignment[PrintAlignment["Right"] = 1] = "Right";
    /**По центру.*/
    PrintAlignment[PrintAlignment["Center"] = 2] = "Center";
    /**На всю ширину.*/
    PrintAlignment[PrintAlignment["Width"] = 3] = "Width";
})(PrintAlignment || (PrintAlignment = {}));
