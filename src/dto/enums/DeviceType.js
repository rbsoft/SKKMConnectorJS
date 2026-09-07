/** Тип драйвера устройства.*/
export var DeviceType;
(function (DeviceType) {
    /**Shtrih.*/
    DeviceType[DeviceType["Shtrih"] = 1] = "Shtrih";
    /**1С(4.7).*/
    DeviceType[DeviceType["Native1C"] = 2] = "Native1C";
    /**Atol.*/
    DeviceType[DeviceType["AtolFRv10"] = 3] = "AtolFRv10";
    /**RrElectro.*/
    DeviceType[DeviceType["RrElectro"] = 4] = "RrElectro";
    /**1С(5.0).*/
    DeviceType[DeviceType["Native1C5000"] = 5] = "Native1C5000";
    /**Эмулятор.*/
    DeviceType[DeviceType["EmulatorFR"] = 100] = "EmulatorFR";
})(DeviceType || (DeviceType = {}));
