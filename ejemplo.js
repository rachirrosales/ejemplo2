console.log ("bienvenido");
let materias= [" mate","español","fisica","laboratorio","lectura"];
let c1 =[ 5, 5, 5];
let c2 =[ 8,7,6];
let c3 =[6,7,7];
let c4 = [6,4, 8];
let c5 = [8,6,5];
do{
    console.log ("esta es tu tira de materias");
for (let i = 0; i < materias.length; i++) {
console.log((i + 1) + ". " + materias[i]);
}

let eleccion=parseFloat (prompt("que materia deseas?"));
switch(eleccion){
case 1:
let suma1= 0;
console.log("Estas en la materia de mate");
for (let i = 0; i < c1.length; i++) {
console.log(materias [ eleccion-1] + ". " + c1[i]);
suma1+= c1[i];
    }
    var promedio1=suma1 / 3;
    console.log ("la suma total es:"+suma1);
    console.log ("el promedio es:"+ promedio1);
    if (promedio1 >=6){
        console.log ("aprobaste");
    }else{
        console.log ("reprobaste jjaajaj k menso")
    }
    break;
case 2:
let suma2= 0;
console.log("Estas en la materia de español");
for (let i = 0; i < c2.length; i++) {
console.log(materias[eleccion - 1] + ". " + c2[i]);
suma2 += c2[i];
    }
    console.log ("la suma total es:" +suma2);
    var promedio2=suma2 / 3;
    console.log ("la suma total es:"+suma2);
    console.log ("el promedio es:"+ promedio2);
    if (promedio2 >=6){
        console.log ("aprobaste");
    }else{
        console.log ("reprobaste jjaajaj k menso")
    }
break;
case 3:
console.log ("estas en la materia de fisica");
let suma3= 0;
for (let i = 0; i < c3.length; i++) {
console.log(materias [eleccion - 1] + ". " + c3[i]);
suma3 += c3[i];
}
 console.log    ("la suma total es:"+ suma3)
var promedio3=suma3 / 3;
    console.log ("la suma total es:"+suma3);
    console.log ("el promedio es:"+ promedio3);
    if (promedio3 >=6){
        console.log ("aprobaste");
    }else{
        console.log ("reprobaste jjaajaj k menso")
    }
break;
case 4:
console.log("estas en la materia de laboratorio");
let suma4=0;
for (let i = 0; i < c4.length; i++) {
console.log(materias [eleccion - 1] + ". " + c4[i]);
suma4 += c4 [i];
}
console.log ("la suma total es:"+ suma4);
var promedio4=suma4 / 3;
    console.log ("la suma total es:"+suma4);
    console.log ("el promedio es:"+ promedio4);
    if (promedio4 >=6){
        console.log ("aprobaste");
    }else{
        console.log ("reprobaste jjaajaj k menso")
    }
break;
case 5:
console.log ("estas en la materia de lectura");
let suma5=0;
for (let i = 0; i < c5.length; i++) {
console.log (materias [eleccion -1] + ". " + c5[i]);
suma5+= c5 [i];
    }
    console.log ("la suma es:" +suma5);
    var promedio5=suma5 / 3;
    console.log ("la suma total es:"+suma5);
    console.log ("el promedio es:"+ promedio5);
    if (promedio5 >=6){
        console.log ("aprobaste");
    }else{
        console.log ("reprobaste jjaajaj k menso")
    }
break;
}
var desicion=prompt("que tranza quieres continuar? si/nel: ");
}while (desicion === "si");
