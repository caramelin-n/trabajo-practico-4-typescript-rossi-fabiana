//tipos fundamentales
let productName: string = "Laptop";
let productPrice: number = 1200;
//Tipo unión
let productId : string | number = "ABC";
productId = 123;
//Interfaz Básica
interface Product {
    name: string;
    price: number;
}

let myProduct: Product = {
    name: 'Laptop',
    price: 1200
};

console.log("ACTIVIDAD 1:", "Nombre del producto:", productName, ", Precio del producto:", productPrice, ", Id del producto:", productId, ", Objeto con datos:", myProduct);
