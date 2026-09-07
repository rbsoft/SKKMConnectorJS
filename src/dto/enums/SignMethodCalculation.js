/**Признак способа расчёта (тег 1214 ФФД). */
export var SignMethodCalculation;
(function (SignMethodCalculation) {
    /**Не применяется. */
    SignMethodCalculation[SignMethodCalculation["NotApplicable"] = 0] = "NotApplicable";
    /**Предоплата полная. */
    SignMethodCalculation[SignMethodCalculation["FullPrepayment"] = 1] = "FullPrepayment";
    /**Предоплата частичная. */
    SignMethodCalculation[SignMethodCalculation["PartialPrepayment"] = 2] = "PartialPrepayment";
    /**Аванс. */
    SignMethodCalculation[SignMethodCalculation["Advance"] = 3] = "Advance";
    /**Полная оплата. */
    SignMethodCalculation[SignMethodCalculation["FullPayment"] = 4] = "FullPayment";
    /**Частичная оплата и кредит. */
    SignMethodCalculation[SignMethodCalculation["PartialPaymentAndCredit"] = 5] = "PartialPaymentAndCredit";
    /**Передача в кредит. */
    SignMethodCalculation[SignMethodCalculation["CreditTransfer"] = 6] = "CreditTransfer";
    /**Оплата кредита. */
    SignMethodCalculation[SignMethodCalculation["CreditPayment"] = 7] = "CreditPayment";
})(SignMethodCalculation || (SignMethodCalculation = {}));
