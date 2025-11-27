//Funciones con tipado

function updateStock(currentStock: number, quantityChange: number): number {
    return currentStock + quantityChange;
}

let newStock = updateStock(100, -20);
console.log("ACTIVIDAD 2:", "Nuevo stock después de la actualización:", newStock);