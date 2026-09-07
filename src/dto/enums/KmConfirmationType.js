/**Признак подтверждения кода маркировки при закрытии сессии регистрации.*/
export var KmConfirmationType;
(function (KmConfirmationType) {
    /**Код маркировки включён в документ реализации. */
    KmConfirmationType[KmConfirmationType["Included"] = 0] = "Included";
    /**Код маркировки не включён в документ реализации. */
    KmConfirmationType[KmConfirmationType["NotIncluded"] = 1] = "NotIncluded";
})(KmConfirmationType || (KmConfirmationType = {}));
