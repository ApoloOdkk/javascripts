//uso de funciones tradicionales 
function Calaverage(grades){
  const suma = grades.reduce((acc, rec)=> acc + rec,0);
  return suma / grades.length;
};

console.log(Calaverage(1,2,3,4,5));
//uso de funciones flecha
const obtenerEstado = (promedio) => {
  if(promedio <=3) return "perdio"
  else if ((promedio >=3.1)&&(promedio<4)) return "Aceptable"
  else return "Exclente"
};


const mostrarReporte = ()=>{
  const prom = Calaverage(objEstudiante.calificaciones);
  const estado = obtenerEstado(prom);
};

const objEstudiante = [{
  nombre:"Marcela",
  asignatura:"Matematicas",
  calificaciones:[5,5,5,5,5]
},
{
  nombre:"juan",
  asignatura:"Matematicas",
  calificaciones:[5,5,5,5,5]
},
{
  nombre:"carlos",
  asignatura:"Matematicas",
  calificaciones:[5,5,5,5,5]
},
{
  nombre:"andrea",
  asignatura:"Matematicas",
  calificaciones:[5,5,5,5,5]
}]
