//objetos literales
let alumno = {
    nombre: "Lautaro",
    apellido: "Lucero",
    edad: 22,
    empleado: true,
    //array
    auto: [{marca: "peugeot"}, {modelo: 505}, {año: 92}, {color: "gris"}],
    residencia : []
};
//agregar cosas al array
alumno.residencia. push("Argentina", "Buenos Aires", "Mar del Plata")

//funciones
function tristeza () {
    //pedir datos al usuario
    let numero = prompt("ingrese un numero: ", );
    //iteracion 
    for(let i = 0; i < numero; i++){
        console.log(":(");
    }
}
//mensaje al usuario
alert("Bienvenido a mi primer entrega del curso de JavaScript");

//pregunta de true o false al usuario
let pregunta = confirm("ver datos del alumno?");

//condicionales
if(pregunta == true){
    console.log(alumno);
}
else{
    tristeza();
}
