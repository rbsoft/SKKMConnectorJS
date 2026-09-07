import { CheckbaseParameters } from "../data/contracts/CheckbaseParameters.js";
import { UploadPicture } from "../data/contracts/UploadPicture.js";
import { RequestKmParameters } from "../data/contracts/RequestKmParameters.js";
import { RequestKm } from "../data/contracts/RequestKm.js";
import { RequestConfirmKm } from "../data/contracts/RequestConfirmKm.js";
import { DeviceSettingsRequest, ServiceSettingsRequest, UserProfileRequest, DeviceFontSettingsRequest, CheckCopyFnParameters, MarkingCodesRequest,  } from "../data/contracts/AdminContracts.js";
import { FiscalResult } from "../dto/results/FiscalResult.js";
import { Payments } from "../dto/Payments.js";
import { CheckType } from "../dto/enums/CheckType.js";
import { TaxSystem } from "../dto/enums/TaxSystem.js";
import { UserToken } from "../dto/admin/UserToken.js";
import { ServiceUser } from "../dto/admin/ServiceUser.js";
import { ServiceSettings } from "../dto/admin/ServiceSettings.js";
import { DeviceSettings } from "../dto/admin/DeviceSettings.js";
import { OperationHistoryItem } from "../dto/operations/OperationHistoryItem.js";
import { PrintTemplate } from "../dto/templates/PrintTemplate.js";
import { TemplateParameters } from "../dto/templates/TemplateParameters.js";
import { CheckTemplate } from "../dto/templates/CheckTemplate.js";
import { FiscalizationDocument } from "../dto/fiscalization/FiscalizationDocument.js";
import { FiscalizationParameters } from "../dto/fiscalization/FiscalizationParameters.js";
import { FiscalizationRequest } from "../data/contracts/FiscalizationRequest.js";

export function WithApi(Base) {
    return class extends Base {
        /** Очистка входных данных перед новым запросом и результаты прошлого вызова. */
        NewRequest() {
            this.PaymentType = CheckType.Sale;
            this.IsProcessed = false;
            this.TaxVariant = TaxSystem.ОСН;
            this.Electronically = false;
            this.OperationOnline = false;
            this.TimeZone = undefined;
            this.TextBefore = "";
            this.TextAfter = "";
            this.SaleLocation = "";
            this.SaleAddress = "";
            this.SenderEmail = "";
            this.AdditionalAttribute = "";
            this.IndustryAttribute = undefined;
            this.UserAttribute = undefined;
            this.OperationalAttribute = undefined;
            this.ElectronicPayments.length = 0;
            this.AgentSign = undefined;
            this.Agent = undefined;
            this.Vendor = undefined;
            this.Customer = undefined;
            this.Payments = new Payments();
            this.Positions.length = 0;
            this.CorrectionData = undefined;
            this.Correction105Taxes = undefined;
            this.CashAmount = 0;
            this.TextForPrint = "";
            this.PictureName = "";
            this.PictureBase64 = "";
            this.PictureAlignment = 2;
            this.MarkingCode = "";
            this.PlannedStatus = 1;
            this.MarkingQuantity = 1;
            this.MeasureOfQuantity = 0;
            this.FractionalQuantityNumerator = 0;
            this.FractionalQuantityDenominator = 0;
            this.NotSendToServer = false;
            this.WaitForResult = false;
            this.RequestKmGuid = "";
            this.ConfirmationType = 0;
            const today = new Date();
            const from = new Date(today);
            from.setDate(from.getDate() - 7);
            this.ShiftsFrom = from.toISOString().slice(0, 10);
            this.ShiftsTo = today.toISOString().slice(0, 10);
            this.DocumentId = "";
            this.FiscalSign = "";
            this.ShiftNumber = 0;
            this.CheckNumber = 0;
            this.CheckNumberInShift = 0;
            this.RnNumber = "";
            this.FnsUrl = "";
            this.ServerDateTime = "";
            this.FiscalDateTime = "";
            this.DeviceDateTime = "";
            this.CurrentShiftState = undefined;
            this.BacklogDocumentsCount = 0;
            this.BacklogFirstDocumentNumber = 0;
            this.BacklogFirstDocumentDateTime = undefined;
            this.FnValidityDate = "";
            this.FnDaysResources = 0;
            this.IsFnPresent = false;
            this.IsFiscal = false;
            this.FnWarnings = undefined;
            this.FnNumber = "";
            this.CashBalance = 0;
            this.ShiftTotals = undefined;
            this.NonZeroSum = 0;
            this.Ok = false;
            this.ErrorCode = 0;
            this.ErrorDescription = "";
            this.LastResult = undefined;
            this.FiscalResult = undefined;
            this.MarkingCheck = undefined;
            this.MarkingProcessing = undefined;
            this.Check = undefined;
            this.Checks = [];
            this.TaskStatus = undefined;
            this.PrintForm = [];
            this.Shifts = [];
        }
        /** Проверка доступности сервера ККМ. */
        async Ping() {
            await this.get("ping");
        }
        /** Получение списка зарегистрированных ККТ. */
        async GetDeviceList() {
            await this.get("kkt/list");
            this.Devices = this.readResult() ?? [];
        }
        /** Получение подробной информации об устройстве ККТ. */
        async Connect() {
            await this.get(`kkt?${this.deviceQuery}`);
            this.Kkt = this.readResult();
            if (this.Kkt?.Status !== undefined)
                this.Status = this.Kkt.Status;
            if (this.Kkt?.Device !== undefined) {
                this.LineLength = this.Kkt.Device.LineLength;
            }
            else if (this.Kkt?.Status !== undefined) {
                this.LineLength = this.Kkt.Status.LineLength;
            }
            if (this.Kkt?.Fn?.SaleLocation) {
                this.SaleLocation = this.Kkt.Fn.SaleLocation;
            }
        }
        /** Получение расширенного статуса ККТ. */
        async GetStatus() {
            await this.get(`kkt/status?${this.deviceQuery}`);
            this.Status = this.readResult();
            if (this.Status === undefined)
                return;
            this.LineLength = this.Status.LineLength;
            this.ShiftNumber = this.Status.ShiftNumber;
            this.CheckNumber = this.Status.DocNumber;
        }
        /** Получение краткого статуса смены и очереди ОФД. */
        async GetShiftStatus() {
            await this.get(`kkt/shift/status?${this.deviceQuery}`);
            this.ShiftStatus = this.readResult();
            if (this.ShiftStatus === undefined)
                return;
            this.ShiftNumber = this.ShiftStatus.ShiftNumber;
            this.CheckNumber = this.ShiftStatus.CheckNumber;
        }
        /** Открытие кассовой смены. */
        async OpenShift() {
            await this.post("shift/open", this.checkBase());
        }
        /** Закрытие кассовой смены (Z-отчёт). */
        async CloseShift() {
            await this.post("shift/z", this.checkBase());
        }
        /** Формирование X-отчёта (без закрытия смены). */
        async ReportX() {
            await this.post("shift/x", this.checkBase());
        }
        /** Формирование отчёта о текущем состоянии расчётов. */
        async ReportSettlement() {
            await this.post("report/settlement", this.checkBase());
        }
        /** Возвращает X-отчёт по идентификатору документа (docId). */
        async GetReportX() {
            await this.getDocumentById("shift/x");
        }
        /** Возвращает Z-отчёт по идентификатору документа (docId). */
        async GetReportZ() {
            await this.getDocumentById("shift/z");
        }
        /** Возвращает результат открытия смены по идентификатору документа (docId). */
        async GetOpenShift() {
            await this.getDocumentById("shift/open");
        }
        /** Возвращает отчёт о состоянии расчётов по идентификатору документа (docId). */
        async GetReportSettlement() {
            await this.getDocumentById("report/settlement");
        }
        /** Получение необнуляемых (накопительных) счётчиков ККТ. */
        async GetOverAll() {
            await this.get(`kkt/counters/overall?${this.deviceQuery}`);
            this.NonZeroSum = this.readResult()?.Counters?.Sales?.Sum ?? 0;
        }
        /** Получение максимальной ширины строки чека устройства. */
        async GetLineLength() {
            await this.get(`kkt/lineLength?${this.deviceQuery}`);
            const length = this.readResult();
            if (length === undefined)
                return;
            this.LineLength = length.LineLength;
            this.LineLengthPixels = length.LineLengthPixels;
        }
        /** Получение счётчиков за смену. */
        async GetTotals() {
            await this.get(`kkt/counters/shift?${this.deviceQuery}`);
            this.ShiftTotals = this.readResult();
        }
        /** Получение списка Z-отчётов за период. */
        async GetShiftList() {
            const extra = this.ReportType > 0 ? `reportType=${this.ReportType}` : undefined;
            await this.getReportList("shift/z/list", extra);
        }
        /** Получение списка открытий смен за период. */
        async GetOpenShiftList() {
            await this.getReportList("shift/open/list");
        }
        /** Получение списка X-отчётов за период. */
        async GetReportXList() {
            await this.getReportList("shift/x/list");
        }
        /** Список отчётов о состоянии расчётов по устройству за период. */
        async GetReportSettlementList() {
            await this.getReportList("report/settlement/list");
        }
        /** Печать кассового чека. */
        async PrintCheck() {
            await this.post("check", this.checkBody());
        }
        /** Асинхронно поставить фискальный чек в очередь печати. */
        async PrintCheckAsync() {
            await this.post("check/async", this.checkBody());
        }
        /** Печать чека коррекции для ФФД 1.2. */
        async PrintCheckCorrection120() {
            await this.post("correction120", this.correction120Body());
        }
        /** Асинхронно печатает чек коррекции для ФФД 1.2. */
        async PrintCheckCorrection120Async() {
            await this.post("correction120/async", this.correction120Body());
        }
        /** Печать чека коррекции для ФФД 1.0.5. */
        async PrintCheckCorrection105() {
            await this.post("correction105", this.correction105Body());
        }
        /** Асинхронно ставит печать чека коррекции для ФФД 1.0.5. */
        async PrintCheckCorrection105Async() {
            await this.post("correction105/async", this.correction105Body());
        }
        /** Возвращает чек коррекции ФФД 1.2 по идентификатору документа (docId). */
        async GetCorrection120() {
            await this.getDocumentById("correction120");
        }
        /** Получение списка чеков коррекции ФФД 1.2. */
        async GetCorrection120List() {
            await this.getCheckList("correction120/list");
        }
        /** Возвращает чек коррекции ФФД 1.0.5 по идентификатору документа (docId). */
        async GetCorrection105() {
            await this.getDocumentById("correction105");
        }
        /** Получение списка чеков коррекции ФФД 1.0.5. */
        async GetCorrection105List() {
            await this.getCheckList("correction105/list");
        }
        /** Получение списка чеков за смену. */
        async GetChecksByShift() {
            await this.get(`check/list?${this.deviceQuery}&shift=${this.ShiftNumber}`);
            this.Checks = this.readResult() ?? [];
        }
        /** Возвращает статус выполнения задания по идентификатору документа (docId). */
        async GetTaskStatus() {
            await this.get(`task/status?${this.idQuery}`);
            this.TaskStatus = this.readResult();
            if (this.TaskStatus === undefined)
                return;
            if (this.TaskStatus.FiscalSign)
                this.FiscalSign = this.TaskStatus.FiscalSign;
            if (this.TaskStatus.DocNumber > 0)
                this.CheckNumber = this.TaskStatus.DocNumber;
            if (this.TaskStatus.ShiftNumber > 0)
                this.ShiftNumber = this.TaskStatus.ShiftNumber;
            if (this.TaskStatus.DocId)
                this.DocumentId = this.TaskStatus.DocId;
        }
        /** Возвращает результат операции по идентификатору документа (docId). */
        async GetCheck() {
            await this.getDocumentById("check");
        }
        /** Получение фискального признака (ФП) по номеру фискального документа (ФД). */
        async GetFiscalSign() {
            await this.get(`check/fiscalSign?docNumber=${this.CheckNumber}&${this.deviceQuery}`);
            if (this.Ok && typeof this.LastResult === "string") {
                this.FiscalSign = this.LastResult;
            }
        }
        /** Печать копии чека. */
        async PrintCheckCopy() {
            if (!this.DocumentId || this.DocumentId.trim().length === 0) {
                await this.post(`check/copy/last?${this.deviceQuery}`);
            }
            else {
                const body = new CheckbaseParameters();
                body.DeviceName = this.DeviceName;
                body.DocId = this.DocumentId;
                await this.post("check/copy", body);
            }
        }
        /** Возвращает печатную форму документа по его идентификатору (docId). */
        async GetPrintForm() {
            await this.get(`task/form?${this.idQuery}`);
            this.PrintForm = this.readResult() ?? [];
        }
        /** Регистрация операции внесения наличных в денежный ящик. */
        async CashIn() {
            await this.post("cashin", this.cashBody());
        }
        /** Регистрация операции выемки наличных из денежного ящика. */
        async CashOut() {
            await this.post("cashout", this.cashBody());
        }
        /** Открытие денежного ящика. */
        async OpenCashdrawer() {
            await this.post("cash/open", this.checkBase());
        }
        /** Получение остатка наличных в денежном ящике. */
        async GetCash() {
            await this.get(`cash?${this.deviceQuery}`);
            this.CashBalance = this.readResult()?.Sum ?? 0;
        }
        /** Возвращает результат операции внесения наличных по идентификатору операции (docId). */
        async GetCashIn() {
            await this.getDocumentById("cashin");
        }
        /** Получение списка операций внесения наличных по имени устройства. */
        async GetCashInList() {
            await this.getCheckList("cashin/list");
        }
        /** Возвращает результат операции выемки наличных по идентификатору операции (docId). */
        async GetCashOut() {
            await this.getDocumentById("cashout");
        }
        /** Загрузка изображения в выбранную ККТ. */
        async SendPicture() {
            const body = new UploadPicture();
            body.DeviceName = this.DeviceName;
            body.PictureName = this.PictureName;
            body.Base64 = this.PictureBase64;
            body.Alignment = this.PictureAlignment;
            await this.post("picture", body);
        }
        /** Получение списка изображений. */
        async GetPictureList() {
            await this.get(`picture/list?${this.deviceQuery}`);
            this.Pictures = this.readResult() ?? [];
        }
        /** Открытие сессии регистрации (проверки) кодов маркировки на ККТ. */
        async OpenSessionRegistrationKM() {
            const body = new CheckbaseParameters();
            body.DeviceName = this.DeviceName;
            await this.post("marking/session/open", body);
        }
        /** Закрытие сессии регистрации (проверки) кодов маркировки на ККТ. */
        async CloseSessionRegistrationKM() {
            const body = new CheckbaseParameters();
            body.DeviceName = this.DeviceName;
            await this.post("marking/session/close", body);
        }
        /** Локальная проверка кода маркировки на ККТ (ФФД 1.2). */
        async RequestKM() {
            if (!this.RequestKmGuid || this.RequestKmGuid.trim().length === 0) {
                this.RequestKmGuid = crypto.randomUUID();
            }
            const requestKm = new RequestKm();
            requestKm.Guid = this.RequestKmGuid;
            requestKm.NotSendToServer = this.NotSendToServer;
            requestKm.WaitForResult = this.WaitForResult;
            requestKm.MarkingCode = this.MarkingCode;
            requestKm.PlannedStatus = this.PlannedStatus;
            requestKm.Quantity = this.MarkingQuantity;
            requestKm.MeasureOfQuantity = this.MeasureOfQuantity;
            if (this.FractionalQuantityNumerator > 0) {
                requestKm.FractionalQuantityNumerator = this.FractionalQuantityNumerator;
            }
            if (this.FractionalQuantityDenominator > 0) {
                requestKm.FractionalQuantityDenominator = this.FractionalQuantityDenominator;
            }
            const body = new RequestKmParameters();
            body.DeviceName = this.DeviceName;
            body.RequestKM = requestKm;
            await this.post("marking/km/request", body);
            this.MarkingCheck = this.readResult();
        }
        /** Получение результата проверки кода маркировки в ОИСМ. */
        async GetProcessingKMResult() {
            await this.get(`marking/km/result?${this.deviceQuery}`);
            this.MarkingProcessing = this.readResult();
            if (this.MarkingProcessing?.Guid) {
                this.RequestKmGuid = this.MarkingProcessing.Guid;
            }
        }
        /**
         * Подтверждение, будет ли ранее проверенный код маркировки фактически включён в
         * документ реализации. Действительно только в рамках открытой сессии регистрации.
         */
        async ConfirmKM() {
            const body = new RequestConfirmKm();
            body.DeviceName = this.DeviceName;
            body.GUID = this.RequestKmGuid;
            body.ConfirmationType = this.ConfirmationType;
            await this.post("marking/km/confirm", body);
        }
        /** Печать нефискального документа. */
        async PrintSlip() {
            await this.post("slip", this.slipBody());
        }
        /** Асинхронно поставить нефискальный документ в очередь печати. */
        async PrintSlipAsync() {
            await this.post("slip/async", this.slipBody());
        }
        // ===== Админ-API =====
        /** Версия сервера ККМ. */
        async GetVersion() {
            await this.get("version");
            if (typeof this.LastResult === "string") {
                this.ServerVersion = this.LastResult;
            }
            else if (this.LastResult !== undefined) {
                this.ServerVersion = String(this.LastResult);
            }
        }
        /**
         * Получение токена авторизации по логину и паролю.
         * Нужны AuthUserName и AuthPassword (по умолчанию Admin / Admin).
         */
        async GetUserToken() {
            if (!this.AuthUserName?.trim() || !this.AuthPassword?.trim()) {
                this.Ok = false;
                this.ErrorCode = -1;
                this.ErrorDescription = "Укажите AuthUserName и AuthPassword для получения токена.";
                return;
            }
            await this.get("user/token", true);
            this.UserToken = this.readResult();
            if (this.UserToken?.tokenId) {
                this.Token = this.UserToken.tokenId;
            }
        }
        /** Список пользователей сервера ККМ. */
        async GetUserList() {
            await this.get("user/list");
            this.Users = this.readResult() ?? [];
        }
        /** Добавление пользователя. */
        async AddUser() {
            const body = new UserProfileRequest();
            if (this.ServiceUser !== undefined)
                body.User = this.ServiceUser;
            await this.post("user", body);
        }
        /** Изменение пользователя. */
        async UpdateUser() {
            await this.put(`user?id=${encodeURIComponent(this.UserId)}`, this.ServiceUser);
        }
        /** Удаление пользователя. */
        async DeleteUser() {
            await this.delete(`user?id=${encodeURIComponent(this.UserId)}`);
        }
        /** Получение настроек службы печати. */
        async GetServiceSettings() {
            await this.get("service/settings");
            this.ServiceSettingsResult = this.readResult();
        }
        /** Сохранение настроек службы печати. */
        async SaveServiceSettings() {
            const body = new ServiceSettingsRequest();
            if (this.ServiceSettings !== undefined)
                body.ServiceSettings = this.ServiceSettings;
            await this.post("service/settings", body);
        }
        /** Добавление кассы на сервер. */
        async AddDevice() {
            const settings = this.DeviceSettings ?? new DeviceSettings();
            if (!settings.DeviceName?.trim())
                settings.DeviceName = this.DeviceName;
            const body = new DeviceSettingsRequest();
            body.DeviceName = settings.DeviceName;
            body.Settings = settings;
            await this.post("kkt", body);
        }
        /** Изменение настроек кассы. */
        async UpdateDevice() {
            const settings = this.DeviceSettings ?? new DeviceSettings();
            if (!settings.DeviceName?.trim())
                settings.DeviceName = this.DeviceName;
            const body = new DeviceSettingsRequest();
            body.DeviceName = settings.DeviceName;
            body.Settings = settings;
            await this.put("kkt", body);
        }
        /** Удаление кассы с сервера. */
        async DeleteDevice() {
            await this.delete(`kkt?device=${encodeURIComponent(this.DeviceName)}`);
        }
        /** Перезагрузка кассы. */
        async RebootDevice() {
            await this.post("kkt/reboot", this.checkBase());
        }
        /** Настройка шрифтов шаблона кассы. */
        async SetDeviceFont() {
            const settings = this.DeviceSettings;
            const body = new DeviceFontSettingsRequest();
            body.DeviceName = this.DeviceName;
            if (settings?.TemplateSettingH1)
                body.TemplateSettingH1 = settings.TemplateSettingH1;
            if (settings?.TemplateSettingH2)
                body.TemplateSettingH2 = settings.TemplateSettingH2;
            if (settings?.TemplateSettingH3)
                body.TemplateSettingH3 = settings.TemplateSettingH3;
            if (settings?.TemplateSettingH4)
                body.TemplateSettingH4 = settings.TemplateSettingH4;
            if (settings?.TemplateSettingH5)
                body.TemplateSettingH5 = settings.TemplateSettingH5;
            await this.post("kkt/font/setting", body);
        }
        /** Список пулов устройств. */
        async GetPoolList() {
            await this.get("pool/list");
            this.Pools = this.readResult() ?? [];
        }
        /** Список касс в пуле. */
        async GetDeviceListByPool() {
            await this.get(`kkt/list/byPool?pool=${encodeURIComponent(this.PoolName)}`);
            this.Devices = this.readResult() ?? [];
        }
        // ===== Асинхронные операции со сменой =====
        /** Асинхронное открытие смены. */
        async OpenShiftAsync() {
            await this.post("shift/open/async", this.checkBase());
        }
        /** Асинхронное закрытие смены. */
        async CloseShiftAsync() {
            await this.post("shift/z/async", this.checkBase());
        }
        /** Асинхронный X-отчёт. */
        async ReportXAsync() {
            await this.post("shift/x/async", this.checkBase());
        }
        /** Асинхронный отчёт о состоянии расчётов. */
        async ReportSettlementAsync() {
            await this.post("report/settlement/async", this.checkBase());
        }
        /** Асинхронное внесение наличных. */
        async CashInAsync() {
            await this.post("cashin/async", this.cashBody());
        }
        /** Асинхронная выемка наличных. */
        async CashOutAsync() {
            await this.post("cashout/async", this.cashBody());
        }
        // ===== Чеки, слипы, картинки =====
        /** Список чеков за период или смену. */
        async GetCheckList() {
            let query = `${this.deviceQuery}&from=${this.ShiftsFrom}&to=${this.ShiftsTo}`;
            if (this.ShiftNumber > 0) {
                query += `&shift=${this.ShiftNumber}`;
            }
            await this.get(`check/list?${query}`);
            this.Checks = this.readResult() ?? [];
        }
        /** Печать копии чека по данным фискального накопителя. */
        async PrintCheckCopyFn() {
            const body = new CheckCopyFnParameters();
            body.DeviceName = this.DeviceName;
            body.FnNumber = this.FnNumber;
            body.FiscalSign = this.FiscalSign;
            body.DocNumber = this.CheckNumber;
            await this.post("check/copy/fn", body);
        }
        /** Получение слипа по идентификатору документа. */
        async GetSlip() {
            await this.getDocumentById("slip");
        }
        /** Список слипов по кассе. */
        async GetSlipList() {
            await this.getCheckList("slip/list");
        }
        /** Получение картинки по имени. */
        async GetPicture() {
            await this.get(`picture?${this.deviceQuery}&id=${encodeURIComponent(this.PictureId)}`);
            if (this.Ok && typeof this.LastResult === "string") {
                this.PictureBase64Result = this.LastResult;
            }
        }
        /** Удаление картинки. */
        async DeletePicture() {
            await this.delete(`picture?${this.deviceQuery}&id=${encodeURIComponent(this.PictureId)}`);
        }
        // ===== Шаблоны печати и чека =====
        /** Создание шаблона печати. */
        async AddTemplate() {
            await this.post("template", this.TemplateParameters);
        }
        /** Изменение шаблона печати. */
        async UpdateTemplate() {
            await this.put("template", this.TemplateParameters);
        }
        /** Удаление шаблона печати. */
        async DeleteTemplate() {
            await this.delete(`template?id=${encodeURIComponent(this.TemplateName)}`);
        }
        /** Список шаблонов печати. */
        async GetTemplateList() {
            await this.get("template/list");
            this.Templates = this.readTemplateList();
        }
        /** Получение шаблона печати по имени. */
        async GetTemplate() {
            await this.get(`template?name=${encodeURIComponent(this.TemplateName)}`);
            this.PrintTemplate = this.readResult();
        }
        /** Создание шаблона чека. */
        async AddCheckTemplate() {
            await this.post("checkTemplate", this.checkTemplateBody());
        }
        /** Изменение шаблона чека. */
        async UpdateCheckTemplate() {
            await this.put("checkTemplate", this.checkTemplateBody());
        }
        /** Удаление шаблона чека. */
        async DeleteCheckTemplate() {
            await this.delete(`checkTemplate?id=${encodeURIComponent(this.TemplateName)}`);
        }
        /** Список шаблонов чека. */
        async GetCheckTemplateList() {
            await this.get("checkTemplate/list");
            this.CheckTemplates = this.readResult() ?? [];
        }
        /** Получение шаблона чека по имени. */
        async GetCheckTemplate() {
            await this.get(`checkTemplate?id=${encodeURIComponent(this.TemplateName)}`);
            this.CheckTemplate = this.readResult();
        }
        // ===== Очередь печати =====
        /** Состояние очереди печати. */
        async GetQueue() {
            await this.get("queue");
            this.Queue = this.readResult() ?? [];
        }
        /** Состояние задания в очереди. */
        async GetQueueTask() {
            await this.get(`queue/task?taskId=${encodeURIComponent(this.QueueTaskId)}`);
            this.QueueTask = this.readResult();
        }
        /** История обработки задания в очереди. */
        async GetQueueTaskHistory() {
            await this.get(`queue/task/history?taskId=${encodeURIComponent(this.QueueTaskId)}`);
            this.QueueTask = this.readResult();
            if (this.QueueTask) {
                this.OperationHistory = this.QueueTask.History.map((h) => {
                    const item = new OperationHistoryItem();
                    item.Time = h.Time;
                    item.State = h.State;
                    item.Description = h.Description;
                    return item;
                });
            }
        }
        /** Отмена задания в очереди. */
        async CancelQueueTask() {
            await this.delete(`queue/task?taskId=${encodeURIComponent(this.QueueTaskId)}`);
        }
        // ===== Маркировка (проверка кодов) =====
        /** Проверка кода маркировки через внешний сервис. */
        async VerifyMarking() {
            const body = new MarkingCodesRequest();
            body.DeviceName = this.DeviceName;
            body.Codes = [...this.MarkingCodes];
            await this.post("marking/km/verify", body);
            this.MarkingVerify = this.readResult();
        }
        /** Проверка кода маркировки через ТС ПИоТ. */
        async VerifyMarkingTsPiot() {
            const body = new MarkingCodesRequest();
            body.DeviceName = this.DeviceName;
            body.Codes = [...this.MarkingCodes];
            await this.post("marking/km/tspiot/verify", body);
            this.MarkingVerify = this.readResult();
        }
        /** Проверка кода маркировки через ЛМ ЧЗ. */
        async VerifyMarkingLmcz() {
            const body = new MarkingCodesRequest();
            body.DeviceName = this.DeviceName;
            body.Codes = [...this.MarkingCodes];
            await this.post("marking/km/lmcz/verify", body);
            this.MarkingVerify = this.readResult();
        }
        // ===== Фискализация кассы =====
        fiscalizationBody() {
            const source = this.FiscalizationParameters;
            const body = new FiscalizationRequest();
            this.fillBase(body);
            if (source === undefined)
                return body;
            if (source.RnNumber)
                body.RnNumber = source.RnNumber;
            if (source.TaxationSystems)
                body.TaxationSystems = source.TaxationSystems;
            if (source.Vatin)
                body.Vatin = source.Vatin;
            if (source.CompanyName)
                body.CompanyName = source.CompanyName;
            if (source.Fn)
                body.Fn = source.Fn;
            if (source.FfdVersionKkt)
                body.FfdVersionKkt = source.FfdVersionKkt;
            if (source.FfdVersionFn)
                body.FfdVersionFn = source.FfdVersionFn;
            if (source.RegistrationLabelCodes)
                body.RegistrationLabelCodes = source.RegistrationLabelCodes;
            if (source.OfdAddress)
                body.OfdAddress = source.OfdAddress;
            if (source.OfdPort)
                body.OfdPort = source.OfdPort;
            if (source.AutomaticNumber)
                body.AutomaticNumber = source.AutomaticNumber;
            if (source.SenderEmail)
                body.SenderEmail = source.SenderEmail;
            if (source.ReasonCode)
                body.ReasonCode = source.ReasonCode;
            if (source.IsmHost)
                body.IsmHost = source.IsmHost;
            if (source.IsmPort)
                body.IsmPort = source.IsmPort;
            if (source.FnsUrl)
                body.FnsUrl = source.FnsUrl;
            if (source.OfdVatin)
                body.OfdVatin = source.OfdVatin;
            if (source.OfdName)
                body.OfdName = source.OfdName;
            if (source.AgentTypes)
                body.AgentTypes = source.AgentTypes;
            body.IsBsoSign = source.IsBsoSign;
            body.IsMarking = source.IsMarking;
            body.IsPawnshop = source.IsPawnshop;
            body.IsAssurance = source.IsAssurance;
            body.IsAutomatic = source.IsAutomatic;
            body.IsVending = source.IsVending;
            body.IsAutomaticPrinter = source.IsAutomaticPrinter;
            body.IsOnline = source.IsOnline;
            body.IsLottery = source.IsLottery;
            body.IsGambling = source.IsGambling;
            body.IsExcisable = source.IsExcisable;
            body.IsService = source.IsService;
            body.IsEncrypted = source.IsEncrypted;
            body.IsOffline = source.IsOffline;
            body.IsCateringServices = source.IsCateringServices;
            body.IsWholesaleTrade = source.IsWholesaleTrade;
            if (source.SaleAddress)
                body.SaleAddress = source.SaleAddress;
            if (source.SaleLocation)
                body.SaleLocation = source.SaleLocation;
            return body;
        }
        /** Фискализация кассы. */
        async Fiscalization() {
            await this.post("fiscalization", this.fiscalizationBody());
        }
        /** Асинхронная фискализация кассы. */
        async FiscalizationAsync() {
            await this.post("fiscalization/async", this.fiscalizationBody());
        }
        /** Результат фискализации по идентификатору документа. */
        async GetFiscalization() {
            await this.getDocumentById("fiscalization");
            this.FiscalizationDocument = this.readResult();
        }
        /** Список операций фискализации по кассе. */
        async GetFiscalizationList() {
            await this.get(`fiscalization/list?${this.deviceQuery}`);
            this.Fiscalizations = this.readResult() ?? [];
        }
        // ===== Операции (новая модель, заменяет старый GetLastOperation) =====
        /**
         * Последняя операция из базы. tasktype — PaymentType (CheckType),
         * isProcessed — IsProcessed.
         */
        async GetOperationLast() {
            const processed = this.IsProcessed ? "true" : "false";
            await this.get(`operation/last?tasktype=${this.PaymentType}&isProcessed=${processed}`);
            this.applyOperation(this.readResult());
        }
        /** Операция по идентификатору документа. */
        async GetOperation() {
            await this.get(`operation?${this.docIdQuery}`);
            this.applyOperation(this.readResult());
        }
        /** История операции по идентификатору документа. */
        async GetOperationHistory() {
            await this.get(`operation/history?${this.docIdQuery}`);
            this.OperationHistory = this.readResult() ?? [];
        }
        /** TLV-данные операции. */
        async GetOperationTlv() {
            await this.get(`operation/tlv?${this.docIdQuery}`);
            if (this.Ok && typeof this.LastResult === "string") {
                this.OperationTlv = this.LastResult;
            }
        }
        /** Данные маркировки операции. */
        async GetOperationKm() {
            await this.get(`operation/km?${this.docIdQuery}`);
            this.OperationKm = this.readResult() ?? [];
        }
        /** Связанные операции. */
        async GetOperationRelated() {
            await this.get(`operation/related?${this.docIdQuery}`);
            this.RelatedOperations = this.readResult() ?? [];
        }
        /** Список операций за период. */
        async GetOperationList() {
            await this.get(`operation/list?from=${this.ShiftsFrom}&to=${this.ShiftsTo}`);
            this.Operations = this.readResult() ?? [];
        }
    };
}
