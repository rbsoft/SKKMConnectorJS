/**Планируемый статус товара при проверке кода маркировки (таблица 105 ФФД). */
export var MarkingPlannedStatus;
(function (MarkingPlannedStatus) {
    /**Не задан (значение по умолчанию в запросе). */
    MarkingPlannedStatus[MarkingPlannedStatus["NotSpecified"] = 0] = "NotSpecified";
    /**Реализован. */
    MarkingPlannedStatus[MarkingPlannedStatus["Sold"] = 1] = "Sold";
    /**Мерный товар в стадии реализации. */
    MarkingPlannedStatus[MarkingPlannedStatus["InSale"] = 2] = "InSale";
    /**Возвращён. */
    MarkingPlannedStatus[MarkingPlannedStatus["Returned"] = 3] = "Returned";
    /**Часть товара возвращена. */
    MarkingPlannedStatus[MarkingPlannedStatus["PartiallyReturned"] = 4] = "PartiallyReturned";
    /**Статус не изменился. */
    MarkingPlannedStatus[MarkingPlannedStatus["Unchanged"] = 255] = "Unchanged";
})(MarkingPlannedStatus || (MarkingPlannedStatus = {}));
