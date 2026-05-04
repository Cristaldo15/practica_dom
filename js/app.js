//alert('funciona!!');
//recupera las referencias a los elementos de la pagina que van a ser utilizados
const inpV1 = document.getElementById('v1');
const inpV2 = document.getElementById('v2');
const boton = document.querySelector('input[type="submit"]');
const parrafo = document.querySelector('p');
//boton.value = 'Ejecutarse';
//Agrega un click al boton para que ejecute la funcion sumar
boton.addEventListener('click', sumar);
//Funcion que se ejecuta al hacer click en el boton
function sumar(evento) {  
    evento.preventDefault(); //Evita que el formulario se envie y recargue la pagina
    const valor1 = inpV1.value; //Obtiene el valor del primer input
    const valor2 = inpV2.value; //Obtiene el valor del segundo input

    console.log('el valor del input 1 es: ' + valor1);
    console.log('el valor del input 2 es: ' + valor2);

    const resultado =  Number(valor1) + Number(valor2); //Convierte los valores a numeros y los suma

  //  console.log('el resultado de la suma es: ' + resultado);
    parrafo.innerText = 'El resultado de la suma es: ' + resultado;
}