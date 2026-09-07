import { DeviceType } from "../enums/DeviceType.js";
/** Элемент списка ККТ. */
export class DeviceListResponse {
    /** Имя устройства. */
    DeviceName;
    /** Тип драйвера. */
    Driver = DeviceType.Shtrih;
    /** Имя пула, в который входит устройство. */
    Pool;
    /** Описание статуса устройства. */
    DeviceStatusDescription;
}
