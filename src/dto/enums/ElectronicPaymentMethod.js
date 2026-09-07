/**Признак способа оплаты безналичными */
export var ElectronicPaymentMethod;
(function (ElectronicPaymentMethod) {
    /**Предоплата 100%. */
    ElectronicPaymentMethod[ElectronicPaymentMethod["FullPrepayment"] = 0] = "FullPrepayment";
    /**Предоплата. */
    ElectronicPaymentMethod[ElectronicPaymentMethod["PartialPrepayment"] = 1] = "PartialPrepayment";
    /** Аванс. */
    ElectronicPaymentMethod[ElectronicPaymentMethod["Advance"] = 2] = "Advance";
    /**Полный расчёт. */
    ElectronicPaymentMethod[ElectronicPaymentMethod["FullPayment"] = 3] = "FullPayment";
    /**Частичный расчёт и кредит. */
    ElectronicPaymentMethod[ElectronicPaymentMethod["PartialPaymentAndCredit"] = 4] = "PartialPaymentAndCredit";
    /**Передача в кредит. */
    ElectronicPaymentMethod[ElectronicPaymentMethod["CreditTransfer"] = 5] = "CreditTransfer";
    /**Оплата кредита. */
    ElectronicPaymentMethod[ElectronicPaymentMethod["CreditPayment"] = 6] = "CreditPayment";
})(ElectronicPaymentMethod || (ElectronicPaymentMethod = {}));
