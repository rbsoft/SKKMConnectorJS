/**Тип чека*/
export var CheckType;
(function (CheckType) {
    /**Текст.*/
    CheckType[CheckType["Text"] = 0] = "Text";
    /**Продажа (приход).*/
    CheckType[CheckType["Sale"] = 1] = "Sale";
    /**Возврат (возврат прихода).*/
    CheckType[CheckType["SaleReturn"] = 2] = "SaleReturn";
    /**Покупка (расход).*/
    CheckType[CheckType["Purchase"] = 3] = "Purchase";
    /**Возврат покупки (возврат расхода).*/
    CheckType[CheckType["PurchaseReturn"] = 4] = "PurchaseReturn";
    /**Чек коррекции прихода.*/
    CheckType[CheckType["CorrectionSale"] = 5] = "CorrectionSale";
    /**Чек коррекции возврата прихода.*/
    CheckType[CheckType["CorrectionSaleReturn"] = 6] = "CorrectionSaleReturn";
    /**Чек коррекции расхода.*/
    CheckType[CheckType["CorrectionPurchase"] = 7] = "CorrectionPurchase";
    /**Чек коррекции возврата расхода.*/
    CheckType[CheckType["CorrectionPurchaseReturn"] = 8] = "CorrectionPurchaseReturn";
    /** Слип. */
    CheckType[CheckType["Slip"] = 9] = "Slip";
    /** Фискализация. */
    CheckType[CheckType["Fiscalization"] = 10] = "Fiscalization";
    /** Открытие смены. */
    CheckType[CheckType["OpenShift"] = 11] = "OpenShift";
    /** Закрытие смены (Z-отчёт). */
    CheckType[CheckType["CloseShift"] = 12] = "CloseShift";
    /** X-отчёт. */
    CheckType[CheckType["ReportX"] = 13] = "ReportX";
    /** Отчёт о состоянии расчётов. */
    CheckType[CheckType["ReportSettlement"] = 14] = "ReportSettlement";
    /** Выемка. */
    CheckType[CheckType["CashOut"] = 20] = "CashOut";
    /** Внесение. */
    CheckType[CheckType["CashIn"] = 21] = "CashIn";
    /** Открытие денежного ящика. */
    CheckType[CheckType["OpenCashDrawer"] = 22] = "OpenCashDrawer";
    /** Копия из ФН. */
    CheckType[CheckType["CopyFromFn"] = 23] = "CopyFromFn";
    /** Дубликат документа. */
    CheckType[CheckType["DocumentCopy"] = 24] = "DocumentCopy";
})(CheckType || (CheckType = {}));
