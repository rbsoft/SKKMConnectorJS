/**Выравнивание изображения при печати или загрузке в ККТ.*/
export var PictureAlignment;
(function (PictureAlignment) {
    /**По левому краю.*/
    PictureAlignment[PictureAlignment["Left"] = 1] = "Left";
    /**По центру.*/
    PictureAlignment[PictureAlignment["Center"] = 2] = "Center";
    /**По правому краю.*/
    PictureAlignment[PictureAlignment["Right"] = 3] = "Right";
})(PictureAlignment || (PictureAlignment = {}));
