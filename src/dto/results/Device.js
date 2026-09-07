/** Описание ККМ. */
export class Device {
    /** Часовая зона. */
    TimeZone = 0;
    /** Фискальный режим. */
    IsFiscal = false;
    /** Ширина чековой ленты. */
    LineLength = 0;
    /** Ширина чековой ленты в пикселях. */
    LineLengthPixels = 0;
    /** Версия ФФД. */
    FfdVersion;
    /** Версия ФФД ФН. */
    FnFfdVersion;
    /** Тип устройства. */
    DeviceClass = 0;
    /** Название модели. */
    Model;
    /** Заводской номер ККТ. */
    SerialNumber;
    /** Версия прошивки. */
    FirmwareVersion;
    /** Версия конфигурации прошивки устройства. */
    ConfigurationVersion;
    /** Массив лицензий ККТ. */
    KktLicenses;
}
