import indexPageData from './pages/table_data';

const getData = (page)=>{
    console.log(`Cargando la data de página ${page}`);
    switch (page){
        case "/index.html":
            return indexPageData;
        
    }
    return {}; //Estructura Json
}

export default getData;