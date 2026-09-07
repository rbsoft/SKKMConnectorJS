/**ChangeParameters - Изменение параметров */
export var FiscalizationOperationType;
(function (FiscalizationOperationType) {
    /**Регистрация. */
    FiscalizationOperationType[FiscalizationOperationType["Registration"] = 1] = "Registration";
    /**Изменение параметров. */
    FiscalizationOperationType[FiscalizationOperationType["ChangeParameters"] = 2] = "ChangeParameters";
    /**Закрытие ФН. */
    FiscalizationOperationType[FiscalizationOperationType["CloseFn"] = 3] = "CloseFn";
})(FiscalizationOperationType || (FiscalizationOperationType = {}));
