new Vue({
    el:'#app',
   template:'#listado',
    data:{
        personas:[
            {nombre:"Leuvigildo",edad:"19",sexo:"Hombre",pais:"España",foto:"src/john.jpg"},
            {nombre:"Sara",edad:"20",sexo:"Mujer",pais:"España",foto:"src/sara.jpg"},
            {nombre:"Jhon",edad:"17",sexo:"Hombre",pais:"United Kingdom",foto:"src/juan.jpg"},
        ],
        ver:false,
    },
    methods:{
       toggleVer:function(){
        this.ver=!this.ver
       }
    },
})                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       
