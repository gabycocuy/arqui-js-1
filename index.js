//Ejercicio 1.1
var nombre = "Gabriela";
console.log("nombre incicial (var): " + nombre);

Nombre = "Zaira";
console.log("nombre modificado (var): " + nombre);

//Ejercicio 1.2

const nombreConstante = "Miguel";
console.log("nombreconst", nombreConstante);
//Falla porque no podemos reaccingnar una constante 

//Ejercicio 1.3
if (false) {
    let edad = 18;
}

console.log(edad);
//Falla porque edad no está definida fuera del bloque if

//Ejercicio 2.1

let cadena = "Hola Mundo";
let numero = 6;
let boleano = true;
let nulo = null;
let indefinido = undefined;

console.log(typeof cadena, typeof numero, typeof boleano, typeof nulo, typeof indefinido);

//Ejercicio 2.2
let persona = {
    nombre: "Dabry",
    edad: 19,
};

let hobbies = ["Leer", "Ver k-dramas", "jugar videojuegos"];

console.log("Tipo de persona:", typeof persona);
console.log("Tipo de hobbies:", typeof hobbies);

//Ejercicios 3.1
let numero1 = 10;
let numero2 = 5;

console.log("10 + '5' =", numero1 + numero2);
//añadio 5 al 10 como cadena formando 105 mas no lo sumo
console.log("10 * '5' =", numero1 * numero2);
//Multiplico 10 por 5

//ejercicio 3.2
console.log(String(25));
console.log(Number("100"));
console.log(Boolean(""));
console.log(Boolean("hola"));

//Ejercicio 4.1

console.log(10 === "10");
//false (compara valor y tipo)
console.log(10 == "10");
// true (compara solo valor)

//Ejercicio 4.2

let numeroEj = 7;
if (numeroEj % 2 === 0) {
    console.log(numeroEj, "es par");
} else {
    console.log(numeroEj, "es impar");
}

//Ejercicio 4.3

for (let i = 1; i <= 5; i++) {
    console.log(i);
}

//Ejercicio 4.4

try {
    throw new Error("Este es un error.");
} catch (error) {
    console.log("Ocurrió un error:", error.message);
}

//Ejercicio 5.1

function multiplicar(a, b) {
    return a * b;
}
console.log("Multiplicar 4 * 3 =", multiplicar(4, 3));

//Efercicio 5.2

const multiplicarArrow = (a, b) => a * b;
console.log("Multiplicar (arrow) 5 * 6 =", multiplicarArrow(5, 6));

// Ejercicio 5.3

const saludar = () => "¡Hola a todos!";
console.log(saludar());

// Ejercicio 6.1

let globalVar = "Soy global";
function miFuncion() {
    let localVar = "Soy local";
    console.log(globalVar); // accesible
    console.log(localVar);  // accesible
}
miFuncion();
//La falla esta en que console.log(localVar) no esta definido fuera de la función, por lo que no se puede acceder a ella desde el ámbito global. 

// Ejercicio 6.2

let coche = {
  marca: "Toyota",
  mostrarMarca: function() {
    console.log("La marca del coche es:", this.marca);
  }
};
coche.mostrarMarca();
//this representa al objeto coche

// Ejercicio 7.1

let frutas = ["Manzana", "Banana"];
frutas.push("Naranja");
console.log("Después de push:", frutas);
frutas.pop();
console.log("Después de pop:", frutas);

// Ejercicio 7.2

let numeros = [1, 2, 3];
let dobles = numeros.map(n => n * 2);
let mayoresA1 = numeros.filter(n => n > 1);
console.log("Dobles:", dobles);
console.log("Mayores a 1:", mayoresA1);

// Ejercicio 7.3

frutas.forEach(fruta => console.log("Fruta:", fruta));
console.log("Encontrar Banana:", frutas.find(f => f === "Banana"));
console.log("Índice de Manzana:", frutas.findIndex(f => f === "Manzana"));

// Ejercicio 8.1

let libro = {
  titulo: "Cien Años de Soledad",
  autor: "Gabriel García Márquez",
  mostrarInfo: function() {
    console.log(`${this.titulo} de ${this.autor}`);
  }
};
libro.mostrarInfo();

// Ejercicio 8.2

class Animal {
  constructor(nombre) {
    this.nombre = nombre;
  }
  saludar() {
    return `Hola, soy ${this.nombre}`;
  }
}
let animal1 = new Animal("Luna");
console.log(animal1.saludar());

// Ejercicio 8.3

class Perro extends Animal {
  constructor(nombre, raza) {
    super(nombre);
    this.raza = raza;
  }
}
let perro1 = new Perro("Firulais", "Labrador");
console.log(perro1.saludar(), "y soy un", perro1.raza);