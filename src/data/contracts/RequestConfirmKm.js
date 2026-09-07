import { KmConfirmationType } from "../../dto/enums/KmConfirmationType.js";
/**Тело запроса подтверждения кода маркировки.*/
export class RequestConfirmKm {
    /** Имя кассы. */
    DeviceName;
    /** Идентификатор запроса проверки кода маркировки. */
    GUID;
    /** Тип подтверждения: 0 - включить в документ, 1 - не включать. */
    ConfirmationType = KmConfirmationType.Included;
}
