"use strict";
//Funciones con tipado
function updateStock(currentStock, quantityChange) {
    return currentStock + quantityChange;
}
let newStock = updateStock(100, -20);
console.log("ACTIVIDAD 2:", "Nuevo stock después de la actualización:", newStock);
