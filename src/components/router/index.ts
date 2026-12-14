
import {createRouter, createWebHistory} from 'vue-router'
import Dashboard from '../Dashboard.vue';
import EjemploUno from '../Ejemplo1.vue';
import EjemploDos from '../Ejemplo2.vue';
import PlantillaBase from '../PlantillaBase.vue';
import EjemploTres from '../EjemploTres.vue';
import EjemploCuatro from '../EjemploCuatro.vue';
import EjemploCinco from '../EjemploCinco.vue';
import EjemploSeis from '../EjemploSeis.vue';
import EjemploSiete from '../EjemploSiete.vue';


export const Links = [
  {
    name: "Plantilla base ", to:"plantilla", component: PlantillaBase
  },
  {
  name: "Ejemplo1", to:"ejemplo-1", component: EjemploUno
  },
  {
    name: "Ejemplo2", to:"ejemplo-2", component: EjemploDos
  },
  {
    name: "Ejemplo3", to:"ejemplo-3", component: EjemploTres
  },
  {
    name: "Ejemplo4", to:"ejemplo-4", component: EjemploCuatro
  },
  {
    name: "Ejemplo5", to:"ejemplo-5", component: EjemploCinco
  },
  {
    name: "Ejemplo6", to:"ejemplo-6", component: EjemploSeis
  },
  {
    name: "Ejemplo7", to:"ejemplo-7", component: EjemploSiete
  },
]
export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
        path: '/',
        name: 'Domus',
        component: Dashboard,
        children: [
          ...Links.map(route => ({
            path: `${route.to}`,
            name: route.name,
            component: route.component
          }))
        ]
    }
  ]
})