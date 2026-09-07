/**Признак агента (тег 1222 ФФД).*/
export var AgentType;
(function (AgentType) {
    /**Банковский платёжный агент.*/
    AgentType[AgentType["BankPaymentAgent"] = 0] = "BankPaymentAgent";
    /**Банковский платёжный субагент.*/
    AgentType[AgentType["BankPaymentSubagent"] = 1] = "BankPaymentSubagent";
    /**Платёжный агент. */
    AgentType[AgentType["PaymentAgent"] = 2] = "PaymentAgent";
    /**Платёжный субагент. */
    AgentType[AgentType["PaymentSubagent"] = 3] = "PaymentSubagent";
    /**Поверенный. */
    AgentType[AgentType["Attorney"] = 4] = "Attorney";
    /**Комиссионер. */
    AgentType[AgentType["Commissioner"] = 5] = "Commissioner";
    /**Агент (иной тип). */
    AgentType[AgentType["Agent"] = 6] = "Agent";
})(AgentType || (AgentType = {}));
