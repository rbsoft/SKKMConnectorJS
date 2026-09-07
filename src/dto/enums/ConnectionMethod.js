/**Метод подключения устройства */
export var ConnectionMethod;
(function (ConnectionMethod) {
    /**COM-порт. */
    ConnectionMethod[ConnectionMethod["Com"] = 0] = "Com";
    /**TCP/IP. */
    ConnectionMethod[ConnectionMethod["TcpIp"] = 1] = "TcpIp";
})(ConnectionMethod || (ConnectionMethod = {}));
