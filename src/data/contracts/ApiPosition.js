import { DocPosition } from "./DocPosition.js";

/**Позиция чека: фискальная строка, либо текст/штрихкод.*/
export class ApiPosition extends DocPosition {
    /** Фискальная строка. */
    FiscalString;
}
