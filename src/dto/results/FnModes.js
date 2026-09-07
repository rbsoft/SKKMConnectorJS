/** Режимы работы ККТ. */
export class FnModes {
    /** Принтер в автомате. */
    PrinterAutomatic = false;
    /** Автономный режим (без передачи в ОФД). */
    OfflineMode = false;
    /** Признак расчетов за услуги. */
    ServiceSign = false;
    /** Признак формирования БСО. */
    BsoSign = false;
    /** ККТ для расчетов только в Интернет. */
    CalcOnlineSign = false;
    /** Шифрование данных. */
    DataEncryption = false;
    /** Продажа подакцизного товара. */
    SaleExcisableGoods = false;
    /** Признак проведения азартных игр. */
    SignOfGambling = false;
    /** Признак проведения лотереи. */
    SignOfLottery = false;
    /** Ломбард. */
    Pawnshop = false;
    /** Страхование. */
    Assurance = false;
    /** Продажа маркированного товара. */
    Marking = false;
    /** Вендинговый автомат. */
    VendingMachine = false;
    /** Общественное питание. */
    CateringServices = false;
    /** Оптовая торговля. */
    WholesaleTrade = false;
    /** Автоматический режим. */
    AutomaticMode = false;
}
