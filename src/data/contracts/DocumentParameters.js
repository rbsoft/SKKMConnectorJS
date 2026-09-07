import { CheckbaseParameters } from "./CheckbaseParameters.js";

/** Тело запроса печати нефискального документа. */
export class DocumentParameters extends CheckbaseParameters {
    /** Строки документа. */
    Positions;
}
