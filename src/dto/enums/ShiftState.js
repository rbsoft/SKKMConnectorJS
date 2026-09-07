/**Состояние кассовой смены. */
export var ShiftState;
(function (ShiftState) {
    /**Смена закрыта */
    ShiftState[ShiftState["Closed"] = 1] = "Closed";
    /**Смена открыта */
    ShiftState[ShiftState["Opened"] = 2] = "Opened";
    /**Смена истекла (открыта более 24 часов) */
    ShiftState[ShiftState["Expired"] = 3] = "Expired";
})(ShiftState || (ShiftState = {}));
