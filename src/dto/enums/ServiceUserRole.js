/**Роль пользователя сервера ККМ */
export var ServiceUserRole;
(function (ServiceUserRole) {
    /**Администратор. */
    ServiceUserRole[ServiceUserRole["Administrator"] = 0] = "Administrator";
    /**Сотрудник. */
    ServiceUserRole[ServiceUserRole["Employee"] = 1] = "Employee";
})(ServiceUserRole || (ServiceUserRole = {}));
