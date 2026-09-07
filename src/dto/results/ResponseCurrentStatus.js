import { ShiftState } from "../enums/ShiftState.js";

/** Краткий статус смены и очереди ОФД. */
export class ResponseCurrentStatus {
    /** Номер смены. */
    ShiftNumber = 0;
    /** Номер последнего фискального документа. */
    CheckNumber = 0;
    /** Состояние смены: 1 — закрыта, 2 — открыта, 3 — истекла. */
    ShiftState = ShiftState.Closed;
    /** Статус обмена данными с ОФД. */
    Backlog;
}
