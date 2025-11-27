//Tipos literales y enums
//tipos literales
let orderStatus: 'pending' | 'shipped' | 'delivered';
orderStatus = 'pending';
//Enum
enum LogLevel {
    info,
    warning,
    error
}

function logMessage(level: LogLevel, message: string): void {
    console.log("ACTIVIDAD 3: Nivel de log:", level, "Mensaje:", message);
}

logMessage(LogLevel.info, "Mensaje informativo");
logMessage(LogLevel.warning, "Mensaje de advertencia");
logMessage(LogLevel.error, "Mensaje de error");