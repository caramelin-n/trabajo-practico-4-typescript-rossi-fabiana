GLOSARIO

### Actividad 1:
- Tipos fundamentales: Para declarar variables, se les puede asignar un tipo de dato ya sea String, number, etc y luego asignarle un valor.
  EJEMPLO:
~~~
let productName: string = "Laptop"
~~~
- Tipo unión: Los tipo unión poseen 2 o más tipos de datos.
  EJEMPLO:
~~~
let productId: string | number = "ABC123"
~~~
- Interfaz básica: Primero, se les asigna un tipo de dato a dos propiedades dentro de una variable, para luego acceder a ellas. Luego, para poder darle un valor a estas propiedades, se crea una variable que "rellene" estos campos con la información deseada.
  EJEMPLO:
~~~
interface Product {
  name: string;
  price: number;
}

let myProduct : Product = {
  name: 'Laptop',
  price: 1200
}
~~~

### Actividad 2:
- Funciones con tipado: se declaran los tipos de datos que la función debe recibir y el tipo de dato que debe devolver.
  EJEMPLO:
~~~
function updateStock(currentStock: number, quantityChange: number): number {
    return currentStock + quantityChange;
}

let newStock = updateStock(100, -20);
~~~

### Actividad 3:
- Tipos literales: Los tipos literales limitan a una variable a ser de un tipo específico exacto. Estos valores desaparecen al pasar el archivo de Typescript a Javascript.
  EJEMPLO:
~~~
let orderStatus: 'pending' | 'shipped' | 'delivered';
orderStatus = 'pending';
~~~
- Enum: Los tipos enum son una colección ordenada de constantes con nombre propio. No desaparecen al pasar el archivo de typescript a javascript.
  EJEMPLO:
~~~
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
~~~
