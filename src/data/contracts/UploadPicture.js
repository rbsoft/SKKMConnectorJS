import { PictureAlignment } from "../../dto/enums/PictureAlignment.js";

/**Тело запроса загрузки картинки.*/
export class UploadPicture {
    /** Имя кассы. */
    DeviceName;
    /** Изображение в формате Base64 (BMP). */
    Base64;
    /** Имя картинки на сервере. */
    PictureName;
    /** Выравнивание: 1 - слева, 2 - по центру, 3 - справа. */
    Alignment = PictureAlignment.Center;
}
