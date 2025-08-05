/*Es importante que el componente este declarado antes que 
la instancia de Vue*/
Vue.component('componente1', {
    template: /*html */
    `
<div>
    <p><b>Puntuación: </b>{{puntuacion}}</p>
    <button class="button2" @click="puntuacion++">+</button>
    <button class="button3" @click="puntuacion--">-</button>
</div>
`,
data() {
    return {
        puntuacion:0
    }
},
})


