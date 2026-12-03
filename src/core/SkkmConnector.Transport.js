import { isPlainObject, jsonBool, jsonInt, jsonStr } from "./SkkmConnector.Response.js";

const API_PATH = "/PrintService/api/v4/";
const DEFAULT_PORT = 4398;

const HTML_ENTITIES = {
    "&quot;": '"',
    "&apos;": "'",
    "&#39;": "'",
    "&amp;": "&",
    "&lt;": "<",
    "&gt;": ">",
    "&nbsp;": " ",
};

/**
 * Декодирует базовые HTML-сущности (`&quot;`, `&#1053;`, `&#x41D;` и др.).
 * @param {string} html
 * @returns {string}
 */
function htmlDecode(html) {
    return html
        .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => String.fromCodePoint(Number.parseInt(hex, 16)))
        .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(Number.parseInt(dec, 10)))
        .replace(/&(quot|apos|amp|lt|gt|nbsp|#39);/gi, (match) => HTML_ENTITIES[match.toLowerCase()] ?? match);
}

/**
 * Разбирает `Address` на хост и порт (по умолчанию 4398).
 * @param {string} address
 * @returns {[string, number]}
 */
export function parseAddress(address) {
    const value = (address ?? "").trim();
    if (value.length === 0) {
        return ["localhost", DEFAULT_PORT];
    }

    const separator = value.lastIndexOf(":");
    if (separator < 0) {
        return [value, DEFAULT_PORT];
    }

    const portPart = value.slice(separator + 1);
    if (!/^\d+$/.test(portPart)) {
        return [value, DEFAULT_PORT];
    }
    const port = Number.parseInt(portPart, 10);
    if (port < 1 || port > 65535) {
        return [value, DEFAULT_PORT];
    }

    const host = separator === 0 ? "localhost" : value.slice(0, separator);
    return [host, port];
}

/**
 * Текст ошибки HTTP.
 * @param {string} host
 * @param {number} port
 * @param {number} status
 * @returns {string}
 */
export function httpStatusError(host, port, status) {
    let text = `${host}:${port} Код ошибки: ${status}.`;
    if (status === 401) {
        text += " Авторизация не пройдена.";
    } else if (status === 404) {
        text += " Ресурс не найден на сервере.";
    } else if (status === 500) {
        text += " Сбой на сервере.";
    }
    return text;
}

/**
 * Текст ошибки из тела: JSON `Description` или фраза в кавычках из абзаца `<p>...</p>` страницы ошибки.
 * @param {string} body
 * @returns {string | null}
 */
export function errorText(body) {
    if (!body || body.trim().length === 0) {
        return null;
    }

    const trimmed = body.replace(/^[\uFEFF \t\r\n]+/, "");
    if (trimmed.startsWith("{")) {
        try {
            const doc = JSON.parse(trimmed);
            const description = isPlainObject(doc) ? jsonStr(doc, "Description") : "";
            return description.length > 0 ? description : null;
        } catch {
            return null;
        }
    }

    const lower = body.toLowerCase();
    const paragraph = "<p>";
    let from = lower.indexOf(paragraph);
    if (from < 0) {
        return null;
    }
    from += paragraph.length;
    const to = lower.indexOf("</p>", from);
    if (to < 0) {
        return null;
    }

    let text = htmlDecode(body.slice(from, to));
    const quote = text.indexOf('"');
    if (quote >= 0) {
        const end = text.indexOf('"', quote + 1);
        if (end >= 0) {
            text = text.slice(quote + 1, end);
        }
    }
    text = text.trim();
    return text.length > 0 ? text : null;
}

/**
 * Выполняет HTTP-запрос к Серверу ККМ.
 * @param {{ Address: string, Token: string, TerminalId: string }} conn
 * @param {boolean} disposed
 * @param {string} method
 * @param {string} path
 * @param {Record<string, unknown> | null} body
 * @param {AbortSignal} signal
 * @returns {Promise<{ ok: boolean, code: number, description: string, doc: Record<string, unknown> | null }>}
 */
export async function sendHttp(conn, disposed, method, path, body, signal) {
    if (disposed) {
        return {
            ok: false,
            code: -1,
            description: "Коннектор закрыт. Создайте новый SkkmConnector.",
            doc: null,
        };
    }

    const [host, port] = parseAddress(conn.Address);
    const url = `http://${host}:${port}${API_PATH}${path}`;
    /** @type {Record<string, string>} */
    const headers = {
        api_key: conn.Token ?? "",
        terminalId: conn.TerminalId ?? "",
    };

    /** @type {RequestInit} */
    const init = {
        method,
        headers,
        signal,
    };

    if (body !== null && body !== undefined) {
        headers["Content-Type"] = "application/json; charset=utf-8";
        init.body = JSON.stringify(body, null, 2);
    }

    try {
        const response = await fetch(url, init);
        const text = await response.text();
        const status = response.status;
        if (status !== 200) {
            return {
                ok: false,
                code: status,
                description: errorText(text) ?? httpStatusError(host, port, status),
                doc: null,
            };
        }
        if (!text || text.trim().length === 0) {
            return { ok: false, code: 0, description: "", doc: null };
        }

        try {
            const doc = JSON.parse(text);
            if (isPlainObject(doc)) {
                return {
                    ok: jsonBool(doc, "Success"),
                    code: jsonInt(doc, "Code"),
                    description: jsonStr(doc, "Description"),
                    doc,
                };
            }
        } catch {
            // handled below
        }

        return {
            ok: false,
            code: status,
            description: `${httpStatusError(host, port, status)} Некорректный ответ сервера.`,
            doc: null,
        };
    } catch (err) {
        if (signal.aborted) {
            return { ok: false, code: -3, description: "Запрос отменён", doc: null };
        }
        const message = err instanceof Error ? err.message : String(err);
        return { ok: false, code: -1, description: `Ошибка соединения: ${message}`, doc: null };
    }
}

/**
 * Форматирует дату фильтра списков в `yyyy-MM-dd` (поддерживает `Date` и строку).
 * @param {Date | string | null | undefined} value
 * @returns {string | null}
 */
export function formatQueryDate(value) {
    if (value === null || value === undefined || value === "") {
        return null;
    }
    if (value instanceof Date) {
        if (Number.isNaN(value.getTime()) || value.getFullYear() <= 1) {
            return null;
        }
        const pad = (n, len = 2) => String(n).padStart(len, "0");
        return `${pad(value.getFullYear(), 4)}-${pad(value.getMonth() + 1)}-${pad(value.getDate())}`;
    }
    if (typeof value === "string") {
        const trimmed = value.trim();
        if (!trimmed || trimmed.startsWith("0001-01-01")) {
            return null;
        }
        const isoMatch = /^(\d{4}-\d{2}-\d{2})/.exec(trimmed);
        if (isoMatch) {
            return isoMatch[1];
        }
        const parsed = new Date(trimmed);
        if (!Number.isNaN(parsed.getTime()) && parsed.getFullYear() > 1) {
            const pad = (n, len = 2) => String(n).padStart(len, "0");
            return `${pad(parsed.getFullYear(), 4)}-${pad(parsed.getMonth() + 1)}-${pad(parsed.getDate())}`;
        }
    }
    return null;
}

/**
 * Генерирует новый UUID v4 (как `System.Guid.NewGuid().ToString()`).
 * @returns {string}
 */
export function newGuid() {
    if (typeof globalThis.crypto?.randomUUID === "function") {
        return globalThis.crypto.randomUUID();
    }
    const bytes = new Uint8Array(16);
    if (typeof globalThis.crypto?.getRandomValues === "function") {
        globalThis.crypto.getRandomValues(bytes);
    } else {
        for (let i = 0; i < 16; i++) {
            bytes[i] = Math.floor(Math.random() * 256);
        }
    }
    bytes[6] = (bytes[6] & 0x0f) | 0x40;
    bytes[8] = (bytes[8] & 0x3f) | 0x80;
    const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
    return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}
