export class DeviceSettingsRequest {
    DeviceName;
    Settings;
}
export class ServiceSettingsRequest {
    ServiceSettings;
}
export class UserProfileRequest {
    User;
}
export class DeviceFontSettingsRequest {
    DeviceName;
    TemplateSettingH1;
    TemplateSettingH2;
    TemplateSettingH3;
    TemplateSettingH4;
    TemplateSettingH5;
}
export class CheckTemplateRequest {
    Name;
    Document;
}
export class CheckTemplateDocumentRequest {
    PaymentType = 0;
    TaxVariant = 0;
    Customer;
    SenderEmail;
    SaleAddress;
    SaleLocation;
    Positions;
    Payments;
    ElectronicPaymentInfo;
    Electronically = false;
    OperationalAttribute;
    IndustryAttribute;
    UserAttribute;
    TimeZone;
    OperationOnline = false;
    AdditionalAttribute;
    CorrectionData;
}
export class CheckCopyFnParameters {
    DeviceName;
    FnNumber;
    FiscalSign;
    DocNumber = 0;
}
export class MarkingCodesRequest {
    DeviceName;
    Codes = [];
}
