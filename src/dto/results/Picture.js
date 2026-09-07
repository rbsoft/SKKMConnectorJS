import { PictureAlignment } from "../enums/PictureAlignment.js";
/** Элемент списка изображений. */
export class Picture {
    /** Название изображения. */
    PictureName;
    /** Выравнивание: 1 — по левому краю; 2 — по центру; 3 — по правому краю. */
    Alignment = PictureAlignment.Center;
    /** Изображение в Base64 (строка шаблона печати / печатной формы). */
    PictureBase64;
    /** Ширина изображения при печати, в точках. */
    Width;
    /** Высота изображения при печати, в точках. */
    Height;
}
