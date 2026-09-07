import { MarkingPlannedStatus } from "../../dto/enums/MarkingPlannedStatus.js";
import { MeasureOfQuantity } from "../../dto/enums/MeasureOfQuantity.js";
/**Параметры проверяемого кода маркировки.*/
export class RequestKm {
    /** Идентификатор запроса проверки. */
    Guid;
    /** Не отправлять запрос на сервер ОИСМ (только локальная проверка). */
    NotSendToServer = false;
    /** Ждать ответ ОИСМ. */
    WaitForResult = false;
    /** Код маркировки в Base64. */
    MarkingCode;
    /** Планируемый статус товара (тег 2003). */
    PlannedStatus = MarkingPlannedStatus.NotSpecified;
    /** Количество предмета расчёта. */
    Quantity = 0;
    /** Мера количества предмета расчёта (таблица 114 ФФД). */
    MeasureOfQuantity = MeasureOfQuantity.Piece;
    /** Числитель дробного количества маркированного товара. */
    FractionalQuantityNumerator;
    /** Знаменатель дробного количества маркированного товара. */
    FractionalQuantityDenominator;
}
