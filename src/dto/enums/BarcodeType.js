/**
 * Тип штрихкода для печати в документе.
 * @readonly
 * @enum {number}
 */
export const BarcodeType = Object.freeze({
    /** QR-код. */
    QR: 0,
    /** EAN-13. */
    EAN13: 1,
    /** EAN-8. */
    EAN8: 2,
    /** Code 39. */
    CODE39: 3,
    /** Code 93. */
    CODE93: 4,
    /** Code 128. */
    CODE128: 5,
    /** UPC-A. */
    UPCA: 6,
    /** UPC-E. */
    UPCE: 7,
    /** Interleaved 2 of 5. */
    ITF: 8,
    /** Codabar. */
    CODABAR: 9,
    /** PDF417. */
    PDF417: 10,
    /** Code 32. */
    CODE32: 11,
});
