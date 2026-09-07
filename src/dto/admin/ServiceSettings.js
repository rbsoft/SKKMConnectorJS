
/** Настройки службы печати. */
export class ServiceSettings {
    /**TCP-порт WCF-службы сервера ККМ. */
    WcfServicePort = 0;
    /**TCP-порт веб-службы (HTTP API). */
    WebServicePort = 0;
    /**Таймаут ожидания ответа службы (строка в формате, ожидаемом сервером). */
    ServiceTimeOut = "";
    /**Настройки прокси-сервера.  */
    ProxyServerSettings;
    /**Максимальное число заданий в очереди печати. */
    MaxQueueSize = 0;
    /** true — повторять печать при ошибке; false — не повторять. */
    RepeatPrintingOnError = false;
}
