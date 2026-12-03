/**
 * Тип драйвера устройства.
 * @readonly
 * @enum {number}
 */
export const DeviceType = Object.freeze({
    /** Shtrih. */
    Shtrih: 1,
    /** 1С(4.7). */
    Native1C: 2,
    /** Atol. */
    AtolFRv10: 3,
    /** RrElectro. */
    RrElectro: 4,
    /** 1С(5.0). */
    Native1C5000: 5,
    /** ККТ-Лаб. */
    KktLab: 6,
    /** Торговый баланс. */
    TorgBalance: 7,
    /** Эмулятор. */
    EmulatorFR: 100,
});
