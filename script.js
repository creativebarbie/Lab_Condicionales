// EJERCICIO 1

function discoteca(){

    let edad = parseInt(prompt("¿Qué edad tienes?"));

    if(edad > 18){

        document.getElementById("resultado1").innerHTML =
        "Puedes entrar a la discoteca";

    }else if(edad === 18){

        document.getElementById("resultado1").innerHTML =
        "Tienes exactamente 18 años, puedes entrar";

    }else{

        document.getElementById("resultado1").innerHTML =
        "No puedes entrar a la discoteca";

    }
}


// EJERCICIO 2

function colores(){

    let color = prompt(
        "Escoge un color: azul, verde, rojo, amarillo o violeta"
    );

    color = color.toLowerCase();

    if(color === "azul"){

        document.getElementById("resultado2").innerHTML =
        "El azul es como el mar";

    }else if(color === "verde"){

        document.getElementById("resultado2").innerHTML =
        "El verde representa la naturaleza";

    }else if(color === "rojo"){

        document.getElementById("resultado2").innerHTML =
        "El rojo representa la pasión";

    }else if(color === "amarillo"){

        document.getElementById("resultado2").innerHTML =
        "El amarillo parece el sol";

    }else if(color === "violeta"){

        document.getElementById("resultado2").innerHTML =
        "El violeta transmite creatividad";

    }else{

        document.getElementById("resultado2").innerHTML =
        "Ese color no está en la lista";

    }

}


// EJERCICIO 3

function lampara(){

    let enchufada = prompt(
        "¿La lámpara está enchufada? (si/no)"
    );

    if(enchufada === "si"){

        let foco = prompt(
            "¿El foco funciona? (si/no)"
        );

        if(foco === "si"){

            document.getElementById("resultado3").innerHTML =
            "La lámpara debería encender";

        }else{

            document.getElementById("resultado3").innerHTML =
            "Debes cambiar el foco";

        }

    }else{

        document.getElementById("resultado3").innerHTML =
        "Debes enchufar la lámpara";

    }

}