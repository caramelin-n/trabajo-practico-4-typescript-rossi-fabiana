"use strict";
//Tipos literales y enums
//tipos literales
let orderStatus;
orderStatus = 'pending';
//Enum
var LogLevel;
(function (LogLevel) {
    LogLevel[LogLevel["info"] = 0] = "info";
    LogLevel[LogLevel["warning"] = 1] = "warning";
    LogLevel[LogLevel["error"] = 2] = "error";
})(LogLevel || (LogLevel = {}));
function logMessage(level, message) {
    console.log("ACTIVIDAD 3: Nivel de log:", level, "Mensaje:", message);
}
logMessage(LogLevel.info, "Mensaje informativo");
logMessage(LogLevel.warning, "Mensaje de advertencia");
logMessage(LogLevel.error, "Mensaje de error");
