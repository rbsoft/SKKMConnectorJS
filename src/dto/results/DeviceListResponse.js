/**
 * Элемент списка ККТ.
 */
export class DeviceListResponse {
    /** Имя устройства. @type {string | null} */
    DeviceName = null;

    /** Тип драйвера. @type {number} */
    Driver = 0;

    /** Имя пула, в который входит устройство. @type {string | null} */
    Pool = null;

    /** Описание статуса устройства. @type {string | null} */
    DeviceStatusDescription = null;

    /**
     * @param {Partial<DeviceListResponse>} [init]
     */
    constructor(init) {
        if (init) {
            Object.assign(this, init);
        }
    }
}
