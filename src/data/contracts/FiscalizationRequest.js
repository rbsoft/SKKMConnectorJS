import { CheckbaseParameters } from "./CheckbaseParameters.js";
/** Тело запроса фискализации ККТ. */
export class FiscalizationRequest extends CheckbaseParameters {
    /** Регистрационный номер ККТ. */
    RnNumber;
    /** Коды систем налогообложения через запятую. */
    TaxationSystems;
    /** ИНН организации. */
    Vatin;
    /** Название организации. */
    CompanyName;
    /** Заводской номер ФН. */
    Fn;
    /** Версия ФФД ККТ. */
    FfdVersionKkt;
    /** Версия ФФД ФН. */
    FfdVersionFn;
    /** Коды причин изменения сведений о ККТ. */
    RegistrationLabelCodes;
    /** Адрес ОФД. */
    OfdAddress;
    /** Порт ОФД. */
    OfdPort;
    /** Номер автоматического устройства для расчётов. */
    AutomaticNumber;
    /** Email отправителя чека. */
    SenderEmail;
    /** Код причины перерегистрации. */
    ReasonCode;
    /** Хост ИСМ. */
    IsmHost;
    /** Порт ИСМ. */
    IsmPort;
    /** Адрес сайта ФНС. */
    FnsUrl;
    /** ИНН ОФД. */
    OfdVatin;
    /** Название ОФД. */
    OfdName;
    /** Коды признаков агента через запятую. */
    AgentTypes;
    /** Признак формирования АС БСО. */
    IsBsoSign;
    /** Признак торговли маркированными товарами. */
    IsMarking;
    /** Признак ломбардной деятельности. */
    IsPawnshop;
    /** Признак страховой деятельности. */
    IsAssurance;
    /** Признак автоматического режима. */
    IsAutomatic;
    /** Признак применения в торговом автомате. */
    IsVending;
    /** Признак установки принтера в автомате. */
    IsAutomaticPrinter;
    /** Признак расчётов только в интернете. */
    IsOnline;
    /** Признак проведения лотерей. */
    IsLottery;
    /** Признак проведения азартных игр. */
    IsGambling;
    /** Признак продажи подакцизных товаров. */
    IsExcisable;
    /** Признак расчётов за услуги. */
    IsService;
    /** Признак шифрования данных. */
    IsEncrypted;
    /** Признак автономного режима. */
    IsOffline;
    /** Признак общественного питания. */
    IsCateringServices;
    /** Признак оптовой торговли. */
    IsWholesaleTrade;
    /** Адрес расчётов. */
    SaleAddress;
    /** Место расчётов. */
    SaleLocation;
}
