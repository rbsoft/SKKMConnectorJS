import { Position } from "./Position.js";
/** Штрихкод. */
export class BarcodeLine extends Position {
    /** Тип штрихкода */
    Type = "";
    /** Значение штрихкода */
    Value = "";
    /** Значение штрихкода в Base64 */
    ValueBase64;
    /** Выравнивание штрихкода */
    Alignment;
}
