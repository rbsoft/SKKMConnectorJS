/**Часовая зона места расчёта (тег 1011 ФФД).*/
export var CheckTimeZone;
(function (CheckTimeZone) {
    /**Авто (из настроек ККТ). */
    CheckTimeZone[CheckTimeZone["Auto"] = 0] = "Auto";
    /**1-я часовая зона (МСК−1, UTC+2). */
    CheckTimeZone[CheckTimeZone["MskMinus1"] = 1] = "MskMinus1";
    /**2-я часовая зона (МСК, UTC+3). */
    CheckTimeZone[CheckTimeZone["Msk"] = 2] = "Msk";
    /**3-я часовая зона (МСК+1, UTC+4). */
    CheckTimeZone[CheckTimeZone["MskPlus1"] = 3] = "MskPlus1";
    /**4-я часовая зона (МСК+2, UTC+5). */
    CheckTimeZone[CheckTimeZone["MskPlus2"] = 4] = "MskPlus2";
    /**5-я часовая зона (МСК+3, UTC+6). */
    CheckTimeZone[CheckTimeZone["MskPlus3"] = 5] = "MskPlus3";
    /**6-я часовая зона (МСК+4, UTC+7). */
    CheckTimeZone[CheckTimeZone["MskPlus4"] = 6] = "MskPlus4";
    /**7-я часовая зона (МСК+5, UTC+8). */
    CheckTimeZone[CheckTimeZone["MskPlus5"] = 7] = "MskPlus5";
    /**8-я часовая зона (МСК+6, UTC+9). */
    CheckTimeZone[CheckTimeZone["MskPlus6"] = 8] = "MskPlus6";
    /**9-я часовая зона (МСК+7, UTC+10). */
    CheckTimeZone[CheckTimeZone["MskPlus7"] = 9] = "MskPlus7";
    /**10-я часовая зона (МСК+8, UTC+11). */
    CheckTimeZone[CheckTimeZone["MskPlus8"] = 10] = "MskPlus8";
    /**11-я часовая зона (МСК+9, UTC+12). */
    CheckTimeZone[CheckTimeZone["MskPlus9"] = 11] = "MskPlus9";
})(CheckTimeZone || (CheckTimeZone = {}));
