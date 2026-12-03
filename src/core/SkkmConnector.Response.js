import { AgentType } from "../dto/enums/AgentType.js";
import { CheckTimeZone } from "../dto/enums/CheckTimeZone.js";
import { CheckType } from "../dto/enums/CheckType.js";
import { CorrectionTypes } from "../dto/enums/CorrectionTypes.js";
import { DeviceClass } from "../dto/enums/DeviceClass.js";
import { DeviceType } from "../dto/enums/DeviceType.js";
import { ElectronicPaymentMethod } from "../dto/enums/ElectronicPaymentMethod.js";
import { KmConfirmationType } from "../dto/enums/KmConfirmationType.js";
import { LicenseStatus } from "../dto/enums/LicenseStatus.js";
import { LineStyle } from "../dto/enums/LineStyle.js";
import { LocalModuleStatus } from "../dto/enums/LocalModuleStatus.js";
import { MarkingPlannedStatus } from "../dto/enums/MarkingPlannedStatus.js";
import { MeasureOfQuantity } from "../dto/enums/MeasureOfQuantity.js";
import { QueueTaskStatus } from "../dto/enums/QueueTaskStatus.js";
import { ShiftState } from "../dto/enums/ShiftState.js";
import { SignCalculationObject } from "../dto/enums/SignCalculationObject.js";
import { SignMethodCalculation } from "../dto/enums/SignMethodCalculation.js";
import { TaxSystem } from "../dto/enums/TaxSystem.js";
import { CodeMarkInfo } from "../dto/results/CodeMarkInfo.js";
import { Counter } from "../dto/results/Counter.js";
import { DeviceListResponse } from "../dto/results/DeviceListResponse.js";
import { KktLicense } from "../dto/results/KktLicense.js";
import { ReportFieldDescriptions, lastKeyPart } from "../dto/results/ReportFieldDescriptions.js";
import { ReportValue } from "../dto/results/ReportValue.js";
import { enumName } from "./SkkmConnector.Request.js";

const REPORT_ENUMS = new Map([
    ["shiftstate", ShiftState],
    ["tasktype", CheckType],
    ["paymenttype", CheckType],
    ["senttoprint", QueueTaskStatus],
    ["deviceclass", DeviceClass],
    ["timezone", CheckTimeZone],
    ["driver", DeviceType],
    ["licensestatus", LicenseStatus],
    ["confirmationtype", KmConfirmationType],
    ["plannedstatus", MarkingPlannedStatus],
    ["paymentmethod", ElectronicPaymentMethod],
    ["signcalculationobject", SignCalculationObject],
    ["signmethodcalculation", SignMethodCalculation],
    ["measureofquantity", MeasureOfQuantity],
    ["agentsign", AgentType],
    ["signsubjectcalculationagent", AgentType],
    ["taxvariant", TaxSystem],
    ["taxtype", TaxSystem],
    ["linestyle", LineStyle],
]);

/**
 * Является ли значение обычным JSON-объектом (не массивом и не `null`).
 * @param {unknown} value
 * @returns {value is Record<string, unknown>}
 */
export function isPlainObject(value) {
    return value !== null && typeof value === "object" && !Array.isArray(value);
}

/**
 * Вложенное поле по имени: сначала точное совпадение регистра, затем без учёта регистра.
 * @param {unknown} element
 * @param {string} name
 * @returns {unknown}
 */
export function jsonGet(element, name) {
    if (!isPlainObject(element)) {
        return undefined;
    }
    if (Object.hasOwn(element, name)) {
        return element[name];
    }
    const lower = name.toLowerCase();
    for (const key of Object.keys(element)) {
        if (key.toLowerCase() === lower) {
            return element[key];
        }
    }
    return undefined;
}

/**
 * Поле есть в ответе и не равно `null`.
 * @param {unknown} element
 * @returns {boolean}
 */
export function jsonExists(element) {
    return element !== undefined && element !== null;
}

/**
 * Элементы массива. Не массив — пустой массив.
 * @param {unknown} element
 * @returns {unknown[]}
 */
export function jsonItems(element) {
    return Array.isArray(element) ? element : [];
}

/**
 * Значение текстом: строка как есть, число как в ответе, логическое — `True` / `False`.
 * @param {unknown} element
 * @returns {string}
 */
export function jsonText(element) {
    if (typeof element === "string") {
        return element;
    }
    if (typeof element === "number") {
        return String(element);
    }
    if (element === true) {
        return "True";
    }
    if (element === false) {
        return "False";
    }
    return "";
}

/**
 * Строка из ответа. Нет поля — пустая строка.
 * @param {unknown} element
 * @param {string} name
 * @returns {string}
 */
export function jsonStr(element, name) {
    return jsonText(jsonGet(element, name));
}

/**
 * Число из ответа. Нет поля или не число — 0.
 * @param {unknown} element
 * @param {string} name
 * @returns {number}
 */
export function jsonDec(element, name) {
    const field = jsonGet(element, name);
    if (typeof field === "number") {
        return Number.isFinite(field) ? field : 0;
    }
    const text = jsonText(field).trim();
    if (!/^[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?$/.test(text)) {
        return 0;
    }
    const num = Number(text);
    return Number.isFinite(num) ? num : 0;
}

/**
 * Целое число из ответа. Нет поля или не число — 0.
 * @param {unknown} element
 * @param {string} name
 * @returns {number}
 */
export function jsonInt(element, name) {
    const val = Math.trunc(jsonDec(element, name));
    return val === 0 ? 0 : val;
}

/**
 * Целое (long) из ответа. Нет поля или не число — 0.
 * @param {unknown} element
 * @param {string} name
 * @returns {number}
 */
export function jsonLong(element, name) {
    return jsonInt(element, name);
}

/**
 * Логическое из ответа. Нет поля — `false`.
 * @param {unknown} element
 * @param {string} name
 * @returns {boolean}
 */
export function jsonBool(element, name) {
    return jsonGet(element, name) === true;
}

/**
 * Разбирает строку даты: ISO (`"2026-10-29T10:29:11"`), `"yyyyMMddHHmmss"` или `"dd.MM.yyyy HH:mm:ss"`.
 * Не дата или `0001-01-01` (`DateTime.MinValue`) — `null`.
 * @param {string} text
 * @returns {Date | null}
 */
export function parseDate(text) {
    if (!text || typeof text !== "string") {
        return null;
    }
    const s = text.trim();
    if (s.length === 0 || s.startsWith("0001-01-01")) {
        return null;
    }

    const compact = /^(\d{4})(\d{2})(\d{2})(\d{2})(\d{2})(\d{2})$/.exec(s);
    if (compact) {
        const [, y, m, d, hh, mm, ss] = compact;
        const date = new Date(Number(y), Number(m) - 1, Number(d), Number(hh), Number(mm), Number(ss));
        return Number.isNaN(date.getTime()) ? null : date;
    }

    const ru = /^(\d{2})\.(\d{2})\.(\d{4})(?:\s+(\d{2}):(\d{2})(?::(\d{2}))?)?$/.exec(s);
    if (ru) {
        const [, d, m, y, hh = "0", mm = "0", ss = "0"] = ru;
        const date = new Date(Number(y), Number(m) - 1, Number(d), Number(hh), Number(mm), Number(ss));
        return Number.isNaN(date.getTime()) ? null : date;
    }

    const localIso = /^(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{2}):(\d{2})(?::(\d{2})(?:\.(\d+))?)?)?$/.exec(s);
    if (localIso) {
        const [, y, m, d, hh = "0", mm = "0", ss = "0", frac = "0"] = localIso;
        const ms = Number(frac.slice(0, 3).padEnd(3, "0"));
        const date = new Date(Number(y), Number(m) - 1, Number(d), Number(hh), Number(mm), Number(ss), ms);
        return Number.isNaN(date.getTime()) ? null : date;
    }

    const parsed = new Date(s);
    if (Number.isNaN(parsed.getTime()) || parsed.getFullYear() <= 1) {
        return null;
    }
    return parsed;
}

/**
 * Дата из ответа. Не дата — `null`.
 * @param {unknown} element
 * @param {string} name
 * @returns {Date | null}
 */
export function jsonDate(element, name) {
    return parseDate(jsonStr(element, name));
}

/**
 * Дата из ответа. Нет поля — `null`.
 * @param {unknown} element
 * @param {string} name
 * @returns {Date | null}
 */
export function jsonDateOrNull(element, name) {
    return jsonExists(jsonGet(element, name)) ? jsonDate(element, name) : null;
}

/**
 * Перечисление по целому числу из ответа. Нет поля или не целое число — `null`.
 * @param {unknown} element
 * @param {string} name
 * @returns {number | null}
 */
export function jsonEnum(element, name) {
    const text = jsonStr(element, name).trim();
    if (!/^-?\d+$/.test(text)) {
        return null;
    }
    const num = Number.parseInt(text, 10);
    return Number.isSafeInteger(num) ? num : null;
}

/**
 * Строка из ответа. Нет поля или пустая — `current`.
 * @param {unknown} element
 * @param {string} name
 * @param {string} current
 * @returns {string}
 */
export function jsonStrOr(element, name, current) {
    const value = jsonStr(element, name);
    return value !== "" ? value : current;
}

/**
 * Число из ответа. Нет поля или не больше нуля — `current`.
 * @param {unknown} element
 * @param {string} name
 * @param {number} current
 * @returns {number}
 */
export function jsonIntOr(element, name, current) {
    const value = jsonInt(element, name);
    return value > 0 ? value : current;
}

function formatYyyyMmDd(date) {
    const pad = (n, len = 2) => String(n).padStart(len, "0");
    return `${pad(date.getFullYear(), 4)}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

function formatDdMmYyyyHhMmSs(date) {
    const pad = (n, len = 2) => String(n).padStart(len, "0");
    return (
        `${pad(date.getDate())}.${pad(date.getMonth() + 1)}.${pad(date.getFullYear(), 4)} ` +
        `${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`
    );
}

/**
 * Данные ККТ: `Device` (`GetKktInfo`), `DeviceInfo` / `deviceInfo` (документы, смены).
 */
export function readDevice(out, d) {
    if (!jsonExists(d)) {
        return;
    }
    out.DeviceModel = jsonStr(d, "Model");
    out.DeviceSerialNumber = jsonStr(d, "SerialNumber");
    out.DeviceFirmwareVersion = jsonStr(d, "FirmwareVersion");
    out.DeviceConfigurationVersion = jsonStr(d, "ConfigurationVersion");
    out.DeviceFfdVersion = jsonStr(d, "FfdVersion");
    out.DeviceFnFfdVersion = jsonStr(d, "FnFfdVersion");
    out.DeviceClass = jsonEnum(d, "DeviceClass");
    out.DeviceTimeZone = jsonEnum(d, "TimeZone");
    out.DeviceIsFiscal = jsonBool(d, "IsFiscal");
    out.KktLicenses = jsonItems(jsonGet(d, "KktLicenses")).map(
        (l) =>
            new KktLicense({
                Number: jsonInt(l, "Number"),
                Name: jsonStr(l, "Name"),
                ValidFrom: jsonDate(l, "ValidFrom"),
                ValidUntil: jsonDate(l, "ValidUntil"),
                UnitVersion: jsonStr(l, "UnitVersion"),
                Description: jsonStr(l, "Description"),
                IsActive: jsonBool(l, "IsActive"),
            })
    );

    out.DeviceLineLength = jsonIntOr(d, "LineLength", out.DeviceLineLength);
    out.DeviceLineLengthPixels = jsonIntOr(d, "LineLengthPixels", out.DeviceLineLengthPixels);
}

/**
 * Предупреждения ФН: блок `Warnings` (статус, документ) или `FnWarnings` (результат операции).
 */
export function readWarnings(out, w) {
    if (!jsonExists(w)) {
        return;
    }
    out.FnWarningsIsCriticalError = jsonBool(w, "CriticalError");
    out.FnWarningsIsMemoryOverflow = jsonBool(w, "MemoryOverflow");
    out.FnWarningsIsNeedReplacement = jsonBool(w, "NeedReplacement");
    out.FnWarningsIsOfdTimeout = jsonBool(w, "OfdTimeout");
    out.FnWarningsIsResourceExhausted = jsonBool(w, "ResourceExhausted");
}

/**
 * Очередь непереданных в ОФД документов.
 */
export function readBacklog(out, b) {
    if (!jsonExists(b)) {
        return;
    }
    out.BacklogDocumentsCounter = jsonLong(b, "DocumentsCounter");
    out.BacklogDocumentFirstNumber = jsonLong(b, "DocumentFirstNumber");
    out.BacklogDocumentFirstDateTime = jsonDate(b, "DocumentFirstDateTime");
}

/**
 * Статус ККТ: ответ `GetStatus` и блок `Status` в `GetKktInfo`.
 */
export function readStatus(conn, out, s) {
    conn.ShiftNumber = jsonInt(s, "ShiftNumber");
    conn.CheckNumber = jsonInt(s, "DocNumber");
    out.CheckNumberInShift = jsonInt(s, "DocNumberInShift");
    out.IsShiftOpened = jsonBool(s, "IsShiftOpened");
    out.IsShiftExpired = jsonBool(s, "IsShiftExpired");
    if (out.IsShiftExpired) {
        out.ShiftState = ShiftState.Expired;
    } else if (out.IsShiftOpened) {
        out.ShiftState = ShiftState.Opened;
    } else {
        out.ShiftState = ShiftState.Closed;
    }
    out.CashBalance = jsonDec(s, "CashSum");
    out.TotalSum = jsonDec(s, "TotalSum");
    out.OpenShiftDate = jsonDateOrNull(s, "OpenShiftTime");
    out.ServerTime = jsonDate(s, "ComputerTime");
    out.DeviceTime = jsonDate(s, "DeviceTime");
    out.DeviceLineLength = jsonInt(s, "LineLength");
    out.DeviceLineLengthPixels = jsonInt(s, "LineLengthPixels");
    out.DeviceIsFiscal = jsonBool(s, "IsFiscal");
    out.IsFnPresent = jsonBool(s, "IsFnPresent");
    out.IsFnError = jsonBool(s, "IsFnError");
    out.IsIsmDisconnected = jsonBool(s, "IsIsmDisconnected");
    out.IsOfdDisconnected = jsonBool(s, "IsOfdDisconnected");
    out.IsDrawerOpened = jsonBool(s, "IsDrawerOpened");
    out.IsCheckPaperPresent = jsonBool(s, "IsCheckPaperPresent");
    out.IsControlPaperPresent = jsonBool(s, "IsControlPaperPresent");
    out.ErrorCodeDescription = jsonStr(s, "ErrorCodeDescription");
    if (jsonExists(jsonGet(s, "ErrorCode"))) {
        out.ErrorCode = jsonInt(s, "ErrorCode");
    }
    out.LicenseStatus = jsonEnum(s, "LicenseStatus");
    readWarnings(out, jsonGet(s, "Warnings"));
    readBacklog(out, jsonGet(s, "Backlog"));
}

/**
 * `GetKktInfo`: версия сервера, статус, ККТ, ФН, драйвер.
 */
export function readKktInfo(conn, out, r) {
    out.ServerVersion = jsonStr(r, "ServerVersion");
    if (jsonExists(jsonGet(r, "Status"))) {
        readStatus(conn, out, jsonGet(r, "Status"));
    }
    readDevice(out, jsonGet(r, "Device"));

    const fn = jsonGet(r, "Fn");
    out.FnSerialNumber = jsonStr(fn, "SerialNumber");
    out.RnNumber = jsonStr(fn, "RnNumber");
    out.FnFnsUrl = jsonStr(fn, "FnsUrl");
    const validityDate = jsonDate(fn, "ValidityDate");
    if (validityDate !== null) {
        out.FnValidityDate = formatYyyyMmDd(validityDate);
    }
    out.OrganizationInfo = jsonStr(fn, "OrganizationName");
    out.FnVatin = jsonStr(fn, "Vatin");
    out.FnOfdName = jsonStr(jsonGet(fn, "Ofd"), "Name");
    out.FnOfdVatin = jsonStr(jsonGet(fn, "Ofd"), "Vatin");
    out.FnSaleAddress = jsonStr(fn, "SaleAddress");
    out.FnSaleLocation = jsonStr(fn, "SaleLocation");

    const driver = jsonGet(r, "Driver");
    out.DriverType = jsonStr(driver, "Type");
    out.DriverVersion = jsonStr(driver, "Version");
    out.DriverVendor = jsonStr(driver, "Vendor");
}

/**
 * Выходные параметры смены и отчёта: `outputParameters` (результат операции), `OutputParameters` (документ).
 */
export function readOutputParameters(conn, out, o) {
    if (!jsonExists(o)) {
        return;
    }
    out.ShiftState = jsonEnum(o, "ShiftState") ?? out.ShiftState;
    conn.ShiftNumber = jsonIntOr(o, "ShiftNumber", conn.ShiftNumber);
    conn.CheckNumber = jsonIntOr(o, "CheckNumber", conn.CheckNumber);
    out.LastCheckNumber = jsonIntOr(o, "CheckNumber", out.LastCheckNumber);
    out.NumberOfChecks = jsonIntOr(o, "NumberOfChecks", out.NumberOfChecks);
    out.NumberOfDocuments = jsonIntOr(o, "NumberOfDocuments", out.NumberOfDocuments);
    out.DocumentsCounter = jsonInt(o, "DocumentsCounter");
    out.DateTime = jsonDateOrNull(o, "DateTime");
    out.ShiftClosingCheckNumber = jsonIntOr(o, "ShiftClosingCheckNumber", out.ShiftClosingCheckNumber);
    out.ResourcesFn = jsonIntOr(o, "ResourcesFn", out.ResourcesFn);
    out.FnValidityDate = jsonStrOr(o, "FnValidityDate", out.FnValidityDate);
    out.CashBalance = jsonDec(o, "CashBalance");
    readBacklog(out, jsonGet(o, "Backlog"));
    if (jsonExists(jsonGet(o, "FnWarnings"))) {
        readWarnings(out, jsonGet(o, "FnWarnings"));
    } else {
        readWarnings(out, jsonGet(o, "Warnings"));
    }
}

/**
 * Шапка документа: организация, РНМ, сайт ФНС, ОФД.
 */
export function readHeader(out, h) {
    out.OrganizationInfo = jsonStr(h, "OrganizationInfo");
    out.FnVatin = jsonStr(h, "Vatin");
    out.RnNumber = jsonStr(h, "RnNumber");
    out.FnFnsUrl = jsonStr(h, "FnsUrl");
    out.FnOfdName = jsonStr(h, "OfdOrganizationName");
    out.FnOfdVatin = jsonStr(h, "OfdVatin");
}

function addCounter(rows, operation, data, correction) {
    if (!jsonExists(data) && !jsonExists(correction)) {
        return;
    }
    let discount = jsonGet(data, "Discount");
    if (jsonExists(jsonGet(correction, "Discount"))) {
        discount = jsonGet(correction, "Discount");
    }
    let adding = jsonGet(data, "Adding");
    if (jsonExists(jsonGet(correction, "Adding"))) {
        adding = jsonGet(correction, "Adding");
    }
    const payments = jsonGet(data, "Payments");
    rows.push(
        new Counter({
            Operation: operation,
            Count: jsonInt(data, "Count"),
            Sum: jsonDec(data, "Sum"),
            SalesCorrectionCount: jsonInt(correction, "Count"),
            SalesCorrectionSum: jsonDec(correction, "Sum"),
            Cash: jsonDec(payments, "Cash"),
            Electronically: jsonDec(payments, "Electronically"),
            Prepaid: jsonDec(payments, "Prepaid"),
            Credit: jsonDec(payments, "Credit"),
            Barter: jsonDec(payments, "Barter"),
            DiscountSum: jsonDec(discount, "Sum"),
            DiscountCount: jsonInt(discount, "Count"),
            AddingSum: jsonDec(adding, "Sum"),
            AddingCount: jsonInt(adding, "Count"),
        })
    );
}

/**
 * Таблица `Counter`: строка — на каждую операцию, которую прислал сервер.
 * @param {unknown} c
 * @returns {Counter[]}
 */
export function readCounters(c) {
    const rows = [];
    addCounter(rows, "Приход", jsonGet(c, "Sales"), jsonGet(c, "SalesCorrection"));
    addCounter(rows, "Возврат прихода", jsonGet(c, "SalesReturn"), jsonGet(c, "SalesReturnCorrection"));
    addCounter(rows, "Расход", jsonGet(c, "Purchases"), jsonGet(c, "PurchasesCorrection"));
    addCounter(rows, "Возврат расхода", jsonGet(c, "PurchasesReturn"), jsonGet(c, "PurchasesReturnCorrection"));
    return rows;
}

/**
 * Внесения и выемки за смену: `ShiftIncome` и `ShiftOutcome`.
 */
export function readShiftIncomeOutcome(out, t) {
    out.ShiftIncomeSum = jsonDec(jsonGet(t, "ShiftIncome"), "Sum");
    out.ShiftIncomeCount = jsonInt(jsonGet(t, "ShiftIncome"), "Count");
    out.ShiftOutcomeSum = jsonDec(jsonGet(t, "ShiftOutcome"), "Sum");
    out.ShiftOutcomeCount = jsonInt(jsonGet(t, "ShiftOutcome"), "Count");
}

/**
 * Итоги смены: счётчики, внесения, выемки (`GetTotals`, документ смены).
 */
export function readShiftTotal(out, t) {
    out.Counter = readCounters(jsonGet(t, "Counters"));
    readShiftIncomeOutcome(out, t);
}

function pay(payments, stored, request) {
    if (jsonExists(jsonGet(payments, stored))) {
        return jsonDec(payments, stored);
    }
    return jsonDec(payments, request);
}

function taxSum(d, name, current) {
    if (jsonExists(jsonGet(d, name))) {
        return jsonDec(d, name);
    }
    return current;
}

/**
 * Документ: чек, отчёт, внесение, слип и т. д. (GET документа, POST cashin / cashout / cash/open / slip).
 */
export function readDocument(conn, out, d) {
    out.ServerTime = jsonDate(d, "Date");
    out.FiscalDatetime = jsonDate(d, "FiscalDate");
    readOutputParameters(conn, out, jsonGet(d, "OutputParameters"));

    conn.DocId = jsonStr(d, "DocId");
    out.FiscalSign = jsonStr(d, "FiscalSign");
    out.FnSerialNumber = jsonStr(d, "Fn");
    out.TaskType = jsonEnum(d, "TaskType");
    out.PoolId = jsonStr(d, "PoolId");
    out.ResultCode = jsonInt(d, "ResultCode");
    out.ResultDescription = jsonStr(d, "ResultDescription");
    conn.IsProcessed = jsonBool(d, "IsProcessed");
    out.FnFFDVersion = jsonStr(d, "FfdVersion");
    out.DrawerNumber = jsonInt(d, "DrawerNumber");
    out.ServerVersion = jsonStr(d, "ServerVersion");
    out.FnSaleAddress = jsonStr(d, "SaleAddress");
    out.FnSaleLocation = jsonStr(d, "SaleLocation");
    readHeader(out, jsonGet(d, "DocumentHeader"));
    readDevice(out, jsonGet(d, "DeviceInfo"));
    readShiftTotal(out, jsonGet(d, "ShiftTotal"));

    const correction = jsonGet(d, "CorrectionData");
    if (jsonExists(correction)) {
        conn.CorrectionDataType = jsonEnum(correction, "Type");
        conn.CorrectionDataDescription = jsonStr(correction, "Description");
        conn.CorrectionDataDate = jsonDateOrNull(correction, "Date");
        conn.CorrectionDataNumber = jsonStr(correction, "Number");
    }

    conn.ShiftNumber = jsonIntOr(d, "ShiftNumber", conn.ShiftNumber);
    conn.CheckNumber = jsonIntOr(d, "DocNumber", conn.CheckNumber);
    out.CheckNumberInShift = jsonIntOr(d, "DocNumberInShift", out.CheckNumberInShift);
    if (jsonExists(jsonGet(d, "CashSum"))) {
        out.CashBalance = jsonDec(d, "CashSum");
    }

    if (jsonExists(jsonGet(d, "DeviceName"))) {
        conn.DeviceName = jsonStr(d, "DeviceName");
    }
    if (jsonExists(jsonGet(d, "TerminalId"))) {
        conn.TerminalId = jsonStr(d, "TerminalId");
    }
    if (jsonExists(jsonGet(d, "CashierName"))) {
        conn.CashierName = jsonStr(d, "CashierName");
    } else if (jsonExists(jsonGet(jsonGet(d, "DocumentHeader"), "Cashier"))) {
        conn.CashierName = jsonStr(jsonGet(d, "DocumentHeader"), "Cashier");
    }
    if (jsonExists(jsonGet(d, "CashierVatin"))) {
        conn.CashierVatin = jsonStr(d, "CashierVatin");
    }
    if (jsonExists(jsonGet(d, "Electronically"))) {
        conn.IsElectronically = jsonBool(d, "Electronically");
    }
    conn.TaxVariant = jsonEnum(d, "TaxType") ?? jsonEnum(d, "TaxVariant") ?? conn.TaxVariant;

    const payments = jsonGet(d, "Payments");
    if (jsonExists(payments)) {
        conn.Cash = pay(payments, "Cash", "Cash");
        conn.ElectronicPayment = pay(payments, "Electronic", "ElectronicPayment");
        conn.AdvancePayment = pay(payments, "PrePaid", "AdvancePayment");
        conn.Credit = pay(payments, "Credit", "Credit");
        conn.CashProvision = pay(payments, "Barter", "CashProvision");
    }

    conn.SumTaxNone = taxSum(d, "TaxSumNone", conn.SumTaxNone);
    conn.SumTax0 = taxSum(d, "TaxSum0", conn.SumTax0);
    conn.SumTax5 = taxSum(d, "TaxSum5", conn.SumTax5);
    conn.SumTax7 = taxSum(d, "TaxSum7", conn.SumTax7);
    conn.SumTax10 = taxSum(d, "TaxSum10", conn.SumTax10);
    conn.SumTax18 = taxSum(d, "TaxSum18", conn.SumTax18);
    conn.SumTax20 = taxSum(d, "TaxSum20", conn.SumTax20);
    conn.SumTax22 = taxSum(d, "TaxSum22", conn.SumTax22);
    conn.SumTax105 = taxSum(d, "TaxSum105", conn.SumTax105);
    conn.SumTax107 = taxSum(d, "TaxSum107", conn.SumTax107);
    conn.SumTax110 = taxSum(d, "TaxSum110", conn.SumTax110);
    conn.SumTax118 = taxSum(d, "TaxSum118", conn.SumTax118);
    conn.SumTax120 = taxSum(d, "TaxSum120", conn.SumTax120);
    conn.SumTax122 = taxSum(d, "TaxSum122", conn.SumTax122);
}

/**
 * Документ внесения или выемки: общие поля документа и фактическая сумма операции (`Sum`) — в `CashAmount`.
 */
export function readCashDocument(conn, out, d) {
    readDocument(conn, out, d);
    conn.CashAmount = jsonDec(d, "Sum");
}

/**
 * Общие поля результата операции: открытие и закрытие смены, отчёты, чеки.
 */
export function readOperationResult(conn, out, r) {
    conn.DocId = jsonStr(r, "docId");
    conn.ShiftNumber = jsonInt(r, "shiftNumber");
    out.FnSerialNumber = jsonStr(r, "fnNumber");
    out.RnNumber = jsonStr(r, "rnNumber");
    out.FnFnsUrl = jsonStr(r, "fnsUrl");
    out.ServerTime = jsonDate(r, "datetime");
    out.FiscalDatetime = jsonDate(r, "fiscalDatetime");
}

/**
 * Результат чека и чеков коррекции.
 */
export function readFiscalResult(conn, out, r) {
    readOperationResult(conn, out, r);
    out.FiscalSign = jsonStr(r, "fiscalSign");
    conn.CheckNumber = jsonInt(r, "fiscalNumber");
}

/**
 * Открытие смены.
 */
export function readOpenShift(conn, out, r) {
    readOperationResult(conn, out, r);
    readDevice(out, jsonGet(r, "deviceInfo"));
}

/**
 * X-отчёт и отчёт о расчётах.
 */
export function readReport(conn, out, r) {
    readOperationResult(conn, out, r);
    readOutputParameters(conn, out, jsonGet(r, "outputParameters"));
}

/**
 * Z-отчёт.
 */
export function readCloseShift(conn, out, r) {
    readOperationResult(conn, out, r);
    out.Counter = readCounters(jsonGet(jsonGet(r, "overallTotals"), "Counters"));
    readShiftIncomeOutcome(out, jsonGet(r, "shiftTotal"));
    readDevice(out, jsonGet(r, "deviceInfo"));
}

/**
 * Статус задания (`GetTaskStatus`).
 */
export function readTaskStatus(conn, out, r) {
    out.DateTime = jsonDate(r, "Date");
    out.SentToPrint = jsonEnum(r, "SentToPrint");
    out.NumberInQueue = jsonInt(r, "NumberInQueue");
    out.QueueSize = jsonInt(r, "QueueSize");
    out.TaskType = jsonEnum(r, "TaskType");
    out.PoolId = jsonStr(r, "PoolId");
    out.ResultCode = jsonInt(r, "ResultCode");
    out.ResultDescription = jsonStr(r, "ResultDescription");
    const header = jsonGet(r, "DocumentHeader");
    readHeader(out, header);
    out.DeviceSerialNumber = jsonStr(header, "SerialNumber");
    out.FnSerialNumber = jsonStr(header, "Fn");
    out.FiscalSign = jsonStrOr(r, "FiscalSign", out.FiscalSign);
    conn.CheckNumber = jsonIntOr(r, "DocNumber", conn.CheckNumber);
    conn.ShiftNumber = jsonIntOr(r, "ShiftNumber", conn.ShiftNumber);
    conn.DocId = jsonStrOr(r, "DocId", conn.DocId);
    conn.DeviceName = jsonStrOr(r, "DeviceName", conn.DeviceName);
    if (jsonExists(jsonGet(header, "Cashier"))) {
        conn.CashierName = jsonStr(header, "Cashier");
    }
}

/**
 * Очередь: в `ReportValues` только девять полей статуса с описанием.
 */
export function readQueueTask(conn, out, r) {
    conn.DocId = jsonStrOr(r, "DocId", conn.DocId);
    out.NumberInQueue = jsonInt(r, "NumberInQueue");
    out.ResultCode = jsonInt(r, "ResultCode");
    out.ResultDescription = jsonStr(r, "ResultDescription");
    out.FiscalSign = jsonStrOr(r, "FiscalSign", out.FiscalSign);
    const date = jsonDate(r, "Date");
    out.ReportValues = [
        new ReportValue({ Key: "DocId", Value: jsonStr(r, "DocId"), Description: "Идентификатор документа" }),
        new ReportValue({ Key: "DocState", Value: jsonText(jsonGet(r, "DocState")), Description: "Код состояния документа" }),
        new ReportValue({ Key: "QueueState", Value: jsonText(jsonGet(r, "QueueState")), Description: "Код состояния очереди" }),
        new ReportValue({
            Key: "NumberInQueue",
            Value: jsonText(jsonGet(r, "NumberInQueue")),
            Description: "Позиция задания в очереди на момент запроса",
        }),
        new ReportValue({ Key: "ResultCode", Value: jsonText(jsonGet(r, "ResultCode")), Description: "Код результата" }),
        new ReportValue({ Key: "ResultDescription", Value: jsonStr(r, "ResultDescription"), Description: "Описание результата" }),
        new ReportValue({
            Key: "Date",
            Value: date === null ? jsonStr(r, "Date") : formatDdMmYyyyHhMmSs(date),
            Description: "Дата и время последнего изменения статуса задачи",
        }),
        new ReportValue({ Key: "FiscalSign", Value: jsonStr(r, "FiscalSign"), Description: "Фискальный признак документа" }),
        new ReportValue({
            Key: "PrintStatusDescription",
            Value: jsonStr(r, "PrintStatusDescription"),
            Description: "Описание текущего этапа обработки задания",
        }),
    ];
}

/**
 * Ответ `RequestKM`.
 */
export function readRequestKm(out, r) {
    out.IsmConnected = jsonBool(r, "ISMConnected");
    out.FormatChecking = jsonBool(r, "FormatChecking");
    out.Checking = jsonBool(r, "Checking");
    out.CheckingResult = jsonBool(r, "CheckingResult");
    if (jsonExists(jsonGet(r, "Code"))) {
        out.ErrorCode = jsonInt(r, "Code");
    }
    if (jsonExists(jsonGet(r, "Description"))) {
        out.ErrorDescription = jsonStr(r, "Description");
    }
}

function optionalInt(e, name) {
    const val = jsonGet(e, name);
    if (typeof val !== "number" || !Number.isFinite(val)) {
        return null;
    }
    const num = Math.trunc(val);
    return num === 0 ? 0 : num;
}

function optionalBool(e, name) {
    const val = jsonGet(e, name);
    if (val === true) {
        return true;
    }
    if (val === false) {
        return false;
    }
    return null;
}

function rawValue(e, name) {
    const val = jsonGet(e, name);
    if (isPlainObject(val) || Array.isArray(val)) {
        return JSON.stringify(val);
    }
    return jsonText(val);
}

function groupId(item) {
    const text = jsonText(item).trim();
    if (!/^-?\d+$/.test(text)) {
        return 0;
    }
    const id = Number.parseInt(text, 10);
    return Number.isSafeInteger(id) ? id : 0;
}

function readCodeMark(e) {
    return new CodeMarkInfo({
        Cis: jsonStr(e, "cis"),
        DataMatrix: jsonStr(e, "dataMatrix"),
        Valid: jsonBool(e, "valid"),
        PrintView: jsonStr(e, "printView"),
        GroupIds: jsonItems(jsonGet(e, "groupIds")).map(groupId),
        Verified: jsonBool(e, "verified"),
        Realizable: jsonBool(e, "realizable"),
        Utilised: jsonBool(e, "utilised"),
        Found: jsonBool(e, "found"),
        ExpireDate: jsonStr(e, "expireDate"),
        VariableExpirations: rawValue(e, "variableExpirations"),
        ProductionDate: jsonStr(e, "productionDate"),
        ProductWeight: optionalInt(e, "productWeight"),
        PrVetDocument: jsonStr(e, "prVetDocument"),
        IsOwner: optionalBool(e, "isOwner"),
        ErrorCode: optionalInt(e, "errorCode"),
        ServiceCode: jsonStr(e, "code"),
        Message: jsonStr(e, "message"),
        IsTracking: jsonBool(e, "isTracking"),
        Sold: jsonBool(e, "sold"),
        Gtin: jsonStr(e, "gtin"),
        PackageType: jsonStr(e, "packageType"),
        Parent: jsonStr(e, "parent"),
        ProducerInn: jsonStr(e, "producerInn"),
        Mrp: optionalInt(e, "mrp"),
        GrayZone: jsonBool(e, "grayZone"),
        Smp: optionalInt(e, "smp"),
        IsBlocked: jsonBool(e, "isBlocked"),
        IsGreyGtin: jsonBool(e, "isGreyGtin"),
        Ogvs: jsonItems(jsonGet(e, "ogvs")).map((item) => jsonText(item)),
        InnerUnitCount: optionalInt(e, "innerUnitCount"),
        SoldUnitCount: optionalInt(e, "soldUnitCount"),
        ProductionSerialNumber: jsonStr(e, "productionSerialNumber"),
        ProductionBatchNumber: jsonStr(e, "productionBatchNumber"),
        FactorySerialNumber: jsonStr(e, "factorySerialNumber"),
        PackageQuantity: optionalInt(e, "packageQuantity"),
        EliminationState: optionalInt(e, "eliminationState"),
    });
}

/**
 * Ответ `GetProcessingKMResult`.
 */
export function readProcessingKm(conn, out, r) {
    conn.Guid = jsonStrOr(r, "Guid", conn.Guid);
    out.KmResult = jsonBool(r, "Result");
    out.ResultCode = jsonInt(r, "ResultCode");
    out.StatusInfo = optionalInt(r, "StatusInfo");
    out.HandleCode = jsonInt(r, "HandleCode");
    out.RequestStatus = jsonInt(r, "RequestStatus");
    const codeMark = jsonGet(r, "CodeMarkInfo");
    if (isPlainObject(codeMark)) {
        out.CodeMarkInfo = readCodeMark(codeMark);
    }
}

/**
 * Ответ `VerifyMarking`, `VerifyMarkingTsPiot` и `VerifyMarkingLmcz`.
 */
export function readMarkingVerify(out, r) {
    out.MarkingAnswerCode = jsonInt(r, "code");
    out.MarkingDescription = jsonStr(r, "description");
    out.ReqId = jsonStr(r, "reqId");
    out.ReqTimestamp = jsonLong(r, "reqTimestamp");
    out.MarkingModuleStatus = jsonEnum(r, "status");
    out.RequiresDownload = jsonBool(r, "requiresDownload");
    out.MarkingLastUpdate = jsonLong(r, "lastUpdate");
    out.MarkingLastSync = jsonLong(r, "lastSync");
    out.IsCheckedOffline = jsonBool(r, "isCheckedOffline");
    out.MarkingModuleVersion = jsonStr(r, "version");
    out.MarkingModuleId = jsonStr(r, "inst");
    out.MarkingServiceUrl = jsonStr(r, "serviceUrl");
    out.MarkingCodes = jsonItems(jsonGet(r, "codes"))
        .filter(isPlainObject)
        .map(readCodeMark);
}

/**
 * Список ККТ (`GetDeviceList`).
 */
export function readDeviceList(out, r) {
    out.DeviceList = jsonItems(r).map(
        (d) =>
            new DeviceListResponse({
                DeviceName: jsonStr(d, "DeviceName"),
                Driver: jsonEnum(d, "Driver") ?? 0,
                Pool: jsonStr(d, "Pool"),
                DeviceStatusDescription: jsonStr(d, "DeviceStatusDescription"),
            })
    );
}

function childKey(key, part) {
    return key.length === 0 ? part : `${key} ${part}`;
}

function enumText(key, value) {
    const text = jsonText(value);
    if (typeof value !== "number" || !Number.isInteger(value)) {
        return text;
    }
    const enumObj = REPORT_ENUMS.get(lastKeyPart(key).toLowerCase());
    if (!enumObj) {
        return text;
    }
    return enumName(enumObj, value) ?? text;
}

function addReportValues(rows, key, value) {
    if (value === undefined) {
        return;
    }
    if (isPlainObject(value)) {
        for (const [propName, propValue] of Object.entries(value)) {
            addReportValues(rows, childKey(key, propName), propValue);
        }
    } else if (Array.isArray(value)) {
        for (let index = 0; index < value.length; index++) {
            addReportValues(rows, childKey(key, `[${index}]`), value[index]);
        }
    } else if (key.length > 0) {
        rows.push(
            new ReportValue({
                Key: key,
                Value: enumText(key, value),
                Description: ReportFieldDescriptions.ForKey(key),
            })
        );
    }
}

/**
 * Таблица `ReportValues`: поле `Result`, развёрнутое в строки «ключ — значение — описание».
 * @param {unknown} result
 * @returns {ReportValue[]}
 */
export function toReportValues(result) {
    const rows = [];
    addReportValues(rows, "", result);
    return rows;
}

/**
 * Список чеков: строка «Чек N», затем поля чека.
 */
export function readCheckList(out, r) {
    const rows = [];
    let number = 1;
    for (const check of jsonItems(r)) {
        rows.push(new ReportValue({ Key: `Чек ${number++}` }));
        if (isPlainObject(check)) {
            for (const [fieldName, fieldValue] of Object.entries(check)) {
                rows.push(
                    new ReportValue({
                        Key: fieldName,
                        Value: enumText(fieldName, fieldValue),
                        Description: ReportFieldDescriptions.ForKey(fieldName),
                    })
                );
            }
        }
    }
    out.ReportValues = rows;
}
