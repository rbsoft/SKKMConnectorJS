/**Тип печатного шаблона */
export var PrintTemplateType;
(function (PrintTemplateType) {
    /**Реклама. */
    PrintTemplateType[PrintTemplateType["Advertisement"] = 0] = "Advertisement";
    /**Строки чека. */
    PrintTemplateType[PrintTemplateType["CheckLines"] = 1] = "CheckLines";
    /**Шапка или подвал чека. */
    PrintTemplateType[PrintTemplateType["HeaderOrFooter"] = 2] = "HeaderOrFooter";
})(PrintTemplateType || (PrintTemplateType = {}));
