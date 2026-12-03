# SKKM Connector JavaScript

Библиотека `RBSoftSkkm` — обёртка над REST API Сервера ККМ для приложений на JavaScript (Node.js 18+ и браузер, без TypeScript).

## Возможности

- **Полное покрытие REST API Сервера ККМ 4.0**.
- **Объектный доступ к функциям Сервера ККМ** — программисту нет необходимости выполнять запросы к REST API вручную, требуется создать объект `SkkmConnector` и вызывать его методы.

Полный список методов и какие свойства они изменяют — в [Методы](Методы.md). Примеры их использования и вывода — в [Примеры использования.md](Примеры%20использования.md).

## Требования

- Node.js 18+ (встроенный `fetch`) или современный браузер
- Сервер ККМ 4.0 (порт по умолчанию `4398`)
- `Token` — только если на сервере выключен анонимный доступ

## Использование

Один экземпляр `SkkmConnector` — одна рабочая сессия.

1. Задайте подключение: адрес, токен, имя кассы, кассира.
2. Перед новым чеком вызовите `NewCheck` — очистятся позиции, оплаты, покупатель и коррекция. Кассир, `PaymentType` и `TaxVariant` не сбрасываются.
3. Заполните свойства под операцию.
4. Вызовите метод.
5. При ошибке читайте `ErrorCode` и `ErrorDescription`.

```js
if (!(await connector.PrintCheck())) {
    throw new Error(`${connector.ErrorCode}: ${connector.ErrorDescription}`);
}
```

Ограничения:

- коннектор не проверяет состав чека;
- текущий запрос можно прервать методом `Cancel()`;
- после `Dispose()` экземпляр использовать нельзя.

### Параметры подключения

| Свойство     | Тип    | Обязательный | По умолчанию   | Назначение                                                                                                     |
| ------------ | ------ | ------------ | -------------- | -------------------------------------------------------------------------------------------------------------- |
| Address      | string | +            | localhost:4398 | Адрес сервера ККМ (`хост` или `хост:порт`). Порт можно опустить — тогда 4398.                                  |
| Token        | string | -            |                | Токен авторизации (`api_key`). <br>Если включён анонимный доступ к REST API, то указывать токен необязательно. |
| DeviceName   | string | +            |                | Имя устройства на сервере                                                                                      |
| CashierName  | string | -            |                | ФИО кассира                                                                                                    |
| CashierVatin | string | -            |                | ИНН кассира                                                                                                    |
| TerminalId   | string | -            |                | Идентификатор рабочего места (`terminalId`)                                                                    |

### Примеры

#### Получение подробной информации о ККТ

```js
import { SkkmConnector } from "RBSoftSkkm";

const connector = new SkkmConnector();
connector.Address = "localhost";
connector.DeviceName = "Emulator";
connector.Token = "a6261fa7-6675-41c6-a9f5-cee920e1d71c";

if (await connector.GetKktInfo()) {
    console.log(`ФФД: ${connector.DeviceFfdVersion}, строка: ${connector.DeviceLineLength}`);
} else {
    console.log(`${connector.ErrorCode}: ${connector.ErrorDescription}`);
}
connector.Dispose();
```

#### Открытие смены

```js
import { SkkmConnector } from "RBSoftSkkm";

const connector = new SkkmConnector();
connector.Address = "localhost";
connector.DeviceName = "Emulator";
connector.CashierName = "Иванов И.В.";
connector.CashierVatin = "520205004556";

if (await connector.OpenShift()) {
    console.log(`Смена открыта: ${connector.ShiftNumber}`);
} else {
    console.log(`${connector.ErrorCode}: ${connector.ErrorDescription}`);
}
connector.Dispose();
```

#### Чек прихода

```js
import {
    SkkmConnector,
    CheckType,
    TaxSystem,
    TaxRate,
    SignCalculationObject,
    SignMethodCalculation,
    MeasureOfQuantity,
} from "RBSoftSkkm";

const connector = new SkkmConnector();
connector.Address = "localhost";
connector.DeviceName = "Emulator";
connector.CashierName = "Иванов И.В.";

connector.NewCheck(CheckType.Sale, TaxSystem.Osn);

connector.AddPosition(
    "Кофе",
    2,
    50,
    100,
    TaxRate.Vat22,
    SignCalculationObject.Goods,
    SignMethodCalculation.FullPayment,
    MeasureOfQuantity.Piece
);

connector.Cash = 100;

if (await connector.PrintCheck()) {
    console.log(`ФП: ${connector.FiscalSign}, смена: ${connector.ShiftNumber}, DocId: ${connector.DocId}`);
} else {
    console.log(`${connector.ErrorCode}: ${connector.ErrorDescription}`);
}
connector.Dispose();
```

## Установка

### Собрать пакет (`.tgz`)

Из корня репозитория:

```bash
npm pack
```

В каталоге появится архив `RBSoftSkkm-1.34.42.tgz`. Версию задаёт поле `version` в `package.json`.

### Подключить локальный пакет

```bash
npm install /путь/до/коннектора/RBSoftSkkm-1.34.42.tgz
```

### Ссылка на проект

Когда коннектор лежит рядом и правится вместе с приложением:

```json
{
  "dependencies": {
    "RBSoftSkkm": "file:../skkmconnectorjs"
  }
}
```
