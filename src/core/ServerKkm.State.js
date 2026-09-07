import { FiscalResult } from "../dto/results/FiscalResult.js";
import { UserToken } from "../dto/admin/UserToken.js";
import { PrintTemplate } from "../dto/templates/PrintTemplate.js";
import { CheckTemplate } from "../dto/templates/CheckTemplate.js";
import { FiscalizationDocument } from "../dto/fiscalization/FiscalizationDocument.js";

/**Свойства-результаты последнего вызова.*/
export function WithState(Base) {
    return class extends Base {
        /** Успех последнего вызова. Ответ каждого метода. */
        Ok = false;
        /** Код ошибки сервера. Ответ. 0 - нет ошибки. */
        ErrorCode = 0;
        /** Текст ошибки сервера. Ответ. При успехе «OK» или пусто. */
        ErrorDescription = "";
        /** Поле Result последнего ответа сервера (документы, статусы задач). */
        LastResult = undefined;
        /**
         * Фискальные поля ответа (чек, коррекция, смена): ФП, номер ФД, смена, DocId.
         * Из него обновляются FiscalSign, CheckNumber, ShiftNumber.
         */
        FiscalResult = undefined;
        /** Список устройств после GetDeviceList. */
        Devices = [];
        /** Данные кассы после Connect. */
        Kkt = undefined;
        /** Состояние ККМ после GetStatus / Connect. */
        Status = undefined;
        /** Статус смены после GetShiftStatus. */
        ShiftStatus = undefined;
        /** Итоги смены после GetTotals. */
        ShiftTotals = undefined;
        /** Остаток наличных после GetCash. */
        CashBalance = 0;
        /** Список картинок после GetPictureList. */
        Pictures = [];
        /** Ширина строки чека в символах (GetLineLength / GetStatus / Connect). */
        LineLength = 0;
        /** Ширина печатной области в пикселях после GetLineLength. */
        LineLengthPixels = 0;
        /** Необнуляемая сумма продаж после GetOverAll. */
        NonZeroSum = 0;
        /** Результат локальной проверки КМ после RequestKM. */
        MarkingCheck = undefined;
        /** Результат проверки КМ в ОИСМ после GetProcessingKMResult. */
        MarkingProcessing = undefined;
        /**
         * Документ после GetCheck / GetCorrection120 / GetCorrection105 / GetReportX / GetReportZ /
         * GetOpenShift / GetReportSettlement / GetCashIn / GetCashOut.
         */
        Check = undefined;
        /** Список документов после GetChecksByShift / GetCorrection120List / GetCorrection105List / GetCashInList. */
        Checks = [];
        /** Статус задания после GetTaskStatus. */
        TaskStatus = undefined;
        /** Печатная форма после GetPrintForm. */
        PrintForm = [];
        /** Список отчётов после GetShiftList / GetOpenShiftList / GetReportXList / GetReportSettlementList. */
        Shifts = [];
        /** Версия сервера. */
        ServerVersion = "";
        /** Токен пользователя. */
        UserToken = undefined;
        /** Список пользователей. */
        Users = [];
        /** Настройки службы. */
        ServiceSettingsResult = undefined;
        /** Список пулов. */
        Pools = [];
        /** Очередь печати. */
        Queue = [];
        /** Состояние задания очереди. */
        QueueTask = undefined;
        /** Операция. */
        Operation = undefined;
        /** История операции. */
        OperationHistory = [];
        /** TLV операции. */
        OperationTlv = "";
        /** Коды маркировки операции. */
        OperationKm = [];
        /** Связанные операции. */
        RelatedOperations = [];
        /** Список операций. */
        Operations = [];
        /** Шаблон печати. */
        PrintTemplate = undefined;
        /** Список шаблонов печати. */
        Templates = [];
        /** Шаблон чека. */
        CheckTemplate = undefined;
        /** Список шаблонов чека. */
        CheckTemplates = [];
        /** Документ фискализации. */
        FiscalizationDocument = undefined;
        /** Список фискализаций. */
        Fiscalizations = [];
        /** Результат проверки маркировки. */
        MarkingVerify = undefined;
        /** Картинка в Base64. */
        PictureBase64Result = "";
    };
}
