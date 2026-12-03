import { BarcodeType } from "../dto/enums/BarcodeType.js";
import { CheckType } from "../dto/enums/CheckType.js";
import { KmConfirmationType } from "../dto/enums/KmConfirmationType.js";
import { LineStyle } from "../dto/enums/LineStyle.js";
import { MarkingPlannedStatus } from "../dto/enums/MarkingPlannedStatus.js";
import { MeasureOfQuantity } from "../dto/enums/MeasureOfQuantity.js";
import { PictureAlignment } from "../dto/enums/PictureAlignment.js";
import { PrintAlignment } from "../dto/enums/PrintAlignment.js";
import { PrintFont } from "../dto/enums/PrintFont.js";
import { TaxSystem } from "../dto/enums/TaxSystem.js";
import { PositionTable } from "../dto/positions/Position.js";
import { DeviceListResponse } from "../dto/results/DeviceListResponse.js";
import {
    cashBody,
    checkBase,
    checkBody,
    codeList,
    correction105Body,
    obj,
    requestKmBody,
    slipBody,
} from "./SkkmConnector.Request.js";
import {
    jsonDec,
    jsonEnum,
    jsonExists,
    jsonGet,
    jsonInt,
    jsonIntOr,
    jsonItems,
    jsonStr,
    jsonText,
    readBacklog,
    readCashDocument,
    readCheckList,
    readCloseShift,
    readCounters,
    readDeviceList,
    readDocument,
    readFiscalResult,
    readKktInfo,
    readMarkingVerify,
    readOpenShift,
    readProcessingKm,
    readQueueTask,
    readReport,
    readRequestKm,
    readShiftTotal,
    readStatus,
    readTaskStatus,
    toReportValues,
} from "./SkkmConnector.Response.js";
import { formatQueryDate, newGuid, sendHttp } from "./SkkmConnector.Transport.js";

function createEmptyOutput() {
    return {
        ErrorCode: 0,
        ErrorDescription: "",
        ReportValues: [],
        Counter: [],
        DeviceList: [],
        KktLicenses: [],
        FiscalSign: "",
        FiscalDatetime: null,
        ShiftState: null,
        LastCheckNumber: 0,
        CheckNumberInShift: 0,
        NumberOfChecks: 0,
        NumberOfDocuments: 0,
        DocumentsCounter: 0,
        ShiftClosingCheckNumber: 0,
        CashBalance: 0,
        NonZeroSum: 0,
        ShiftIncomeSum: 0,
        ShiftIncomeCount: 0,
        ShiftOutcomeSum: 0,
        ShiftOutcomeCount: 0,
        DrawerNumber: 0,
        FnFFDVersion: "",
        TaskType: null,
        PoolId: "",
        ResultCode: 0,
        ResultDescription: "",
        SentToPrint: null,
        NumberInQueue: 0,
        QueueSize: 0,
        DateTime: null,
        FnSerialNumber: "",
        RnNumber: "",
        FnFnsUrl: "",
        FnValidityDate: "",
        ResourcesFn: 0,
        OrganizationInfo: "",
        FnVatin: "",
        FnOfdName: "",
        FnOfdVatin: "",
        FnSaleAddress: "",
        FnSaleLocation: "",
        FnWarningsIsCriticalError: false,
        FnWarningsIsMemoryOverflow: false,
        FnWarningsIsNeedReplacement: false,
        FnWarningsIsOfdTimeout: false,
        FnWarningsIsResourceExhausted: false,
        BacklogDocumentsCounter: 0,
        BacklogDocumentFirstNumber: 0,
        BacklogDocumentFirstDateTime: null,
        IsFnPresent: false,
        IsFnError: false,
        IsIsmDisconnected: false,
        IsOfdDisconnected: false,
        IsShiftOpened: false,
        IsShiftExpired: false,
        IsDrawerOpened: false,
        IsCheckPaperPresent: false,
        IsControlPaperPresent: false,
        TotalSum: 0,
        OpenShiftDate: null,
        ServerTime: null,
        DeviceTime: null,
        ErrorCodeDescription: "",
        LicenseStatus: null,
        DeviceModel: "",
        DeviceSerialNumber: "",
        DeviceFirmwareVersion: "",
        DeviceConfigurationVersion: "",
        DeviceFfdVersion: "",
        DeviceFnFfdVersion: "",
        DeviceClass: null,
        DeviceTimeZone: null,
        DeviceIsFiscal: false,
        DeviceLineLength: 0,
        DeviceLineLengthPixels: 0,
        DriverType: "",
        DriverVersion: "",
        DriverVendor: "",
        ServerVersion: "",
        Product: "",
        IsmConnected: false,
        FormatChecking: false,
        Checking: false,
        CheckingResult: false,
        KmResult: false,
        StatusInfo: null,
        HandleCode: 0,
        RequestStatus: 0,
        CodeMarkInfo: null,
        MarkingAnswerCode: 0,
        MarkingDescription: "",
        ReqId: "",
        ReqTimestamp: 0,
        MarkingModuleStatus: null,
        RequiresDownload: false,
        MarkingLastUpdate: 0,
        MarkingLastSync: 0,
        IsCheckedOffline: false,
        MarkingModuleVersion: "",
        MarkingModuleId: "",
        MarkingServiceUrl: "",
        MarkingCodes: [],
    };
}

/**
 * Коннектор Сервера ККМ. Один экземпляр — одна сессия.
 */
export class SkkmConnector {
    #callController = null;
    #disposed = false;
    #ok = false;
    #docId = "";
    #docIdFromResponse = false;
    #positions = new PositionTable();
    /** @type {Array<{amount: number, method: number | null, identifiers: string, information: string}>} */
    #electronicPayments = [];
    #out = createEmptyOutput();

    // ── Подключение и сессия ──

    /**
     * Адрес сервера ККМ в виде `хост:порт` (например, `"localhost:4398"`).
     * Порт можно опустить — тогда используется `4398`. Можно менять между запросами.
     * @type {string}
     */
    Address = "localhost:4398";

    /**
     * Токен авторизации (заголовок `api_key`). Можно менять между запросами.
     * @type {string}
     */
    Token = "";

    /**
     * Идентификатор терминала.
     * @type {string}
     */
    TerminalId = "";

    /**
     * Имя устройства.
     * @type {string}
     */
    DeviceName = "";

    /**
     * Имя пула устройств.
     * @type {string}
     */
    Pool = "";

    /**
     * Имя (ФИО) кассира. Сохраняется между запросами: `Clear` и `NewCheck` его не сбрасывают.
     * @type {string}
     */
    CashierName = "";

    /**
     * ИНН кассира (при наличии). Сохраняется между запросами: `Clear` и `NewCheck` его не сбрасывают.
     * @type {string}
     */
    CashierVatin = "";

    // ── Входные свойства ──

    /**
     * Начало периода отбора. Не задано (`null`) — параметр `from` в список не уходит.
     * @type {Date | string | null}
     */
    FromDate = null;

    /**
     * Конец периода отбора. Не задано (`null`) — параметр `to` в список не уходит.
     * @type {Date | string | null}
     */
    ToDate = null;

    /**
     * Сумма внесения/выемки. Вход и выход: после `CashIn`, `CashOut`, `GetCashIn`, `GetCashOut` —
     * фактическая сумма операции из ответа (поле `Sum`), после `GetOverall` — наличные в денежном ящике.
     * @type {number}
     */
    CashAmount = 0;

    /**
     * Текст нефискального документа.
     * @type {string}
     */
    Text = "";

    /**
     * Тип чека / задания. Сохраняется между чеками: `Clear` и `NewCheck` его не сбрасывают.
     * @type {number}
     */
    PaymentType = CheckType.Sale;

    /**
     * Система налогообложения. Сохраняется между чеками: `Clear` и `NewCheck` его не сбрасывают.
     * @type {number}
     */
    TaxVariant = TaxSystem.Osn;

    /**
     * Часовая зона.
     * @type {number | null}
     */
    TimeZone = null;

    /**
     * Чек только в электронном виде (без печати на бумаге).
     * @type {boolean}
     */
    IsElectronically = false;

    /**
     * Текст для печати перед товарной частью.
     * @type {string}
     */
    TextBefore = "";

    /**
     * Текст для печати после товарной части чека.
     * @type {string}
     */
    TextAfter = "";

    /**
     * Место проведения расчётов.
     * @type {string}
     */
    SaleLocation = "";

    /**
     * Адрес проведения расчётов.
     * @type {string}
     */
    SaleAddress = "";

    /**
     * Адрес электронной почты отправителя чека.
     * @type {string}
     */
    SenderEmail = "";

    /**
     * Признак применения ККТ при осуществлении расчёта в безналичном порядке в сети «Интернет».
     * @type {boolean}
     */
    IsOperationOnline = false;

    /**
     * Дополнительный реквизит чека (БСО), тег 1192.
     * @type {string}
     */
    AdditionalAttribute = "";

    /** Идентификатор ФОИВ отраслевого реквизита чека. @type {string} */
    IndustryAttributeIdentifierFoiv = "";

    /** Дата документа-основания отраслевого реквизита чека. @type {string} */
    IndustryAttributeDocumentDate = "";

    /** Номер документа-основания отраслевого реквизита чека. @type {string} */
    IndustryAttributeDocumentNumber = "";

    /** Значение отраслевого реквизита чека. @type {string} */
    IndustryAttributeAttributeValue = "";

    /** Наименование дополнительного реквизита пользователя. @type {string} */
    UserAttributeName = "";

    /** Значение дополнительного реквизита пользователя. @type {string} */
    UserAttributeValue = "";

    /** Дата и время операции операционного реквизита чека. @type {string} */
    OperationalAttributeDateTime = "";

    /** Идентификатор операции операционного реквизита чека. @type {number | null} */
    OperationalAttributeOperationID = null;

    /** Данные операции операционного реквизита чека. @type {string} */
    OperationalAttributeOperationData = "";

    /** Признак агента. @type {number | null} */
    AgentSign = null;

    /** Операция платёжного агента. @type {string} */
    PayingAgentOperation = "";

    /** Телефон(ы) платёжного агента. @type {string[] | null} */
    PayingAgentPhone = null;

    /** Телефон(ы) оператора по приёму платежей. @type {string[] | null} */
    ReceivePaymentsOperatorPhone = null;

    /** Телефон(ы) оператора перевода. @type {string[] | null} */
    MoneyTransferOperatorPhone = null;

    /** Наименование оператора перевода. @type {string} */
    MoneyTransferOperatorName = "";

    /** Адрес оператора перевода. @type {string} */
    MoneyTransferOperatorAddress = "";

    /** ИНН оператора перевода. @type {string} */
    MoneyTransferOperatorVatin = "";

    /** Наименование поставщика. @type {string} */
    VendorDataName = "";

    /** Телефон(ы) поставщика. @type {string[] | null} */
    VendorDataPhones = null;

    /** ИНН поставщика. @type {string} */
    VendorDataVatin = "";

    /** Наименование организации или ФИО покупателя. @type {string | null} */
    CustomerInfo = null;

    /** ИНН покупателя. @type {string | null} */
    CustomerVatin = null;

    /** Электронная почта покупателя. @type {string | null} */
    CustomerEmail = null;

    /** Номер телефона покупателя. @type {string | null} */
    CustomerPhone = null;

    /** Дата рождения покупателя в формате `"DD.MM.YYYY"`. @type {string | null} */
    CustomerDateOfBirth = null;

    /** Числовой код страны покупателя (ОКСМ). @type {string | null} */
    CustomerCitizenship = null;

    /** Числовой код вида документа, удостоверяющего личность (ФФД, Таблица 116). @type {string | null} */
    CustomerDocumentTypeCode = null;

    /** Данные документа, удостоверяющего личность. @type {string | null} */
    CustomerDocumentData = null;

    /** Адрес покупателя (клиента). @type {string | null} */
    CustomerAddress = null;

    /** Сумма наличной оплаты. @type {number} */
    Cash = 0;

    /** Сумма безналичными средствами. @type {number} */
    ElectronicPayment = 0;

    /** Сумма предоплатой (зачётом аванса). @type {number} */
    AdvancePayment = 0;

    /** Сумма постоплатой (в кредит). @type {number} */
    Credit = 0;

    /** Сумма встречным предоставлением. @type {number} */
    CashProvision = 0;

    /**
     * Строки документа. Фискальную строку добавляет `AddPosition`, текст — `AddText`,
     * картинку — `AddPicture`, штрихкод — `AddBarcode`, линию — `AddSeparatorLine`.
     * @returns {PositionTable}
     */
    get Positions() {
        return this.#positions;
    }

    /** Тип коррекции. Не задан — не передаётся. @type {number | null} */
    CorrectionDataType = null;

    /** Описание коррекции. @type {string} */
    CorrectionDataDescription = "";

    /** Дата совершения корректируемого расчёта. Не задана — не передаётся. @type {Date | string | null} */
    CorrectionDataDate = null;

    /** Номер предписания налогового органа. @type {string} */
    CorrectionDataNumber = "";

    /** Сумма расчёта без НДС (коррекция 1.05). @type {number | null} */
    SumTaxNone = null;

    /** Сумма НДС 0% (коррекция 1.05). @type {number | null} */
    SumTax0 = null;

    /** Сумма НДС 5% (коррекция 1.05). @type {number | null} */
    SumTax5 = null;

    /** Сумма НДС 7% (коррекция 1.05). @type {number | null} */
    SumTax7 = null;

    /** Сумма НДС 10% (коррекция 1.05). @type {number | null} */
    SumTax10 = null;

    /** Сумма НДС 18% (коррекция 1.05). @type {number | null} */
    SumTax18 = null;

    /** Сумма НДС 20% (коррекция 1.05). @type {number | null} */
    SumTax20 = null;

    /** Сумма НДС 22% (коррекция 1.05). @type {number | null} */
    SumTax22 = null;

    /** Сумма НДС по расчётной ставке 10/110 (коррекция 1.05). @type {number | null} */
    SumTax110 = null;

    /** Сумма НДС по расчётной ставке 18/118 (коррекция 1.05). @type {number | null} */
    SumTax118 = null;

    /** Сумма НДС по расчётной ставке 20/120 (коррекция 1.05). @type {number | null} */
    SumTax120 = null;

    /** Сумма НДС по расчётной ставке 22/122 (коррекция 1.05). @type {number | null} */
    SumTax122 = null;

    /** Сумма НДС по расчётной ставке 5/105 (коррекция 1.05). @type {number | null} */
    SumTax105 = null;

    /** Сумма НДС по расчётной ставке 7/107 (коррекция 1.05). @type {number | null} */
    SumTax107 = null;

    /** Код маркировки в кодировке Base64. @type {string} */
    MarkingCode = "";

    /** Планируемый статус товара. @type {number} */
    PlannedStatus = MarkingPlannedStatus.Sold;

    /** Количество товара. @type {number} */
    Quantity = 1;

    /** Мера количества предмета расчёта. @type {number} */
    MeasureOfQuantity = MeasureOfQuantity.Piece;

    /** Числитель дробного количества товара. @type {number} */
    FractionalQuantityNumerator = 0;

    /** Знаменатель дробного количества товара. @type {number} */
    FractionalQuantityDenominator = 0;

    /** Не отправлять результат проверки на сервер ОИСМ. @type {boolean} */
    NotSendToServer = false;

    /** Признак ожидания ответа ОИСМ. @type {boolean} */
    WaitForResult = false;

    /** Уникальный код запроса КМ. @type {string} */
    Guid = "";

    /** Признак подтверждения кода маркировки. @type {number} */
    ConfirmationType = KmConfirmationType.Included;

    /** Коды маркировки для проверки — одной строкой через запятую (`"код1,код2"`). @type {string} */
    Codes = "";

    // ── Свойства входа-выхода и выходные свойства ──

    /**
     * Идентификатор документа (`docId`). В ответе — id созданного документа. На входе — id для запросов
     * по документу, а в `PrintCheckCorrection105` — id для повторной печати (передаётся,
     * только если задан явно, а не остался от прошлого ответа).
     * @returns {string}
     */
    get DocId() {
        return this.#docId;
    }

    /**
     * @param {string} value
     */
    set DocId(value) {
        this.#docId = value ?? "";
        this.#docIdFromResponse = false;
    }

    get #explicitDocId() {
        return !this.#docIdFromResponse && this.#docId.length > 0 ? this.#docId : null;
    }

    /** Номер смены. @type {number} */
    ShiftNumber = 0;

    /** Номер фискального документа (ФД). @type {number} */
    CheckNumber = 0;

    /**
     * Признак обработки. Вход списков: `null` — параметр `isProcessed` не уходит,
     * `true` / `false` — фильтр. Выход документа: признак успешной обработки из ответа.
     * @type {boolean | null}
     */
    IsProcessed = null;

    /** Код ошибки сервера. 0 — нет ошибки. @returns {number} */
    get ErrorCode() {
        return this.#out.ErrorCode;
    }

    /** Текст ошибки сервера. @returns {string} */
    get ErrorDescription() {
        return this.#out.ErrorDescription;
    }

    /** Таблица «ключ — значение — описание»: поле `Result` ответа, развёрнутое в строки. @returns {import("../dto/results/ReportValue.js").ReportValue[]} */
    get ReportValues() {
        return this.#out.ReportValues;
    }

    /** Счётчики по типам операций. @returns {import("../dto/results/Counter.js").Counter[]} */
    get Counter() {
        return this.#out.Counter;
    }

    /** Список ККТ (`GetDeviceList`, `GetDeviceListByPool`). @returns {DeviceListResponse[]} */
    get DeviceList() {
        return this.#out.DeviceList;
    }

    /** Лицензии ККТ. @returns {import("../dto/results/KktLicense.js").KktLicense[]} */
    get KktLicenses() {
        return this.#out.KktLicenses;
    }

    /** Фискальный признак документа. @returns {string} */
    get FiscalSign() {
        return this.#out.FiscalSign;
    }

    /** Дата и время документа по часам ФН. @returns {Date | null} */
    get FiscalDatetime() {
        return this.#out.FiscalDatetime;
    }

    /** Состояние смены. @returns {number | null} */
    get ShiftState() {
        return this.#out.ShiftState;
    }

    /** Номер последнего фискального документа (из выходных параметров смены и отчётов). @returns {number} */
    get LastCheckNumber() {
        return this.#out.LastCheckNumber;
    }

    /** Номер чека за смену. @returns {number} */
    get CheckNumberInShift() {
        return this.#out.CheckNumberInShift;
    }

    /** Количество кассовых чеков за смену. @returns {number} */
    get NumberOfChecks() {
        return this.#out.NumberOfChecks;
    }

    /** Количество документов за смену. @returns {number} */
    get NumberOfDocuments() {
        return this.#out.NumberOfDocuments;
    }

    /** Количество чеков и чеков коррекции со всеми признаками расчётов. @returns {number} */
    get DocumentsCounter() {
        return this.#out.DocumentsCounter;
    }

    /** Номер чека закрытия смены. @returns {number} */
    get ShiftClosingCheckNumber() {
        return this.#out.ShiftClosingCheckNumber;
    }

    /** Остаток наличных в денежном ящике. @returns {number} */
    get CashBalance() {
        return this.#out.CashBalance;
    }

    /** Необнуляемая сумма продаж (`GetOverall`). @returns {number} */
    get NonZeroSum() {
        return this.#out.NonZeroSum;
    }

    /** Сумма внесений за смену. @returns {number} */
    get ShiftIncomeSum() {
        return this.#out.ShiftIncomeSum;
    }

    /** Количество внесений за смену. @returns {number} */
    get ShiftIncomeCount() {
        return this.#out.ShiftIncomeCount;
    }

    /** Сумма выемок за смену. @returns {number} */
    get ShiftOutcomeSum() {
        return this.#out.ShiftOutcomeSum;
    }

    /** Количество выемок за смену. @returns {number} */
    get ShiftOutcomeCount() {
        return this.#out.ShiftOutcomeCount;
    }

    /** Номер денежного ящика. @returns {number} */
    get DrawerNumber() {
        return this.#out.DrawerNumber;
    }

    /** Версия ФФД документа. @returns {string} */
    get FnFFDVersion() {
        return this.#out.FnFFDVersion;
    }

    /** Тип документа. @returns {number | null} */
    get TaskType() {
        return this.#out.TaskType;
    }

    /** Пул документа. @returns {string} */
    get PoolId() {
        return this.#out.PoolId;
    }

    /** Код результата обработки документа. @returns {number} */
    get ResultCode() {
        return this.#out.ResultCode;
    }

    /** Описание результата обработки документа. @returns {string} */
    get ResultDescription() {
        return this.#out.ResultDescription;
    }

    /** Статус отправки задания на печать. @returns {number | null} */
    get SentToPrint() {
        return this.#out.SentToPrint;
    }

    /** Позиция задания в очереди. @returns {number} */
    get NumberInQueue() {
        return this.#out.NumberInQueue;
    }

    /** Размер очереди. @returns {number} */
    get QueueSize() {
        return this.#out.QueueSize;
    }

    /** Дата и время постановки задания в обработку или формирования документа. @returns {Date | null} */
    get DateTime() {
        return this.#out.DateTime;
    }

    /** Номер ФН. @returns {string} */
    get FnSerialNumber() {
        return this.#out.FnSerialNumber;
    }

    /** Регистрационный номер ККТ (РНМ). @returns {string} */
    get RnNumber() {
        return this.#out.RnNumber;
    }

    /** Адрес сайта ФНС. @returns {string} */
    get FnFnsUrl() {
        return this.#out.FnFnsUrl;
    }

    /** Срок действия ФН. @returns {string} */
    get FnValidityDate() {
        return this.#out.FnValidityDate;
    }

    /** Остаток ресурса ФН в днях. @returns {number} */
    get ResourcesFn() {
        return this.#out.ResourcesFn;
    }

    /** Название организации. @returns {string} */
    get OrganizationInfo() {
        return this.#out.OrganizationInfo;
    }

    /** ИНН организации. @returns {string} */
    get FnVatin() {
        return this.#out.FnVatin;
    }

    /** Наименование ОФД. @returns {string} */
    get FnOfdName() {
        return this.#out.FnOfdName;
    }

    /** ИНН ОФД. @returns {string} */
    get FnOfdVatin() {
        return this.#out.FnOfdVatin;
    }

    /** Адрес расчётов. @returns {string} */
    get FnSaleAddress() {
        return this.#out.FnSaleAddress;
    }

    /** Место расчётов. @returns {string} */
    get FnSaleLocation() {
        return this.#out.FnSaleLocation;
    }

    /** Критическая ошибка ФН. @returns {boolean} */
    get FnWarningsIsCriticalError() {
        return this.#out.FnWarningsIsCriticalError;
    }

    /** Память ФН переполнена. @returns {boolean} */
    get FnWarningsIsMemoryOverflow() {
        return this.#out.FnWarningsIsMemoryOverflow;
    }

    /** Требуется срочная замена ФН. @returns {boolean} */
    get FnWarningsIsNeedReplacement() {
        return this.#out.FnWarningsIsNeedReplacement;
    }

    /** Превышено время ожидания ответа от ОФД. @returns {boolean} */
    get FnWarningsIsOfdTimeout() {
        return this.#out.FnWarningsIsOfdTimeout;
    }

    /** Исчерпан ресурс ФН. @returns {boolean} */
    get FnWarningsIsResourceExhausted() {
        return this.#out.FnWarningsIsResourceExhausted;
    }

    /** Количество непереданных в ОФД документов. @returns {number} */
    get BacklogDocumentsCounter() {
        return this.#out.BacklogDocumentsCounter;
    }

    /** Номер первого непереданного документа. @returns {number} */
    get BacklogDocumentFirstNumber() {
        return this.#out.BacklogDocumentFirstNumber;
    }

    /** Дата и время первого непереданного документа. @returns {Date | null} */
    get BacklogDocumentFirstDateTime() {
        return this.#out.BacklogDocumentFirstDateTime;
    }

    /** ФН присутствует. @returns {boolean} */
    get IsFnPresent() {
        return this.#out.IsFnPresent;
    }

    /** ФН в состоянии ошибки. @returns {boolean} */
    get IsFnError() {
        return this.#out.IsFnError;
    }

    /** Информационная система маркировки недоступна. @returns {boolean} */
    get IsIsmDisconnected() {
        return this.#out.IsIsmDisconnected;
    }

    /** Оператор фискальных данных недоступен. @returns {boolean} */
    get IsOfdDisconnected() {
        return this.#out.IsOfdDisconnected;
    }

    /** Смена открыта. @returns {boolean} */
    get IsShiftOpened() {
        return this.#out.IsShiftOpened;
    }

    /** Смена истекла. @returns {boolean} */
    get IsShiftExpired() {
        return this.#out.IsShiftExpired;
    }

    /** Денежный ящик открыт. @returns {boolean} */
    get IsDrawerOpened() {
        return this.#out.IsDrawerOpened;
    }

    /** Наличие чековой ленты. @returns {boolean} */
    get IsCheckPaperPresent() {
        return this.#out.IsCheckPaperPresent;
    }

    /** Наличие контрольной ленты. @returns {boolean} */
    get IsControlPaperPresent() {
        return this.#out.IsControlPaperPresent;
    }

    /** Сумма выручки за смену. @returns {number} */
    get TotalSum() {
        return this.#out.TotalSum;
    }

    /** Время открытия смены. @returns {Date | null} */
    get OpenShiftDate() {
        return this.#out.OpenShiftDate;
    }

    /** Время на Сервере ККМ. @returns {Date | null} */
    get ServerTime() {
        return this.#out.ServerTime;
    }

    /** Время в часах ККТ. @returns {Date | null} */
    get DeviceTime() {
        return this.#out.DeviceTime;
    }

    /** Описание ошибки устройства по данным драйвера. @returns {string} */
    get ErrorCodeDescription() {
        return this.#out.ErrorCodeDescription;
    }

    /** Статус лицензии Сервера ККМ. @returns {number | null} */
    get LicenseStatus() {
        return this.#out.LicenseStatus;
    }

    /** Модель ККТ. @returns {string} */
    get DeviceModel() {
        return this.#out.DeviceModel;
    }

    /** Заводской номер ККТ. @returns {string} */
    get DeviceSerialNumber() {
        return this.#out.DeviceSerialNumber;
    }

    /** Версия прошивки ККТ. @returns {string} */
    get DeviceFirmwareVersion() {
        return this.#out.DeviceFirmwareVersion;
    }

    /** Версия конфигурации прошивки ККТ. @returns {string} */
    get DeviceConfigurationVersion() {
        return this.#out.DeviceConfigurationVersion;
    }

    /** Версия ФФД. @returns {string} */
    get DeviceFfdVersion() {
        return this.#out.DeviceFfdVersion;
    }

    /** Версия ФФД ФН. @returns {string} */
    get DeviceFnFfdVersion() {
        return this.#out.DeviceFnFfdVersion;
    }

    /** Тип устройства. @returns {number | null} */
    get DeviceClass() {
        return this.#out.DeviceClass;
    }

    /** Часовая зона ККТ. @returns {number | null} */
    get DeviceTimeZone() {
        return this.#out.DeviceTimeZone;
    }

    /** Фискальный режим ККТ. @returns {boolean} */
    get DeviceIsFiscal() {
        return this.#out.DeviceIsFiscal;
    }

    /** Ширина строки чека в символах. @returns {number} */
    get DeviceLineLength() {
        return this.#out.DeviceLineLength;
    }

    /** Ширина печатной области в пикселях. @returns {number} */
    get DeviceLineLengthPixels() {
        return this.#out.DeviceLineLengthPixels;
    }

    /** Тип драйвера. @returns {string} */
    get DriverType() {
        return this.#out.DriverType;
    }

    /** Версия драйвера. @returns {string} */
    get DriverVersion() {
        return this.#out.DriverVersion;
    }

    /** Производитель драйвера. @returns {string} */
    get DriverVendor() {
        return this.#out.DriverVendor;
    }

    /** Версия Сервера ККМ. @returns {string} */
    get ServerVersion() {
        return this.#out.ServerVersion;
    }

    /** Наименование продукта Сервера ККМ. @returns {string} */
    get Product() {
        return this.#out.Product;
    }

    /** Связь с ОИСМ есть на момент запроса. @returns {boolean} */
    get IsmConnected() {
        return this.#out.IsmConnected;
    }

    /** Формат кода маркировки корректен. @returns {boolean} */
    get FormatChecking() {
        return this.#out.FormatChecking;
    }

    /** Код маркировки проверен фискальным накопителем. @returns {boolean} */
    get Checking() {
        return this.#out.Checking;
    }

    /** Результат проверки кода маркировки фискальным накопителем положительный. @returns {boolean} */
    get CheckingResult() {
        return this.#out.CheckingResult;
    }

    /** Итог проверки кода маркировки в ОИСМ (поле `Result`). @returns {boolean} */
    get KmResult() {
        return this.#out.KmResult;
    }

    /** Статус информации о коде маркировки (тег 2109). @returns {number | null} */
    get StatusInfo() {
        return this.#out.StatusInfo;
    }

    /** Код обработки запроса (тег 2105). @returns {number} */
    get HandleCode() {
        return this.#out.HandleCode;
    }

    /** Статус получения результата от ОИСМ: 0 — получен, 1 — ещё нет, 2 — не может быть получен. @returns {number} */
    get RequestStatus() {
        return this.#out.RequestStatus;
    }

    /** Результат совместной онлайн-проверки одного кода. @returns {import("../dto/results/CodeMarkInfo.js").CodeMarkInfo | null} */
    get CodeMarkInfo() {
        return this.#out.CodeMarkInfo;
    }

    /** Код результата обращения к сервису проверки кодов. @returns {number} */
    get MarkingAnswerCode() {
        return this.#out.MarkingAnswerCode;
    }

    /** Описание результата проверки кодов. @returns {string} */
    get MarkingDescription() {
        return this.#out.MarkingDescription;
    }

    /** Идентификатор запроса в сервисе проверки. @returns {string} */
    get ReqId() {
        return this.#out.ReqId;
    }

    /** Время проверки, Unix-время в миллисекундах. @returns {number} */
    get ReqTimestamp() {
        return this.#out.ReqTimestamp;
    }

    /** Статус локального модуля. @returns {number | null} */
    get MarkingModuleStatus() {
        return this.#out.MarkingModuleStatus;
    }

    /** Нужно скачать или обновить локальную базу модуля. @returns {boolean} */
    get RequiresDownload() {
        return this.#out.RequiresDownload;
    }

    /** Время последнего обновления локальной базы. 0 — нет данных. @returns {number} */
    get MarkingLastUpdate() {
        return this.#out.MarkingLastUpdate;
    }

    /** Время последней синхронизации с ГИС МТ. 0 — нет данных. @returns {number} */
    get MarkingLastSync() {
        return this.#out.MarkingLastSync;
    }

    /** Проверка выполнена офлайн через локальный модуль. @returns {boolean} */
    get IsCheckedOffline() {
        return this.#out.IsCheckedOffline;
    }

    /** Версия локального модуля. @returns {string} */
    get MarkingModuleVersion() {
        return this.#out.MarkingModuleVersion;
    }

    /** Идентификатор экземпляра локального модуля. @returns {string} */
    get MarkingModuleId() {
        return this.#out.MarkingModuleId;
    }

    /** Адрес локального модуля, к которому было обращение. @returns {string} */
    get MarkingServiceUrl() {
        return this.#out.MarkingServiceUrl;
    }

    /** Результаты проверки по каждому коду. @returns {import("../dto/results/CodeMarkInfo.js").CodeMarkInfo[]} */
    get MarkingCodes() {
        return this.#out.MarkingCodes;
    }

    // ── Управление соединением и подготовка данных ──

    /**
     * Отменяет текущий HTTP-запрос к серверу ККМ.
     */
    Cancel() {
        this.#callController?.abort();
    }

    /**
     * Освобождает HTTP-соединение с сервером ККМ. После этого экземпляр использовать нельзя.
     */
    Dispose() {
        if (this.#disposed) {
            return;
        }
        this.#disposed = true;
        this.Cancel();
    }

    /**
     * Добавляет сведения о безналичной оплате в чек; для нескольких оплат вызывается несколько раз.
     * @param {number} amount Сумма безналичной оплаты по данной транзакции.
     * @param {number | null} [paymentMethod=null] Признак способа безналичной оплаты. Если не указан — в запрос не входит.
     * @param {string} [identifiers=""] Идентификаторы оплаты (например, RRN). Пустые в запрос не входят.
     * @param {string} [additionalInformation=""] Дополнительные сведения об оплате. Пустые в запрос не входят.
     */
    AddElectronicPaymentInfo(amount, paymentMethod = null, identifiers = "", additionalInformation = "") {
        this.#electronicPayments.push({
            amount,
            method: paymentMethod,
            identifiers,
            information: additionalInformation,
        });
    }

    /**
     * Добавление фискальной строки (товара, услуги) в чек.
     * @param {string} name Наименование товара или услуги.
     * @param {number} quantity Количество.
     * @param {number} price Цена за единицу с учётом скидок и наценок.
     * @param {number} sum Сумма позиции с учётом скидок и наценок.
     * @param {number} tax Ставка НДС (`TaxRate`).
     * @param {number} signCalculationObject Признак предмета расчёта (`SignCalculationObject`).
     * @param {number} signMethodCalculation Признак способа расчёта (`SignMethodCalculation`).
     * @param {number | null} [measureOfQuantity=null] Мера количества предмета расчёта (ФФД 1.2).
     * @returns {import("../dto/positions/Position.js").Position}
     */
    AddPosition(
        name,
        quantity,
        price,
        sum,
        tax,
        signCalculationObject,
        signMethodCalculation,
        measureOfQuantity = null
    ) {
        const row = this.#positions.Add();
        row.FiscalString = true;
        row.Name = name;
        row.Quantity = quantity;
        row.PriceWithDiscount = price;
        row.SumWithDiscount = sum;
        row.Tax = tax;
        row.SignCalculationObject = signCalculationObject;
        row.SignMethodCalculation = signMethodCalculation;
        row.MeasureOfQuantity = measureOfQuantity;
        return row;
    }

    /**
     * Добавление текстовой строки в документ.
     * @param {string} text Текст строки.
     * @param {number} [font=PrintFont.Normal] Шрифт.
     * @param {number} [alignment=PrintAlignment.Left] Выравнивание.
     * @returns {import("../dto/positions/Position.js").Position}
     */
    AddText(text, font = PrintFont.Normal, alignment = PrintAlignment.Left) {
        const row = this.#positions.Add();
        row.Text = text;
        row.Font = font;
        row.Alignment = alignment;
        return row;
    }

    /**
     * Добавление картинки в документ.
     * @param {string} value Картинка в Base64 (BMP или PNG).
     * @param {number} [alignment=PictureAlignment.Center] Выравнивание.
     * @returns {import("../dto/positions/Position.js").Position}
     */
    AddPicture(value, alignment = PictureAlignment.Center) {
        const row = this.#positions.Add();
        row.PictureValue = value;
        row.PictureAlignment = alignment;
        return row;
    }

    /**
     * Добавление разделительной линии в документ.
     * @param {number} [lineStyle=LineStyle.Solid] Стиль линии.
     * @returns {import("../dto/positions/Position.js").Position}
     */
    AddSeparatorLine(lineStyle = LineStyle.Solid) {
        const row = this.#positions.Add();
        row.lineStyle = lineStyle;
        return row;
    }

    /**
     * Добавление штрихкода в документ. Значение — текстом или в Base64 (Base64 коннектор определяет сам).
     * @param {number} type Тип штрихкода (`BarcodeType`).
     * @param {string} [value=""] Значение штрихкода.
     * @param {number} [alignment=PrintAlignment.Center] Выравнивание.
     * @returns {import("../dto/positions/Position.js").Position}
     */
    AddBarcode(type, value = "", alignment = PrintAlignment.Center) {
        const row = this.#positions.Add();
        row.BarcodeType = type;
        row.BarcodeValue = value;
        row.BarcodeAlignment = alignment;
        return row;
    }

    /**
     * Очищает данные чека.
     * Тип чека, СНО, кассира, данные маркировки и прочие результаты прошлого вызова не сбрасывает.
     */
    Clear() {
        this.CustomerInfo = "";
        this.CustomerVatin = "";
        this.CustomerEmail = "";
        this.CustomerPhone = "";
        this.CustomerDateOfBirth = "";
        this.CustomerCitizenship = "";
        this.CustomerDocumentTypeCode = "";
        this.CustomerDocumentData = "";
        this.CustomerAddress = "";

        this.SenderEmail = "";
        this.SaleAddress = "";
        this.SaleLocation = "";
        this.TimeZone = null;

        this.UserAttributeName = "";
        this.UserAttributeValue = "";

        this.TextBefore = "";
        this.TextAfter = "";

        this.#positions.Clear();
        this.#out.Counter = [];
        this.#electronicPayments.length = 0;

        this.Cash = 0;
        this.ElectronicPayment = 0;
        this.Credit = 0;
        this.AdvancePayment = 0;
        this.CashProvision = 0;

        this.CashAmount = 0;

        this.CorrectionDataType = null;
        this.CorrectionDataDescription = "";
        this.CorrectionDataDate = null;
        this.CorrectionDataNumber = "";
        this.AdditionalAttribute = "";

        this.IsElectronically = false;
        this.IsOperationOnline = false;
        this.AgentSign = null;
        this.PayingAgentOperation = "";
        this.PayingAgentPhone = null;
        this.ReceivePaymentsOperatorPhone = null;
        this.MoneyTransferOperatorPhone = null;
        this.MoneyTransferOperatorName = "";
        this.MoneyTransferOperatorAddress = "";
        this.MoneyTransferOperatorVatin = "";
        this.VendorDataName = "";
        this.VendorDataPhones = null;
        this.VendorDataVatin = "";

        this.OperationalAttributeDateTime = "";
        this.OperationalAttributeOperationData = "";
        this.OperationalAttributeOperationID = null;

        this.IndustryAttributeAttributeValue = "";
        this.IndustryAttributeDocumentDate = "";
        this.IndustryAttributeDocumentNumber = "";
        this.IndustryAttributeIdentifierFoiv = "";

        this.ShiftNumber = 0;
        this.CheckNumber = 0;
        this.FromDate = null;
        this.ToDate = null;
        this.IsProcessed = null;
        this.#out.FiscalDatetime = null;
        this.#out.ErrorCode = 0;
        this.#out.ErrorDescription = "";

        this.SumTax0 = this.SumTax5 = this.SumTax7 = this.SumTax10 = null;
        this.SumTax18 = this.SumTax20 = this.SumTax22 = this.SumTaxNone = null;
        this.SumTax105 = this.SumTax107 = this.SumTax110 = null;
        this.SumTax118 = this.SumTax120 = this.SumTax122 = null;
    }

    /**
     * Очищает предыдущий чек и задаёт тип операции, систему налогообложения и, если переданы, кассира.
     * @param {number} paymentType Тип операции (`CheckType`).
     * @param {number} taxVariant Система налогообложения (`TaxSystem`).
     * @param {string} [cashierName=""] ФИО кассира. Пустое — остаётся заданный ранее.
     * @param {string} [cashierVatin=""] ИНН кассира. Пустой — остаётся заданный ранее.
     */
    NewCheck(paymentType, taxVariant, cashierName = "", cashierVatin = "") {
        this.Clear();
        this.PaymentType = paymentType;
        this.TaxVariant = taxVariant;
        if (cashierName && cashierName.length > 0) {
            this.CashierName = cashierName;
        }
        if (cashierVatin && cashierVatin.length > 0) {
            this.CashierVatin = cashierVatin;
        }
    }

    // ── Внутренний транспорт и разбор ──

    get #deviceQuery() {
        return `device=${encodeURIComponent(this.DeviceName ?? "")}`;
    }

    get #idQuery() {
        return `id=${encodeURIComponent(this.DocId ?? "")}`;
    }

    #resetResponse() {
        this.#out = createEmptyOutput();
        this.DocId = "";
        this.ShiftNumber = 0;
        this.CheckNumber = 0;
        this.CashAmount = 0;
        this.IsProcessed = null;
    }

    async #call(method, path, body = null, read = null) {
        const controller = new AbortController();
        this.#callController = controller;
        try {
            const { ok, code, description, doc } = await sendHttp(
                this,
                this.#disposed,
                method,
                path,
                body,
                controller.signal
            );
            this.#resetResponse();
            this.#ok = ok;
            this.#out.ErrorCode = code;
            this.#out.ErrorDescription = description;
            const result = doc !== null ? jsonGet(doc, "Result") : undefined;
            this.#out.ReportValues = toReportValues(result);
            if (jsonExists(result) && read) {
                read(result);
            }
            this.#docIdFromResponse = true;
            return this.#ok;
        } finally {
            if (this.#callController === controller) {
                this.#callController = null;
            }
        }
    }

    #postTask(path, body) {
        return this.#call("POST", path, body, (r) => {
            if (this.#ok) {
                this.DocId = jsonText(r);
            }
        });
    }

    #getDocument(path, read = null) {
        return this.#call("GET", `${path}?${this.#idQuery}`, null, read ?? ((r) => readDocument(this, this.#out, r)));
    }

    #getReportList(path, read = null) {
        let query = this.#deviceQuery;
        const from = formatQueryDate(this.FromDate);
        if (from !== null) {
            query += `&from=${from}`;
        }
        const to = formatQueryDate(this.ToDate);
        if (to !== null) {
            query += `&to=${to}`;
        }
        if (this.ShiftNumber > 0) {
            query += `&shift=${this.ShiftNumber}`;
        }
        if (this.IsProcessed === true) {
            query += "&isProcessed=true";
        }
        if (this.IsProcessed === false) {
            query += "&isProcessed=false";
        }
        return this.#call("GET", `${path}?${query}`, null, read);
    }

    // ── Сервер и ККТ ──

    /**
     * Проверка доступности сервера ККМ. Не требует передачи ключа доступа (`api_key`).
     * @returns {Promise<boolean>}
     */
    Ping() {
        return this.#call("GET", "ping", null, (r) => {
            this.#out.Product = jsonStr(r, "product");
            this.#out.ServerVersion = jsonStr(r, "version");
        });
    }

    /**
     * Версия сервера ККМ.
     * @returns {Promise<boolean>}
     */
    GetVersion() {
        return this.#call("GET", "version", null, (r) => {
            this.#out.ServerVersion = jsonStr(r, "ServerVersion");
        });
    }

    /**
     * Получение списка зарегистрированных ККТ.
     * @returns {Promise<boolean>}
     */
    GetDeviceList() {
        return this.#call("GET", "kkt/list", null, (r) => readDeviceList(this.#out, r));
    }

    /**
     * Список касс в пуле (сервер возвращает имена касс).
     * @returns {Promise<boolean>}
     */
    async GetDeviceListByPool() {
        const ok = await this.#call(
            "GET",
            `kkt/list/byPool?pool=${encodeURIComponent(this.Pool ?? "")}`,
            null,
            (r) => {
                this.#out.DeviceList = jsonItems(r).map(
                    (name) => new DeviceListResponse({ DeviceName: jsonText(name) })
                );
            }
        );
        if (ok && this.#out.DeviceList.length === 0) {
            this.#out.ErrorCode = 400;
            this.#out.ErrorDescription = "Пул пустой, либо нет такого пула!";
            return false;
        }
        return ok;
    }

    /**
     * Получение подробной информации об устройстве ККТ.
     * @returns {Promise<boolean>}
     */
    GetKktInfo() {
        return this.#call("GET", `kkt?${this.#deviceQuery}`, null, (r) => readKktInfo(this, this.#out, r));
    }

    /**
     * Получение расширенного статуса ККТ.
     * @returns {Promise<boolean>}
     */
    GetStatus() {
        return this.#call("GET", `kkt/status?${this.#deviceQuery}`, null, (r) => readStatus(this, this.#out, r));
    }

    /**
     * Получение краткого статуса смены и очереди ОФД.
     * @returns {Promise<boolean>}
     */
    GetShiftStatus() {
        return this.#call("GET", `kkt/shift/status?${this.#deviceQuery}`, null, (r) => {
            this.ShiftNumber = jsonInt(r, "ShiftNumber");
            this.CheckNumber = jsonInt(r, "CheckNumber");
            this.#out.ShiftState = jsonEnum(r, "ShiftState");
            readBacklog(this.#out, jsonGet(r, "Backlog"));
        });
    }

    /**
     * Получение максимальной ширины строки чека устройства.
     * @returns {Promise<boolean>}
     */
    GetLineLength() {
        return this.#call("GET", `kkt/lineLength?${this.#deviceQuery}`, null, (r) => {
            this.#out.DeviceLineLength = jsonInt(r, "LineLength");
            this.#out.DeviceLineLengthPixels = jsonInt(r, "LineLengthPixels");
        });
    }

    /**
     * Получение счётчиков за смену.
     * @returns {Promise<boolean>}
     */
    GetTotals() {
        return this.#call("GET", `kkt/counters/shift?${this.#deviceQuery}`, null, (r) => {
            readShiftTotal(this.#out, r);
            this.ShiftNumber = jsonIntOr(r, "ShiftNumber", this.ShiftNumber);
            if (jsonExists(jsonGet(r, "CashDrawer"))) {
                this.#out.CashBalance = jsonDec(jsonGet(r, "CashDrawer"), "Sum");
            }
        });
    }

    /**
     * Получение необнуляемых (накопительных) счётчиков ККТ.
     * @returns {Promise<boolean>}
     */
    GetOverall() {
        return this.#call("GET", `kkt/counters/overall?${this.#deviceQuery}`, null, (r) => {
            this.#out.Counter = readCounters(jsonGet(r, "Counters"));
            this.#out.NonZeroSum = jsonDec(jsonGet(jsonGet(r, "Counters"), "Sales"), "Sum");
            if (jsonExists(jsonGet(r, "CashDrawer"))) {
                this.CashAmount = jsonDec(jsonGet(r, "CashDrawer"), "Sum");
            }
        });
    }

    // ── Смена и отчёты ──

    /** Открытие кассовой смены. @returns {Promise<boolean>} */
    OpenShift() {
        return this.#call("POST", "shift/open", checkBase(this), (r) => readOpenShift(this, this.#out, r));
    }

    /** Асинхронное открытие смены. @returns {Promise<boolean>} */
    OpenShiftAsync() {
        return this.#postTask("shift/open/async", checkBase(this));
    }

    /** Закрытие кассовой смены (Z-отчёт). @returns {Promise<boolean>} */
    CloseShift() {
        return this.#call("POST", "shift/z", checkBase(this), (r) => readCloseShift(this, this.#out, r));
    }

    /** Асинхронное закрытие смены. @returns {Promise<boolean>} */
    CloseShiftAsync() {
        return this.#postTask("shift/z/async", checkBase(this));
    }

    /** Формирование X-отчёта (без закрытия смены). @returns {Promise<boolean>} */
    ReportX() {
        return this.#call("POST", "shift/x", checkBase(this), (r) => readReport(this, this.#out, r));
    }

    /** Асинхронный X-отчёт. @returns {Promise<boolean>} */
    ReportXAsync() {
        return this.#postTask("shift/x/async", checkBase(this));
    }

    /** Формирование отчёта о текущем состоянии расчётов. @returns {Promise<boolean>} */
    ReportSettlement() {
        return this.#call("POST", "report/settlement", checkBase(this), (r) => readReport(this, this.#out, r));
    }

    /** Асинхронный отчёт о состоянии расчётов. @returns {Promise<boolean>} */
    ReportSettlementAsync() {
        return this.#postTask("report/settlement/async", checkBase(this));
    }

    /** Возвращает результат открытия смены по идентификатору документа (`docId`). @returns {Promise<boolean>} */
    GetOpenShiftResult() {
        return this.#getDocument("shift/open");
    }

    /** Возвращает Z-отчёт по идентификатору документа (`docId`). @returns {Promise<boolean>} */
    GetCloseShiftResult() {
        return this.#getDocument("shift/z");
    }

    /** Возвращает X-отчёт по идентификатору документа (`docId`). @returns {Promise<boolean>} */
    GetReportXResult() {
        return this.#getDocument("shift/x");
    }

    /** Возвращает отчёт о состоянии расчётов по идентификатору документа (`docId`). @returns {Promise<boolean>} */
    GetReportSettlementResult() {
        return this.#getDocument("report/settlement");
    }

    /** Список открытий смен. @returns {Promise<boolean>} */
    GetOpenShiftList() {
        return this.#getReportList("shift/open/list");
    }

    /** Список Z-отчётов. @returns {Promise<boolean>} */
    GetCloseShiftList() {
        return this.#getReportList("shift/z/list");
    }

    /** Список X-отчётов. @returns {Promise<boolean>} */
    GetReportXList() {
        return this.#getReportList("shift/x/list");
    }

    /** Список отчётов о состоянии расчётов. @returns {Promise<boolean>} */
    GetReportSettlementList() {
        return this.#getReportList("report/settlement/list");
    }

    // ── Чеки ──

    /** Печать кассового чека. @returns {Promise<boolean>} */
    PrintCheck() {
        return this.#call("POST", "check", checkBody(this, this.#electronicPayments), (r) =>
            readFiscalResult(this, this.#out, r)
        );
    }

    /** Асинхронно поставить фискальный чек в очередь печати. @returns {Promise<boolean>} */
    PrintCheckAsync() {
        return this.#postTask("check/async", checkBody(this, this.#electronicPayments));
    }

    /** Возвращает результат операции по идентификатору документа (`docId`). @returns {Promise<boolean>} */
    GetCheck() {
        return this.#getDocument("check");
    }

    /** Список чеков. @returns {Promise<boolean>} */
    GetCheckList() {
        return this.#getReportList("check/list", (r) => readCheckList(this.#out, r));
    }

    /** Получение фискального признака (ФП) по номеру фискального документа (ФД). @returns {Promise<boolean>} */
    GetFiscalSign() {
        return this.#call(
            "GET",
            `check/fiscalSign?docNumber=${this.CheckNumber}&${this.#deviceQuery}`,
            null,
            (r) => {
                if (this.#ok) {
                    this.#out.FiscalSign = jsonText(r);
                }
            }
        );
    }

    /** Печать копии чека по идентификатору документа. @returns {Promise<boolean>} */
    PrintCheckCopy() {
        return this.#call("POST", "check/copy", obj(["DeviceName", this.DeviceName], ["DocId", this.DocId]));
    }

    /** Печать копии последнего чека. @returns {Promise<boolean>} */
    PrintCheckCopyLast() {
        return this.#call("POST", `check/copy/last?${this.#deviceQuery}`);
    }

    // ── Чеки коррекции ──

    /** Печать чека коррекции для ФФД 1.2. @returns {Promise<boolean>} */
    PrintCheckCorrection120() {
        return this.#call("POST", "correction120", checkBody(this, this.#electronicPayments), (r) =>
            readFiscalResult(this, this.#out, r)
        );
    }

    /** Асинхронно печатает чек коррекции для ФФД 1.2. @returns {Promise<boolean>} */
    PrintCheckCorrection120Async() {
        return this.#postTask("correction120/async", checkBody(this, this.#electronicPayments));
    }

    /** Печать чека коррекции для ФФД 1.0.5. @returns {Promise<boolean>} */
    PrintCheckCorrection105() {
        return this.#call("POST", "correction105", correction105Body(this, this.#explicitDocId), (r) =>
            readFiscalResult(this, this.#out, r)
        );
    }

    /** Асинхронно ставит печать чека коррекции для ФФД 1.0.5. @returns {Promise<boolean>} */
    PrintCheckCorrection105Async() {
        return this.#postTask("correction105/async", correction105Body(this, this.#explicitDocId));
    }

    /** Возвращает чек коррекции ФФД 1.2 по идентификатору документа (`docId`). @returns {Promise<boolean>} */
    GetCorrection120() {
        return this.#getDocument("correction120");
    }

    /** Список чеков коррекции ФФД 1.2. @returns {Promise<boolean>} */
    GetCorrection120List() {
        return this.#getReportList("correction120/list", (r) => readCheckList(this.#out, r));
    }

    /** Возвращает чек коррекции ФФД 1.0.5 по идентификатору документа (`docId`). @returns {Promise<boolean>} */
    GetCorrection105() {
        return this.#getDocument("correction105");
    }

    /** Список чеков коррекции ФФД 1.0.5. @returns {Promise<boolean>} */
    GetCorrection105List() {
        return this.#getReportList("correction105/list", (r) => readCheckList(this.#out, r));
    }

    // ── Деньги ──

    /** Регистрация операции внесения наличных в денежный ящик. @returns {Promise<boolean>} */
    CashIn() {
        return this.#call("POST", "cashin", cashBody(this), (r) => readCashDocument(this, this.#out, r));
    }

    /** Асинхронное внесение наличных. @returns {Promise<boolean>} */
    CashInAsync() {
        return this.#postTask("cashin/async", cashBody(this));
    }

    /** Регистрация операции выемки наличных из денежного ящика. @returns {Promise<boolean>} */
    CashOut() {
        return this.#call("POST", "cashout", cashBody(this), (r) => readCashDocument(this, this.#out, r));
    }

    /** Асинхронная выемка наличных. @returns {Promise<boolean>} */
    CashOutAsync() {
        return this.#postTask("cashout/async", cashBody(this));
    }

    /** Возвращает результат операции внесения наличных по идентификатору операции (`docId`). @returns {Promise<boolean>} */
    GetCashIn() {
        return this.#getDocument("cashin", (r) => readCashDocument(this, this.#out, r));
    }

    /** Список внесений. @returns {Promise<boolean>} */
    GetCashInList() {
        return this.#getReportList("cashin/list");
    }

    /** Возвращает результат операции выемки наличных по идентификатору операции (`docId`). @returns {Promise<boolean>} */
    GetCashOut() {
        return this.#getDocument("cashout", (r) => readCashDocument(this, this.#out, r));
    }

    /** Список выемок. @returns {Promise<boolean>} */
    GetCashOutList() {
        return this.#getReportList("cashout/list");
    }

    /** Открытие денежного ящика. @returns {Promise<boolean>} */
    OpenCashdrawer() {
        return this.#call("POST", "cash/open", checkBase(this), (r) => readDocument(this, this.#out, r));
    }

    /** Получение остатка наличных в денежном ящике. @returns {Promise<boolean>} */
    GetCash() {
        return this.#call("GET", `cash?${this.#deviceQuery}`, null, (r) => {
            this.#out.CashBalance = jsonDec(r, "Sum");
        });
    }

    // ── Нефискальный документ ──

    /** Печать нефискального документа. @returns {Promise<boolean>} */
    PrintSlip() {
        return this.#call("POST", "slip", slipBody(this), (r) => readDocument(this, this.#out, r));
    }

    /** Асинхронно поставить нефискальный документ в очередь печати. @returns {Promise<boolean>} */
    PrintSlipAsync() {
        return this.#postTask("slip/async", slipBody(this));
    }

    /** Получение слипа по идентификатору документа. @returns {Promise<boolean>} */
    GetSlip() {
        return this.#getDocument("slip");
    }

    /** Список слипов. @returns {Promise<boolean>} */
    GetSlipList() {
        return this.#getReportList("slip/list");
    }

    // ── Маркировка ──

    /** Открытие сессии регистрации (проверки) кодов маркировки на ККТ. @returns {Promise<boolean>} */
    OpenSessionRegistrationKM() {
        return this.#call("POST", "marking/session/open", obj(["DeviceName", this.DeviceName]));
    }

    /** Закрытие сессии регистрации (проверки) кодов маркировки на ККТ. @returns {Promise<boolean>} */
    CloseSessionRegistrationKM() {
        return this.#call("POST", "marking/session/close", obj(["DeviceName", this.DeviceName]));
    }

    /** Локальная проверка кода маркировки на ККТ (ФФД 1.2). Код запроса (`Guid`) каждый раз новый. @returns {Promise<boolean>} */
    RequestKM() {
        this.Guid = newGuid();
        return this.#call("POST", "marking/km/request", requestKmBody(this), (r) => readRequestKm(this.#out, r));
    }

    /** Получение результата проверки кода маркировки в ОИСМ. @returns {Promise<boolean>} */
    GetProcessingKMResult() {
        return this.#call("GET", `marking/km/result?${this.#deviceQuery}`, null, (r) =>
            readProcessingKm(this, this.#out, r)
        );
    }

    /**
     * Подтверждение, будет ли ранее проверенный код маркировки фактически включён в документ реализации.
     * Действительно только в рамках открытой сессии регистрации.
     * @returns {Promise<boolean>}
     */
    ConfirmKM() {
        return this.#call(
            "POST",
            "marking/km/confirm",
            obj(["DeviceName", this.DeviceName], ["GUID", this.Guid], ["ConfirmationType", this.ConfirmationType])
        );
    }

    /** Проверка кода маркировки через внешний сервис. @returns {Promise<boolean>} */
    VerifyMarking() {
        return this.#call(
            "POST",
            "marking/km/verify",
            obj(["DeviceName", this.DeviceName], ["Codes", codeList(this.Codes)]),
            (r) => readMarkingVerify(this.#out, r)
        );
    }

    /** Проверка кода маркировки через ТС ПИоТ. @returns {Promise<boolean>} */
    VerifyMarkingTsPiot() {
        return this.#call(
            "POST",
            "marking/km/tspiot/verify",
            obj(["DeviceName", this.DeviceName], ["Codes", codeList(this.Codes)]),
            (r) => readMarkingVerify(this.#out, r)
        );
    }

    /** Проверка кода маркировки через ЛМ ЧЗ. @returns {Promise<boolean>} */
    VerifyMarkingLmcz() {
        return this.#call(
            "POST",
            "marking/km/lmcz/verify",
            obj(["DeviceName", this.DeviceName], ["Codes", codeList(this.Codes)]),
            (r) => readMarkingVerify(this.#out, r)
        );
    }

    // ── Задания и очередь ──

    /** Возвращает статус выполнения задания по идентификатору документа (`docId`). @returns {Promise<boolean>} */
    GetTaskStatus() {
        return this.#call("GET", `task/status?${this.#idQuery}`, null, (r) => readTaskStatus(this, this.#out, r));
    }

    /** Состояние задания в очереди. В `ReportValues` девять строк статуса. @returns {Promise<boolean>} */
    GetQueueTask() {
        return this.#call(
            "GET",
            `queue/task?taskId=${encodeURIComponent(this.DocId ?? "")}`,
            null,
            (r) => readQueueTask(this, this.#out, r)
        );
    }
}

if (typeof Symbol.dispose === "symbol") {
    SkkmConnector.prototype[Symbol.dispose] = function () {
        this.Dispose();
    };
}
