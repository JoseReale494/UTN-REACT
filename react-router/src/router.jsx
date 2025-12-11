import { createBrowserRouter } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Products from "./pages/Products";
import Adopcion from "./pages/Adopcion";
import Contacto from "./pages/Contacto";

export const router = createBrowserRouter ([
    {
        path: "/",
        element: <Layout />,
        children: [
            { //este no necesita un path porque es el indice, o sea, la pagina inicial, usa el path de arriba que tiene la barra
                index: true,
                element: <Home/>
            },
            // este si necesita un path porque accedo una vez que este en la pagina de inicio
            {
                path: "products",
                element:<Products />,

            },
            {
                path: "adopcion",
                element: <Adopcion />,
            },
            {
                path: "contacto",
                element: <Contacto />,
            },
            

            
        ]

    }
])