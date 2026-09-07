import { ShiftState } from "../enums/ShiftState.js";

/** Состояние ККТ. */
export class KktStatus {
    /** Присутствует ли фискальный накопитель. */
    IsFnPresent = false;
    /** Находится ли фискальный накопитель в состоянии ошибки. */
    IsFnError = false;
    /** Доступна ли информационная система маркировки. */
    IsIsmDisconnected = false;
    /** Доступен ли оператор фискальных данных. */
    IsOfdDisconnected = false;
    /** Предупреждения ФН. */
    Warnings;
    /** Номер смены. */
    ShiftNumber = 0;
    /** Номер фискального документа. */
    DocNumber = 0;
    /** Фискальный режим. */
    IsFiscal = false;
    /** Смена открыта. */
    IsShiftOpened = false;
    /** Смена истекла. */
    IsShiftExpired = false;
    /** Время получения данных. */
    ComputerTime = new Date().toISOString();
    /** Время в часах устройства. */
    DeviceTime = new Date().toISOString();
    /** Открыт денежный ящик. */
    IsDrawerOpened = false;
    /** Наличие чековой ленты. */
    IsCheckPaperPresent = false;
    /** Открыта ли крышка. */
    IsCoverOpened = false;
    /** Аккумулятор разряжен. */
    IsBatteryLow = false;
    /** Открытый документ. */
    IsOpenDocument = false;
    /** Ширина чековой ленты. */
    LineLength = 0;
    /**
     * Состояние смены по флагам: закрыта / открыта / истекла.
     */
    get ShiftState() {
        if (this.IsShiftExpired)
            return ShiftState.Expired;
        if (this.IsShiftOpened)
            return ShiftState.Opened;
        return ShiftState.Closed;
    }
}
