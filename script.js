document.querySelector('#btnCalcular').addEventListener("click", btnCalcular);
document.querySelector('#btnLimpiar').addEventListener("click", btnLimpiar);

function btnCalcular(){
    const edad= parseFloat(document.getElementById('edad').value);
    const presion= parseFloat(document.getElementById('presion').value);
    const colesterol= parseFloat(document.getElementById('colesterol').value);
    const fumador= document.getElementById("fumador").value;




    let riesgo= 0

    if(edad >= 35 && edad <= 44){
        riesgo += 1;
    }
    else if(edad >= 45){
        riesgo += 2;
    }
    
    if(presion >= 140){
        riesgo += 3;
    }
    else if(presion >= 120){
        riesgo += 1;
    }
   
    if(colesterol >= 240){
        riesgo += 3;
    }
    else if(colesterol >= 200){
        riesgo += 1;
    }
   
    if(fumador === "si"){
        riesgo += 3;
    }

    let nivel = "";
    let mensaje = "";

    if(riesgo <= 2){
    nivel = "riesgo bajo";
    mensaje = "tu riesgo cardiovascular es bajo";
    }
    else if(riesgo <= 5){
    nivel = "riesgo medio";
    mensaje = "tu riesgo cardiovascular es medio";
    }
    else{
    nivel = "riesgo alto";
    mensaje = "tu riesgo cardiovascular es alto";
    }

    
    
    if(riesgo <= 2){
    resultado.style.backgroundColor = "lightgreen";
    }
    else if(riesgo <= 5){
    resultado.style.backgroundColor = "yellow";
    }
    else{
    resultado.style.backgroundColor = "red";
    }


   document.getElementById('nivelRiesgo').textContent=nivel;
   document.getElementById('textoResultado').textContent=mensaje;



}

function btnLimpiar(){
    document.getElementById('edad').value='';
    document.getElementById('presion').value='';
    document.getElementById('colesterol').value='';
    document.getElementById('fumador').value='';

    document.getElementById('nivelRiesgo').textContent='';
    document.getElementById('textoResultado').textContent='';

    resultado.style.backgroundColor = "#d0d0d0";
}

/*finn*/

