import { TaxRate } from "./TaxRate.js";

const RATES = [
    [TaxRate.None, "none"],
    [TaxRate.Vat0, "0"],
    [TaxRate.Vat5, "5"],
    [TaxRate.Vat7, "7"],
    [TaxRate.Vat10, "10"],
    [TaxRate.Vat18, "18"],
    [TaxRate.Vat20, "20"],
    [TaxRate.Vat22, "22"],
    [TaxRate.Vat5_105, "5/105"],
    [TaxRate.Vat7_107, "7/107"],
    [TaxRate.Vat10_110, "10/110"],
    [TaxRate.Vat18_118, "18/118"],
    [TaxRate.Vat20_120, "20/120"],
    [TaxRate.Vat22_122, "22/122"],
];

/**
 * Преобразует {@link TaxRate} в строку ставки НДС, которую ждёт Сервер ККМ
 * (none, 0, 5, 7, 10, 18, 20, 22, 5/105, 7/107, 10/110, 18/118, 20/120, 22/122).
 */
export class TaxRateJsonConverter {
    /**
     * Читает {@link TaxRate} из строки ставки НДС. Неизвестная строка — {@link TaxRate.None}.
     * @param {string | null | undefined} text
     * @returns {number}
     */
    static Read(text) {
        for (const [rate, rateText] of RATES) {
            if (rateText === text) {
                return rate;
            }
        }
        return TaxRate.None;
    }

    /**
     * Сериализует {@link TaxRate} в строку ставки НДС. Неизвестная ставка — `"none"`.
     * @param {number | string} value
     * @returns {string}
     */
    static Write(value) {
        for (const [rate, rateText] of RATES) {
            if (rate === value || rateText === value) {
                return rateText;
            }
        }
        return "none";
    }
}
