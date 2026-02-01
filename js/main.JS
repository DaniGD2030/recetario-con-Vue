const app = {

    data() {
        return {
            recetas: [
                { nombre: 'Enchiladas', ingredientes: ['Tortillas', 'Salsa', 'Queso'], 
                    chef: 'Edsel Barrera', id: 1,
                     instrucciones: 'Rellenar las tortillas con queso, bañarlas en salsa y hornear por 10 minutos.' },
                { nombre: 'Tacos', ingredientes: ['Tortillas', 'Carne', 'Cebolla'],
                     chef: 'Ángel Guerrero', id: 2,
                      instrucciones: 'Cocinar la carne, colocarla en las tortillas y agregar cebolla al gusto.'},
                { nombre: 'Quesadillas', ingredientes: ['Tortillas', 'Queso'], 
                    chef: 'Carlos Sanchez', id: 3, 
                    instrucciones: 'Colocar queso entre dos tortillas y cocinar hasta que el queso se derrita.', },
            ],
            receta: '',
            nombreReceta: '',
            chef: '',
            ingredientes: '',
            id: '',
            instrucciones: '',
            indiceSeleccionado: null,
        }
    },
    methods: {
        cargarReceta(valor, index) {
            this.nombreReceta = valor.nombre;
            this.chef = valor.chef;
            this.ingredientes = valor.ingredientes;
            this.instrucciones = valor.instrucciones;
            this.id = valor.id;
            this.indiceSeleccionado = index;
            this.indiceSeleccionado = this.recetas.indexOf(valor);
        },
        agregarReceta() {
            if (this.nombreReceta) {
                this.recetas.push({
                    nombre: this.nombreReceta, 
                    ingredientes: this.ingredientes,
                    instrucciones: this.instrucciones, 
                    chef: this.chef, 
                    id: this.id,
                    
                });
                this.limpiarFormulario();
                this.receta = '';
                this.nombreReceta = '';
                this.chef = '';
                this.ingredientes = '';
                this.id = '';
                this.instrucciones = '';
            }
        },
        eliminarReceta(i) {
          if (this.indiceSeleccionado !== null) {
                this.recetas.splice(this.indiceSeleccionado, 1);
                this.limpiarFormulario();
            }
            
        },
        limpiarFormulario() {
            this.nombreReceta = '';
            this.chef = '';
            this.ingredientes = '';
            this.id = '';
            this.instrucciones = '';
            this.indiceSeleccionado = null;
        },
       

    },
    computed: {
      recetasFiltradas() {
            if (!this.receta) {
                return this.recetas;
            }
            const busqueda = this.receta.toLowerCase();
            return this.recetas.filter(r => 
                r.nombre.toLowerCase().includes(busqueda)
            );
        },
        },
    

};

const app1 = Vue.createApp(app).mount('#componente');