const obtenerValorInput = () => {
  let inputTexto = document.getElementById("input_personaje");
  let valor = inputTexto.value;
  peticionApi(valor);
}   

const peticionApi = (nombrePersonaje) => {
  const baseURL = 'https://hp-api.onrender.com/';
  const endpoint = `api/characters`;
  const url = `${baseURL}${endpoint}`;

  axios.get(url)
  .then((res) => {
    const personajes = res.data; 
    const personajeEncontrado = personajes.find(p => p.name.includes(nombrePersonaje));
    console.log(personajeEncontrado); 
    printData(personajeEncontrado);
  })
  .catch((err) => console.log(err));
  
}



const printData = (personaje) => {
  let respuesta = document.getElementById('show-info');
  respuesta.innerHTML =  `
    <h1>${personaje.name}</h1>
    <img src="${personaje.image}" alt="${personaje.name}" width="100">
    <label>Casa: <h3>${personaje.house}</h3></label>
    <label>Especie: <h3>${personaje.species}</h3></label>
    <label>Vivo: <h3>${personaje.alive ? "Sí" : "No"}</h3></label>
  `;


  



}


