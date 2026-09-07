/**Код причины перерегистрации ККТ */
export var FiscalizationReasonCode;
(function (FiscalizationReasonCode) {
    /**Замена ФН. */
    FiscalizationReasonCode[FiscalizationReasonCode["FnReplacement"] = 1] = "FnReplacement";
    /**Замена ОФД. */
    FiscalizationReasonCode[FiscalizationReasonCode["OfdReplacement"] = 2] = "OfdReplacement";
    /**Изменение реквизитов. */
    FiscalizationReasonCode[FiscalizationReasonCode["RequisitesChange"] = 3] = "RequisitesChange";
    /**Изменение настроек ККТ. */
    FiscalizationReasonCode[FiscalizationReasonCode["SettingsChange"] = 4] = "SettingsChange";
})(FiscalizationReasonCode || (FiscalizationReasonCode = {}));
