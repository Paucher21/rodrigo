<script setup>
import { Form, Field, ErrorMessage } from 'vee-validate';
import { ref, onMounted } from 'vue';
import fs from 'vite-plugin-fs/browser'; // ← Importar plugin

const guardando = ref(false);
const exito = ref(false);
const unidades = ref([]);


const cargarUnidades = async () => {
    try {
        
        const data = await fs.readFile('/data/unidades.json', 'utf-8');
        unidades.value = JSON.parse(data);
    } catch (error) {
        console.log('Archivo no existe, creando nuevo...');
        unidades.value = [];
    }
};

const guardarEnJSON = async (nuevaUnidad) => {
    const dataCompleta = [{
        ...nuevaUnidad,
        id: Date.now(),
        fechaCreacion: new Date().toISOString()
    }, ...unidades.value];

    await fs.writeFile('/data/unidades.json', JSON.stringify(dataCompleta, null, 2));

    unidades.value = dataCompleta; 
};

const guardarUnidad = async (values) => {
    guardando.value = true;

    try {
        guardarEnJSON(values);
        exito.value = true;
    } catch (error) {
        console.error('❌ Error:', error);
        alert('Error al guardar');
    } finally {
        guardando.value = false;
    }
};

const resetForm = () => {
    guardando.value = false;
    exito.value = false;
};

// Cargar al montar
onMounted(() => {
    cargarUnidades();
});
</script>

<template>
    <Form @submit="guardarUnidad" v-slot="{ errors }"
        class="bg-black text-white min-h-screen py-12 px-4 sm:px-6 lg:px-8">
        <div
            class="max-w-lg mx-auto p-8 bg-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl shadow-2xl">
            <h2
                class="text-3xl font-bold mb-10 text-center bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                Nueva Unidad Dokkan Battle
            </h2>

            <!-- Nombre y ID -->
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div>
                    <label class="block text-sm font-semibold text-gray-300 mb-3">
                        Nombre completo *
                    </label>
                    <Field name="nombre" type="text"
                        class="w-full px-5 py-4 bg-gray-800/50 border border-gray-600/50 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-400/30 transition-all duration-300 hover:border-gray-500"
                        placeholder="Goku (Super Saiyan 4)" rules="required:min:3" />
                    <ErrorMessage name="nombre" class="text-red-400 text-sm mt-2 font-medium" />
                </div>

                <div>
                    <label class="block text-sm font-semibold text-gray-300 mb-3">
                        ID de la unidad *
                    </label>
                    <Field name="idUnidad" type="text"
                        class="w-full px-5 py-4 bg-gray-800/50 border border-gray-600/50 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-400/30 transition-all duration-300 hover:border-gray-500"
                        placeholder="12345" rules="required:min:3|max:10" />
                    <ErrorMessage name="idUnidad" class="text-red-400 text-sm mt-2 font-medium" />
                </div>
            </div>

            <!-- Tipo y Categoría -->
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div>
                    <label class="block text-sm font-semibold text-gray-300 mb-3">
                        Tipo *
                    </label>
                    <Field as="select" name="tipo"
                        class="w-full px-5 py-4 bg-gray-800/50 border border-gray-600/50 rounded-xl text-white focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-400/30 transition-all duration-300 hover:border-gray-500 cursor-pointer"
                        rules="required">
                        <option value="">Selecciona tipo</option>
                        <option value="AGL">AGL</option>
                        <option value="TEQ">TEQ</option>
                        <option value="PHY">PHY</option>
                        <option value="STR">STR</option>
                    </Field>
                    <ErrorMessage name="tipo" class="text-red-400 text-sm mt-2 font-medium" />
                </div>

                <div>
                    <label class="block text-sm font-semibold text-gray-300 mb-3">
                        Categoría principal *
                    </label>
                    <Field as="select" name="categoria"
                        class="w-full px-5 py-4 bg-gray-800/50 border border-gray-600/50 rounded-xl text-white focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-400/30 transition-all duration-300 hover:border-gray-500 cursor-pointer"
                        rules="required">
                        <option value="">Selecciona categoría</option>
                        <option value="Saiyans">Saiyans</option>
                        <option value="Super Saiyans">Super Saiyans</option>
                        <option value="Fusion">Fusion</option>
                        <option value="Movie Heroes">Movie Heroes</option>
                        <option value="Pure Saiyans">Pure Saiyans</option>
                    </Field>
                    <ErrorMessage name="categoria" class="text-red-400 text-sm mt-2 font-medium" />
                </div>
            </div>

            <!-- Stats Super -->
            <div class="grid grid-cols-2 gap-6 mb-10 p-6 bg-gray-800/30 border border-gray-700/50 rounded-xl">
                <div>
                    <label class="block text-xs uppercase tracking-wider text-gray-400 mb-2 font-medium">ATK
                        Super</label>
                    <Field name="atkSuper" type="number"
                        class="w-full px-4 py-3 bg-gray-900/70 border border-gray-600 rounded-lg text-white text-lg font-mono focus:outline-none focus:border-green-400 focus:ring-2 focus:ring-green-400/30 transition-all"
                        placeholder="15000" rules="required:min:1000" />
                </div>
                <div>
                    <label class="block text-xs uppercase tracking-wider text-gray-400 mb-2 font-medium">DEF
                        Super</label>
                    <Field name="defSuper" type="number"
                        class="w-full px-4 py-3 bg-gray-900/70 border border-gray-600 rounded-lg text-white text-lg font-mono focus:outline-none focus:border-green-400 focus:ring-2 focus:ring-green-400/30 transition-all"
                        placeholder="12000" rules="required:min:1000" />
                </div>
            </div>

            <!-- Notas -->
            <div class="mb-10">
                <label class="block text-sm font-semibold text-gray-300 mb-3">
                    Notas / URL Dokkan Info
                </label>
                <Field as="textarea" name="notas" rows="4"
                    class="w-full px-5 py-4 bg-gray-800/50 border border-gray-600/50 rounded-xl text-white placeholder-gray-400 resize-vertical focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-400/30 transition-all duration-300 hover:border-gray-500"
                    placeholder="URL Dokkan Info o notas: EZA pendiente, buena para eventos X, Hidden Potential..." />
            </div>

            <!-- Botones -->
            <div class="flex flex-col sm:flex-row gap-4">
                <button type="submit" :disabled="Object.keys(errors).length > 0"
                    class="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 disabled:from-gray-700 disabled:to-gray-800 px-8 py-4 rounded-xl font-bold text-lg text-white shadow-lg hover:shadow-xl transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-blue-500/30">
                    {{ guardando ? '⏳ Guardando...' : '💾 Guardar Unidad' }}
                </button>
                <button type="button" @click="resetForm"
                    class="px-8 py-4 bg-gray-700/70 hover:bg-gray-600/70 border border-gray-600/50 text-gray-200 rounded-xl font-semibold transition-all duration-300 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-gray-400/50">
                    🔄 Limpiar
                </button>
            </div>

            <!-- Mensaje de éxito -->
            <Transition name="fade">
                <div v-if="exito"
                    class="mt-8 p-6 bg-gradient-to-r from-green-900/80 to-emerald-900/80 border-2 border-green-500/50 rounded-2xl backdrop-blur-sm shadow-2xl">
                    <div class="flex items-center gap-3">
                        <div class="w-8 h-8 bg-green-500/20 rounded-xl flex items-center justify-center">
                            <span class="text-green-400 text-xl font-bold">✅</span>
                        </div>
                        <div>
                            <p class="text-green-300 font-bold text-xl">
                                ¡Unidad guardada correctamente!
                            </p>
                            <p class="text-green-200">Total: <span class="font-black text-green-400 text-lg">{{
                                unidades.length }}</span> unidades en localStorage</p>
                        </div>
                    </div>
                </div>
            </Transition>

            <!-- Preview unidades guardadas -->
            <Transition name="slide">
                <div v-if="unidades.length > 0"
                    class="mt-10 p-6 bg-gray-800/50 border border-gray-700/50 rounded-xl backdrop-blur-sm">
                    <p class="text-sm text-gray-400 mb-3 font-medium uppercase tracking-wider">
                        📊 Base de datos local: {{ unidades.length }} unidades
                    </p>
                    <p class="text-gray-300 font-mono text-sm bg-gray-900/50 px-3 py-1 rounded inline-block">
                        Última: {{ unidades[unidades.length - 1]?.nombre }}
                        <span class="text-blue-400 ml-2">(ID: {{ unidades[unidades.length - 1]?.idUnidad }})</span>
                    </p>
                </div>
            </Transition>
        </div>
    </Form>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
    transition: all 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
    opacity: 0;
    transform: translateY(-10px);
}

.slide-enter-active,
.slide-leave-active {
    transition: all 0.4s ease;
}

.slide-enter-from {
    opacity: 0;
    transform: translateX(20px);
}

.slide-leave-to {
    opacity: 0;
    transform: translateX(-20px);
}
</style>
