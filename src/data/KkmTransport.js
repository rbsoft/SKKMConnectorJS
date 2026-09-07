import { ResponseResult } from "../data/ResponseResult.js";

const API_PATH = "/PrintService/api/v4/";
const JSON_MEDIA_TYPE = "application/json";
const DEFAULT_TIMEOUT_MS = 60_000;
/** HTTP-транспорт к серверу ККМ.*/
export class KkmTransport {
    host = "localhost";
    port = 4398;
    useHttps = false;
    token;
    terminalId;
    /** Логин/пароль для Basic Auth (используется при получении токена по логину/паролю). */
    basicAuthUser;
    basicAuthPassword;
    /** Таймаут запроса в миллисекундах. */
    timeoutMs = DEFAULT_TIMEOUT_MS;
    disposed = false;
    /** Контроллер текущего выполняющегося запроса — нужен для cancelCurrent(). */
    currentAbort;
    async get(path, useBasicAuth = false) {
        return this.send("GET", path, undefined, useBasicAuth);
    }
    async post(path, body) {
        return this.send("POST", path, body, false);
    }
    async put(path, body) {
        return this.send("PUT", path, body, false);
    }
    async delete(path) {
        return this.send("DELETE", path, undefined, false);
    }
    /** Отменяет текущий выполняющийся запрос, если он есть. */
    cancelCurrent() {
        this.currentAbort?.abort();
    }
    /** Закрывает транспорт. После вызова все запросы будут отклонены . */
    dispose() {
        this.disposed = true;
    }
    async send(method, relativeUrl, body, useBasicAuth) {
        if (this.disposed) {
            return this.failResult(-1, "Коннектор закрыт. Создайте новый ServerKkm.");
        }
        if (!this.host || this.host.trim().length === 0 || this.port < 1 || this.port > 65535) {
            return this.failResult(-1, "Укажите Host и Port сервера ККМ.");
        }
        const url = this.requestUri(relativeUrl);
        const headers = this.buildHeaders(method, useBasicAuth);
        let requestBody;
        if (body !== undefined && method !== "GET" && method !== "DELETE") {
            requestBody = JSON.stringify(body, null, 2);
        }
        const timeoutMs = this.timeoutMs > 0 ? this.timeoutMs : DEFAULT_TIMEOUT_MS;
        const timeoutController = new AbortController();
        const timeoutHandle = setTimeout(() => timeoutController.abort(), timeoutMs);
        // Отдельный контроллер под ручную отмену через cancelCurrent() —
        // хранится на транспорте, чтобы ServerKkm.cancel() мог его найти.
        const cancelController = new AbortController();
        this.currentAbort = cancelController;
        const signal = anySignal([timeoutController.signal, cancelController.signal]);
        const init = { method, headers, signal };
        if (requestBody !== undefined) {
            init.body = requestBody;
        }
        try {
            const response = await fetch(url, init);
            const responseBody = await response.text();
            const statusCode = response.status;
            if (!responseBody || responseBody.trim().length === 0) {
                return this.failResult(statusCode, this.describeHttpError(statusCode, response.statusText));
            }
            try {
                const parsed = JSON.parse(responseBody);
                return this.toResponseResult(parsed);
            }
            catch {
                return this.failResult(statusCode, this.describeHttpError(statusCode, "некорректный ответ сервера"));
            }
        }
        catch (err) {
            if (err instanceof DOMException && err.name === "AbortError") {
                if (cancelController.signal.aborted) {
                    return this.failResult(-3, "Запрос отменён");
                }
                return this.failResult(-2, "Превышено время ожидания ответа сервера");
            }
            const message = err instanceof Error ? err.message : String(err);
            return this.failResult(-1, `Ошибка соединения: ${message}`);
        }
        finally {
            clearTimeout(timeoutHandle);
            if (this.currentAbort === cancelController) {
                this.currentAbort = undefined;
            }
        }
    }
    /**
     * Собирает полный URL: схема + host + port + ApiPath + path + query.
     * Query-строка переносится как есть, без повторного кодирования.
     */
    requestUri(relativeUrl) {
        const queryStart = relativeUrl.indexOf("?");
        const path = queryStart < 0 ? relativeUrl : relativeUrl.slice(0, queryStart);
        const query = queryStart < 0 ? "" : relativeUrl.slice(queryStart + 1);
        const scheme = this.useHttps ? "https" : "http";
        const trimmedApiPath = API_PATH.replace(/\/+$/, "");
        const trimmedPath = path.replace(/^\/+/, "");
        const fullPath = `${trimmedApiPath}/${trimmedPath}`;
        return `${scheme}://${this.host}:${this.port}${fullPath}${query ? `?${query}` : ""}`;
    }
    buildHeaders(method, useBasicAuth) {
        const headers = {};
        if (method !== "GET" && method !== "DELETE") {
            headers["Content-Type"] = JSON_MEDIA_TYPE;
        }
        if (useBasicAuth) {
            const user = this.basicAuthUser ?? "";
            const password = this.basicAuthPassword ?? "";
            headers["Authorization"] = `Basic ${btoa(`${user}:${password}`)}`;
        }
        else {
            if (this.token) {
                headers["api_key"] = this.token;
            }
            if (this.terminalId) {
                headers["TerminalId"] = this.terminalId;
            }
        }
        return headers;
    }
    /**Приводит "сырой" распарсенный JSON к ResponseResult<unknown>.*/
    toResponseResult(raw) {
        const result = new ResponseResult();
        if (raw && typeof raw === "object") {
            const obj = raw;
            const findKey = (name) => Object.keys(obj).find((k) => k.toLowerCase() === name.toLowerCase());
            const codeKey = findKey("Code");
            const descKey = findKey("Description");
            const successKey = findKey("Success");
            const resultKey = findKey("Result");
            if (codeKey !== undefined)
                result.Code = Number(obj[codeKey]) || 0;
            if (descKey !== undefined && obj[descKey] !== null) {
                result.Description = String(obj[descKey]);
            }
            if (successKey !== undefined)
                result.Success = Boolean(obj[successKey]);
            if (resultKey !== undefined && obj[resultKey] !== null) {
                result.Result = obj[resultKey];
            }
        }
        return result;
    }
    failResult(code, description) {
        const result = new ResponseResult();
        result.Success = false;
        result.Code = code;
        result.Description = description;
        return result;
    }
    describeHttpError(statusCode, fallback) {
        switch (statusCode) {
            case 401:
                return "Ошибка авторизации. Укажите токен или включите анонимный доступ на сервере ККМ.";
            case 403:
                return "Доступ запрещён. Проверьте токен API.";
            default:
                return `Ошибка HTTP ${statusCode}: ${fallback}`;
        }
    }
}
/** Объединяет несколько AbortSignal в один — тот, что сработает первым,отменяет общий сигнал.*/
function anySignal(signals) {
    const controller = new AbortController();
    for (const signal of signals) {
        if (signal.aborted) {
            controller.abort();
            break;
        }
        signal.addEventListener("abort", () => controller.abort(), { once: true });
    }
    return controller.signal;
}
