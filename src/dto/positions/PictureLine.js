import { Position } from "./Position.js";
import { PictureAlignment } from "../enums/PictureAlignment.js";
/**Изображение*/
export class PictureLine extends Position {
    /**Изображение в Base64*/
    Value = "";
    /**Выравнивание изображения*/
    Alignment = PictureAlignment.Center;
    /**Ширина изображения*/
    Width;
    /**Высота изображения*/
    Height;
}
