/**Настройки кассы на сервере ККМ. */
export class DeviceSettings {
    /**Имя кассы на сервере ККМ (уникальный идентификатор устройства). */
    DeviceName = "";
    /**Тип драйвера ККТ. Используйте enum <see cref="DeviceType"/>. */
    DeviceType;
    /**<c>true</c> — устройство доступно для печати; <c>false</c> — недоступно.  */
    Available = false;
    /**Способ связи с ККТ. Используйте enum <see cref="ConnectionMethod"/>  */
    /**(Com — COM-порт, TcpIp — сеть). */
    MethodConnection;
    /**Номер COM-порта. Используется при <see cref="ConnectionMethod.Com"/>. */
    PortNumber = 0;
    /**Скорость COM-порта (бод). Пример: <c>9600</c>, <c>115200</c>.  */
    BaudRate = 0;
    /**IP-адрес ККТ. Используется при <see cref="ConnectionMethod.TcpIp"/>.  */
    IpAddress = "";
    /**TCP-порт ККТ. Используется при <see cref="ConnectionMethod.TcpIp"/>.  */
    TcpPort = 0;
    /**Пароль пользователя ККТ.  */
    Password = "";
    /**Пароль администратора / доступ к настройкам ККТ.  */
    AccessPassword = "";
    /**Заводской номер ККТ.  */
    SerialNumber = "";
    /**ИНН организации-пользователя ККТ.  */
    Vatin = "";
    /**Наименование организации.  */
    OrganizationName = "";
    /**Адрес места осуществления расчётов. */
    SaleAddress = "";
    /**Место расчётов (краткое наименование: офис, торговый зал и т.п.). */
    ClientSaleLocation = "";
    /**Имя кассира по умолчанию для этой кассы.  */
    Cashier = "";
    /**ИНН кассира по умолчанию. */
    CashierVatin = "";
    /**Email отправителя чека (тег 1117).  */
    SenderEmail = "";
    /**Таймаут соединения с ККТ, миллисекунды.  */
    TimeoutConnection = 0;
    /**Таймаут ожидания завершения печати, миллисекунды.  */
    TimeoutWaitForPrinting = 0;
    /**DNS-имя или IP-адрес сервера ОФД. */
    OfdAddress = "";
    /**TCP-порт сервера ОФД.  */
    OfdPort = 0;
    /**Имя пула устройств, в который входит касса (если используется пул). */
    Pool = "";
    /**Параметр шаблона печати H1.  */
    TemplateSettingH1 = "";
    /**Параметр шаблона печати H2.  */
    TemplateSettingH2 = "";
    /**Параметр шаблона печати H3.  */
    TemplateSettingH3 = "";
    /**Параметр шаблона печати H4.  */
    TemplateSettingH4 = "";
    /**Параметр шаблона печати H5.  */
    TemplateSettingH5 = "";
}
