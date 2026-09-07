import { CheckParameters } from "./CheckParameters.js";

/**Тело запроса печати чека коррекции ФФД 1.2.*/
export class Correction120Parameters extends CheckParameters {
    /** Данные корректировки. */
    CorrectionData;
}
