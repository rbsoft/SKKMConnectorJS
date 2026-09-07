/**Тип штрихкода для печати в документе.*/
export var BarcodeType;
(function (BarcodeType) {
    /**QR-код*/
    BarcodeType[BarcodeType["QR"] = 0] = "QR";
    /**EAN-13 */
    BarcodeType[BarcodeType["EAN13"] = 1] = "EAN13";
    /**EAN-8 */
    BarcodeType[BarcodeType["EAN8"] = 2] = "EAN8";
    /**Code 39 */
    BarcodeType[BarcodeType["CODE39"] = 3] = "CODE39";
    /**Code 93 */
    BarcodeType[BarcodeType["CODE93"] = 4] = "CODE93";
    /**Code 128 */
    BarcodeType[BarcodeType["CODE128"] = 5] = "CODE128";
    /**UPC-A */
    BarcodeType[BarcodeType["UPCA"] = 6] = "UPCA";
    /**UPC-E */
    BarcodeType[BarcodeType["UPCE"] = 7] = "UPCE";
    /**Interleaved 2 of 5 */
    BarcodeType[BarcodeType["ITF"] = 8] = "ITF";
    /**Codabar */
    BarcodeType[BarcodeType["CODABAR"] = 9] = "CODABAR";
    /**PDF417 */
    BarcodeType[BarcodeType["PDF417"] = 10] = "PDF417";
    /**Code 32 */
    BarcodeType[BarcodeType["CODE32"] = 11] = "CODE32";
})(BarcodeType || (BarcodeType = {}));
