import { BarcodeType } from "../dto/enums/BarcodeType.js";
import { LineStyle } from "../dto/enums/LineStyle.js";
import { MeasureOfQuantity } from "../dto/enums/MeasureOfQuantity.js";
import { PrintAlignment } from "../dto/enums/PrintAlignment.js";
import { PrintFont } from "../dto/enums/PrintFont.js";
import { TaxRateJsonConverter } from "../dto/enums/TaxRateJsonConverter.js";

/**
 * Имя элемента перечисления по его значению (или ключу).
 * @param {Record<string, number>} enumObj
 * @param {number | string | null | undefined} value
 * @returns {string | null}
 */
export function enumName(enumObj, value) {
    if (value === null || value === undefined) {
        return null;
    }
    if (typeof value === "string") {
        for (const key of Object.keys(enumObj)) {
            if (key.toLowerCase() === value.toLowerCase()) {
                return key;
            }
        }
        return null;
    }
    for (const [key, num] of Object.entries(enumObj)) {
        if (num === value) {
            return key;
        }
    }
    return null;
}

/**
 * Поиск элемента перечисления по строковому имени без учёта регистра.
 * @param {Record<string, number>} enumObj
 * @param {string} text
 * @returns {number | null}
 */
function tryParseEnum(enumObj, text) {
    const lower = text.toLowerCase();
    for (const [key, num] of Object.entries(enumObj)) {
        if (key.toLowerCase() === lower) {
            return num;
        }
    }
    return null;
}

/**
 * Форматирует дату для JSON тела запроса (`YYYY-MM-DDTHH:mm:ss`), как `System.Text.Json` для `DateTime`.
 * @param {Date | string | null | undefined} value
 * @returns {string | null}
 */
function serializeDateTime(value) {
    if (value === null || value === undefined || value === "") {
        return null;
    }
    if (typeof value === "string") {
        return value;
    }
    if (value instanceof Date) {
        if (Number.isNaN(value.getTime())) {
            return null;
        }
        const pad = (n, len = 2) => String(n).padStart(len, "0");
        const datePart = `${pad(value.getFullYear(), 4)}-${pad(value.getMonth() + 1)}-${pad(value.getDate())}`;
        const timePart = `${pad(value.getHours())}:${pad(value.getMinutes())}:${pad(value.getSeconds())}`;
        const ms = value.getMilliseconds();
        return ms > 0 ? `${datePart}T${timePart}.${pad(ms, 3)}` : `${datePart}T${timePart}`;
    }
    return null;
}

/**
 * Пустая строка или строка из пробелов заменяется на `null`.
 * @param {string | null | undefined} value
 * @returns {string | null}
 */
function nullIfEmpty(value) {
    return typeof value !== "string" || value.trim().length === 0 ? null : value;
}

/**
 * Пустой массив телефонов не передаётся.
 * @param {string[] | null | undefined} values
 * @returns {string[] | null}
 */
function emptyArrayAsNull(values) {
    return Array.isArray(values) && values.length > 0 ? values : null;
}

/**
 * Не заполнено: `null`/`undefined`, пустая строка или пустой массив.
 * @param {unknown} value
 * @returns {boolean}
 */
function isEmpty(value) {
    if (value === null || value === undefined) {
        return true;
    }
    if (typeof value === "string") {
        return value === "";
    }
    if (Array.isArray(value)) {
        return value.length === 0;
    }
    if (value instanceof Date) {
        return Number.isNaN(value.getTime());
    }
    return false;
}

/**
 * Дополняет объект парами `[name, value]`, пропуская `null` и `undefined`.
 * @param {Record<string, unknown>} target
 * @param  {...[string, unknown]} fields
 * @returns {Record<string, unknown>}
 */
export function addFields(target, ...fields) {
    for (const [name, value] of fields) {
        if (value !== null && value !== undefined) {
            target[name] = value;
        }
    }
    return target;
}

/**
 * Создаёт JSON-объект из пар `[name, value]`; `null` и `undefined` пропускаются.
 * @param  {...[string, unknown]} fields
 * @returns {Record<string, unknown>}
 */
export function obj(...fields) {
    return addFields({}, ...fields);
}

/**
 * Блок запроса. Нет ни одного заполненного поля — `null`, блок не уходит.
 * Если блок есть, пустые строки внутри него остаются: это пустое значение, а не пропущенное поле.
 * @param  {...[string, unknown]} fields
 * @returns {Record<string, unknown> | null}
 */
export function group(...fields) {
    for (const [, value] of fields) {
        if (!isEmpty(value)) {
            return obj(...fields);
        }
    }
    return null;
}

/**
 * Строка в Base64: есть латинская буква и строка корректно декодируется из Base64.
 * @param {string} value
 * @returns {boolean}
 */
export function isBase64(value) {
    if (typeof value !== "string" || !/[A-Za-z]/.test(value)) {
        return false;
    }
    const cleaned = value.replace(/[ \t\r\n]+/g, "");
    if (cleaned.length === 0 || cleaned.length % 4 !== 0) {
        return false;
    }
    if (!/^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{4}|[A-Za-z0-9+/]{3}=|[A-Za-z0-9+/]{2}==)$/.test(cleaned)) {
        return false;
    }
    if (typeof globalThis.atob === "function") {
        try {
            globalThis.atob(cleaned);
            return true;
        } catch {
            return false;
        }
    }
    return true;
}

/**
 * Штрихкод. Значение в Base64 уходит в `ValueBase64`, иначе в `Value`.
 * @param {number | string} type
 * @param {string} value
 * @param {number | string | null | undefined} alignment
 * @returns {Record<string, unknown>}
 */
function barcodeJson(type, value, alignment) {
    const typeName = enumName(BarcodeType, type) ?? String(type);
    const alignName = enumName(PrintAlignment, alignment);
    return obj([
        "Barcode",
        obj(
            ["Type", typeName],
            [isBase64(value) ? "ValueBase64" : "Value", value],
            ["Alignment", alignName ? alignName.toLowerCase() : null]
        ),
    ]);
}

/**
 * Строка текста с разметкой в начале: `[center]`, `[big]`, `[QR]`, `[line]`, `[line,dotted]`, `[dotted]` —
 * уходит как текст, штрихкод или разделительная линия. Текст вида `[Промо]` без известных тегов печатается как есть.
 * @param {string} line
 * @param {number | string | null | undefined} font
 * @param {number | string | null | undefined} alignment
 * @returns {Record<string, unknown>}
 */
export function textLineJson(line, font, alignment) {
    let barcodeType = null;
    let lineStyle = null;
    let hasLineTag = false;

    const close = line.startsWith("[") ? line.indexOf("]") : -1;
    if (close > 0) {
        const tags = line
            .slice(1, close)
            .split(",")
            .map((t) => t.trim())
            .filter((t) => t.length > 0);
        hasLineTag = tags.some((tag) => tag.toLowerCase() === "line");
        let recognized = hasLineTag;
        for (const tag of tags) {
            if (/^[-\d]/.test(tag)) {
                continue;
            }
            const parsedStyle = tryParseEnum(LineStyle, tag);
            if (parsedStyle !== null && (parsedStyle !== LineStyle.Bold || hasLineTag)) {
                lineStyle = parsedStyle;
                recognized = true;
                continue;
            }
            const parsedBarcode = tryParseEnum(BarcodeType, tag);
            if (parsedBarcode !== null) {
                barcodeType = parsedBarcode;
                recognized = true;
                continue;
            }
            const parsedAlignment = tryParseEnum(PrintAlignment, tag);
            if (parsedAlignment !== null) {
                alignment = parsedAlignment;
                recognized = true;
                continue;
            }
            const parsedFont = tryParseEnum(PrintFont, tag);
            if (parsedFont !== null) {
                font = parsedFont;
                recognized = true;
            }
        }
        if (recognized) {
            line = line.slice(close + 1);
        }
    }

    if (hasLineTag || (lineStyle !== null && line.length === 0)) {
        return obj(["SeparatorLine", obj(["lineStyle", lineStyle ?? LineStyle.Solid])]);
    }
    if (barcodeType !== null) {
        return barcodeJson(barcodeType, line.trim(), alignment);
    }
    const fontName = enumName(PrintFont, font);
    const alignName = enumName(PrintAlignment, alignment);
    return obj([
        "TextString",
        obj(
            ["Text", line],
            ["Font", fontName],
            ["Alignment", alignName ? alignName.toLowerCase() : null]
        ),
    ]);
}

/**
 * Товар или услуга (`FiscalString`). Плоские колонки `Position` собираются во вложенные блоки сервера.
 * @param {import("../dto/positions/Position.js").Position} row
 * @returns {Record<string, unknown>}
 */
function fiscalStringJson(row) {
    return obj(
        ["Name", row.Name],
        ["Quantity", row.Quantity],
        ["PriceWithDiscount", row.PriceWithDiscount],
        ["SumWithDiscount", row.SumWithDiscount],
        ["DiscountSum", row.DiscountSum],
        ["Tax", TaxRateJsonConverter.Write(row.Tax)],
        ["TaxSum", row.TaxSum],
        ["Department", row.Department],
        ["SignMethodCalculation", row.SignMethodCalculation],
        ["SignCalculationObject", row.SignCalculationObject],
        ["MeasureOfQuantity", row.MeasureOfQuantity ?? MeasureOfQuantity.Piece],
        ["MeasurementUnit", !row.MeasurementUnit ? "шт" : row.MeasurementUnit],
        ["ExciseAmount", row.ExciseAmount],
        ["CountryOfOrigin", row.CountryOfOrigin],
        ["CustomsDeclaration", row.CustomsDeclaration],
        ["SignSubjectCalculationAgent", row.SignSubjectCalculationAgent],
        [
            "AgentData",
            !row.PayingAgentOperation
                ? null
                : obj(
                      ["PayingAgentOperation", row.PayingAgentOperation],
                      ["PayingAgentPhone", emptyArrayAsNull(row.PayingAgentPhone)],
                      ["ReceivePaymentsOperatorPhone", emptyArrayAsNull(row.ReceivePaymentsOperatorPhone)],
                      ["MoneyTransferOperatorPhone", emptyArrayAsNull(row.MoneyTransferOperatorPhone)],
                      ["MoneyTransferOperatorName", nullIfEmpty(row.MoneyTransferOperatorName)],
                      ["MoneyTransferOperatorAddress", nullIfEmpty(row.MoneyTransferOperatorAddress)],
                      ["MoneyTransferOperatorVatin", nullIfEmpty(row.MoneyTransferOperatorVATIN)]
                  ),
        ],
        [
            "Vendor",
            !row.VendorDataName
                ? null
                : obj(
                      ["Name", row.VendorDataName],
                      ["Phones", row.VendorDataPhones],
                      ["Vatin", row.VendorDataVatin]
                  ),
        ],
        [
            "FractionalQuantity",
            row.FractionalQuantityNumerator > 0 && row.FractionalQuantityDenominator > 0
                ? obj(
                      ["Numerator", row.FractionalQuantityNumerator],
                      ["Denominator", row.FractionalQuantityDenominator]
                  )
                : null,
        ],
        [
            "GoodCodeData",
            group(
                ["GTIN", nullIfEmpty(row.GTIN)],
                ["SerialNumber", nullIfEmpty(row.SerialNumber)],
                ["CommodityGroup", nullIfEmpty(row.CommodityGroup)],
                ["Barcode", nullIfEmpty(row.Cis)],
                ["MarkingCode", nullIfEmpty(row.Cis_Base64)],
                ["StampType", nullIfEmpty(row.StampType)]
            ),
        ],
        [
            "IndustryAttribute",
            !row.IndustryAttributeIdentifierFoiv
                ? null
                : obj(
                      ["IdentifierFoiv", row.IndustryAttributeIdentifierFoiv],
                      ["DocumentDate", nullIfEmpty(row.IndustryAttributeDocumentDate)],
                      ["DocumentNumber", nullIfEmpty(row.IndustryAttributeDocumentNumber)],
                      ["AttributeValue", nullIfEmpty(row.IndustryAttributeAttributeValue)]
                  ),
        ],
        ["AdditionalAttribute", nullIfEmpty(row.AdditionalAttribute)]
    );
}

/**
 * Одна строка документа — по заполненным колонкам: товар, картинка, штрихкод, линия или текст.
 * @param {import("../dto/positions/Position.js").Position} row
 * @returns {Record<string, unknown>}
 */
function lineJson(row) {
    if (row.FiscalString) {
        return obj(["FiscalString", fiscalStringJson(row)]);
    }
    if (row.PictureValue) {
        return obj(["Picture", obj(["Value", row.PictureValue], ["Alignment", row.PictureAlignment])]);
    }
    if (row.BarcodeValue) {
        return barcodeJson(row.BarcodeType, row.BarcodeValue, row.BarcodeAlignment);
    }
    if (row.lineStyle !== null && row.lineStyle !== undefined) {
        return obj(["SeparatorLine", obj(["lineStyle", row.lineStyle])]);
    }
    return textLineJson(row.Text ?? "", row.Font, row.Alignment);
}

/**
 * Строка чека; текст фискальной строки печатается отдельной строкой после неё.
 * @param {import("../dto/positions/Position.js").Position} row
 * @returns {Record<string, unknown>[]}
 */
function positionJson(row) {
    const items = [lineJson(row)];
    if (row.FiscalString && row.Text) {
        items.push(textLineJson(row.Text, row.TextFont, row.TextAlignment));
    }
    return items;
}

function customerJson(conn) {
    return group(
        ["Info", conn.CustomerInfo],
        ["Vatin", conn.CustomerVatin],
        ["Email", conn.CustomerEmail],
        ["Phone", conn.CustomerPhone],
        ["DateOfBirth", conn.CustomerDateOfBirth],
        ["Citizenship", conn.CustomerCitizenship],
        ["DocumentTypeCode", conn.CustomerDocumentTypeCode],
        ["DocumentData", conn.CustomerDocumentData],
        ["Address", conn.CustomerAddress]
    );
}

function correctionJson(conn) {
    return group(
        ["Type", conn.CorrectionDataType],
        ["Description", conn.CorrectionDataDescription],
        ["Date", serializeDateTime(conn.CorrectionDataDate)],
        ["Number", conn.CorrectionDataNumber]
    );
}

function paymentsJson(conn) {
    return obj(
        ["Cash", conn.Cash],
        ["ElectronicPayment", conn.ElectronicPayment],
        ["AdvancePayment", conn.AdvancePayment],
        ["Credit", conn.Credit],
        ["CashProvision", conn.CashProvision]
    );
}

function electronicPaymentInfoJson(payments) {
    if (!payments || payments.length === 0) {
        return null;
    }
    return payments.map((p) =>
        obj(
            ["Amount", p.amount],
            ["PaymentMethod", p.method],
            ["Identifiers", nullIfEmpty(p.identifiers)],
            ["AdditionalInformation", nullIfEmpty(p.information)]
        )
    );
}

/**
 * Касса и кассир — основа запроса документа (смена, отчёты, денежный ящик). Кассир уходит всегда, даже пустой.
 * @param {import("./SkkmConnector.js").SkkmConnector} conn
 * @returns {Record<string, unknown>}
 */
export function checkBase(conn) {
    return obj(
        ["DeviceName", conn.DeviceName],
        [
            "Cashier",
            obj(
                ["Name", (conn.CashierName ?? "").trim()],
                ["Vatin", (conn.CashierVatin ?? "").trim()]
            ),
        ]
    );
}

/**
 * Чек (`POST check`) и чек коррекции ФФД 1.2 (`POST correction120`). Данные коррекции — если заполнены.
 * @param {import("./SkkmConnector.js").SkkmConnector} conn
 * @param {Array<{amount: number, method: number | null, identifiers: string, information: string}>} electronicPayments
 * @returns {Record<string, unknown>}
 */
export function checkBody(conn, electronicPayments) {
    const positions = [];
    for (const row of conn.Positions) {
        positions.push(...positionJson(row));
    }
    return addFields(
        checkBase(conn),
        ["PaymentType", conn.PaymentType],
        ["TaxVariant", conn.TaxVariant],
        ["CorrectionData", correctionJson(conn)],
        ["Customer", customerJson(conn)],
        ["SaleLocation", conn.SaleLocation],
        ["SaleAddress", conn.SaleAddress],
        ["SenderEmail", conn.SenderEmail],
        ["OperationOnline", conn.IsOperationOnline],
        [
            "IndustryAttribute",
            group(
                ["IdentifierFoiv", conn.IndustryAttributeIdentifierFoiv],
                ["DocumentDate", conn.IndustryAttributeDocumentDate],
                ["DocumentNumber", conn.IndustryAttributeDocumentNumber],
                ["AttributeValue", nullIfEmpty(conn.IndustryAttributeAttributeValue)]
            ),
        ],
        ["UserAttribute", group(["Name", conn.UserAttributeName], ["Value", conn.UserAttributeValue])],
        [
            "OperationalAttribute",
            group(
                ["DateTime", conn.OperationalAttributeDateTime],
                ["OperationId", conn.OperationalAttributeOperationID],
                ["OperationData", conn.OperationalAttributeOperationData]
            ),
        ],
        ["ElectronicPaymentInfo", electronicPaymentInfoJson(electronicPayments)],
        ["Electronically", conn.IsElectronically],
        ["TimeZone", conn.TimeZone],
        ["TextBefore", conn.TextBefore],
        ["TextAfter", conn.TextAfter],
        ["AdditionalAttribute", nullIfEmpty(conn.AdditionalAttribute)],
        ["AgentSign", conn.AgentSign],
        [
            "AgentData",
            group(
                ["PayingAgentOperation", conn.PayingAgentOperation],
                ["PayingAgentPhone", emptyArrayAsNull(conn.PayingAgentPhone)],
                ["ReceivePaymentsOperatorPhone", emptyArrayAsNull(conn.ReceivePaymentsOperatorPhone)],
                ["MoneyTransferOperatorPhone", emptyArrayAsNull(conn.MoneyTransferOperatorPhone)],
                ["MoneyTransferOperatorName", conn.MoneyTransferOperatorName],
                ["MoneyTransferOperatorAddress", nullIfEmpty(conn.MoneyTransferOperatorAddress)],
                ["MoneyTransferOperatorVatin", conn.MoneyTransferOperatorVatin]
            ),
        ],
        [
            "Vendor",
            group(
                ["Name", conn.VendorDataName],
                ["Phones", conn.VendorDataPhones],
                ["Vatin", conn.VendorDataVatin]
            ),
        ],
        ["Payments", paymentsJson(conn)],
        ["Positions", positions]
    );
}

/**
 * Чек коррекции ФФД 1.05 (`POST correction105`): суммы по ставкам вместо позиций.
 * @param {import("./SkkmConnector.js").SkkmConnector} conn
 * @param {string | null} explicitDocId
 * @returns {Record<string, unknown>}
 */
export function correction105Body(conn, explicitDocId) {
    return addFields(
        checkBase(conn),
        ["DocId", explicitDocId],
        ["PaymentType", conn.PaymentType],
        ["TaxVariant", conn.TaxVariant],
        ["Customer", customerJson(conn)],
        ["AdditionalAttribute", nullIfEmpty(conn.AdditionalAttribute)],
        ["CorrectionData", correctionJson(conn)],
        ["Payments", paymentsJson(conn)],
        ["SumTaxNone", conn.SumTaxNone],
        ["SumTax0", conn.SumTax0],
        ["SumTax5", conn.SumTax5],
        ["SumTax7", conn.SumTax7],
        ["SumTax10", conn.SumTax10],
        ["SumTax18", conn.SumTax18],
        ["SumTax20", conn.SumTax20],
        ["SumTax22", conn.SumTax22],
        ["SumTax105", conn.SumTax105],
        ["SumTax107", conn.SumTax107],
        ["SumTax110", conn.SumTax110],
        ["SumTax118", conn.SumTax118],
        ["SumTax120", conn.SumTax120],
        ["SumTax122", conn.SumTax122]
    );
}

/**
 * Слип (`POST slip`): сначала многострочный `Text`, затем нефискальные строки `Positions`. Кассир не передаётся.
 * @param {import("./SkkmConnector.js").SkkmConnector} conn
 * @returns {Record<string, unknown>}
 */
export function slipBody(conn) {
    const lines = [];
    if (conn.Text && conn.Text.length > 0) {
        for (const line of conn.Text.replace(/\r\n/g, "\n").split("\n")) {
            lines.push(textLineJson(line, null, null));
        }
    }
    for (const row of conn.Positions) {
        if (!row.FiscalString) {
            lines.push(lineJson(row));
        }
    }
    return obj(["DeviceName", conn.DeviceName], ["Positions", lines]);
}

/**
 * Внесение / выемка (`POST cashin`, `cashout`).
 * @param {import("./SkkmConnector.js").SkkmConnector} conn
 * @returns {Record<string, unknown>}
 */
export function cashBody(conn) {
    return addFields(checkBase(conn), ["Sum", conn.CashAmount]);
}

/**
 * Тело `RequestKM`. Необязательные поля уходят вместе с обязательными, в том числе `false` и `0`.
 * @param {import("./SkkmConnector.js").SkkmConnector} conn
 * @returns {Record<string, unknown>}
 */
export function requestKmBody(conn) {
    return obj(
        ["DeviceName", conn.DeviceName],
        [
            "RequestKM",
            obj(
                ["Guid", conn.Guid],
                ["NotSendToServer", conn.NotSendToServer],
                ["WaitForResult", conn.WaitForResult],
                ["MarkingCode", conn.MarkingCode],
                ["PlannedStatus", conn.PlannedStatus],
                ["Quantity", conn.Quantity],
                ["MeasureOfQuantity", conn.MeasureOfQuantity],
                ["FractionalQuantityNumerator", conn.FractionalQuantityNumerator],
                ["FractionalQuantityDenominator", conn.FractionalQuantityDenominator]
            ),
        ]
    );
}

/**
 * Коды из `Codes` массивом: делим по запятой и переносам строк, пустые пропускаем.
 * @param {string} codes
 * @returns {string[]}
 */
export function codeList(codes) {
    if (!codes) {
        return [];
    }
    return codes
        .split(/[,\r\n]+/)
        .map((s) => s.trim())
        .filter((s) => s.length > 0);
}
