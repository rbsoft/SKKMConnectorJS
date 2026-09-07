import { CorrectionTypes } from "./enums/CorrectionTypes.js";
/** Данные коррекции. */
export class CorrectionData {
    /** Тип коррекции.*/
    Type = CorrectionTypes.Самостоятельно;
    /** Описание коррекции. */
    Description = "";
    /**Дата совершения корректируемого расчета.*/
    Date = new Date().toISOString();
    /** Номер предписания налогового органа. */
    Number = "";
}
