import { services } from "./data/services.js";

console.log("Cantidad de servicios:", services.length);
console.log("Todos los servicios:", services);
console.log("Primer servicio:", services[0]);
console.log("Nombre del segundo:", services[1].name);
console.log("Precio del tercero:", services[2].basePrice);
console.log("Servicio no encontrado", services[10]);
console.log(
  "Error al acceder a una propiedad de un objeto null o undefined",
  services[10].name,
);
