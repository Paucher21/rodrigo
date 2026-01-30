<script setup>
import { ref, onMounted } from 'vue';

const cargando = ref(false);
const error = ref('');
const unidades = ref([]); // o eventos

const cargarUnidades = async () => {
    cargando.value = true;
    error.value = '';

    try {
        const res = await fetch('../../public/data/unidades.json?' + Date.now()); 
        if (!res.ok) throw new Error('No se pudo cargar el JSON');
        unidades.value = await res.json();
    } catch (e) {
        error.value = e.message || 'Error al cargar los datos';
    } finally {
        cargando.value = false;
    }
};

onMounted(cargarUnidades);
</script>

<template>
    <main class="bg-black text-white min-h-screen py-12 px-4 sm:px-6 lg:px-8">
        <div class="max-w-5xl mx-auto">
            <!-- Título -->
            <h1
                class="text-3xl md:text-4xl font-bold mb-8 text-center bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                Listado nuevas unidades
            </h1>

            <!-- Estado de carga / error -->
            <div v-if="cargando" class="text-center text-gray-300 mb-8">
                Cargando datos...
            </div>
            <div v-else-if="error" class="mb-8 p-4 bg-red-900/50 border border-red-500/60 rounded-xl text-red-200">
                {{ error }}
            </div>

            <!-- Grid de tarjetas (misma estética que los formularios) -->
            <div v-else class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                <article v-for="unidad in unidades" :key="unidad.id || unidad.idUnidad"
                    class="bg-gray-900/60 border border-gray-700/70 rounded-2xl p-5 shadow-lg hover:shadow-2xl hover:border-blue-500/60 transition-all duration-300 flex flex-col gap-3">
                    <header class="flex items-center justify-between gap-2">
                        <h2 class="text-lg font-semibold">
                            {{ unidad.nombre }}
                        </h2>
                        <span
                            class="text-xs px-3 py-1 rounded-full bg-blue-600/30 border border-blue-400/60 text-blue-200 font-semibold">
                            ID: {{ unidad.idUnidad || unidad.id }}
                        </span>
                    </header>

                    <p class="text-xs text-gray-400 uppercase tracking-widest">
                        {{ unidad.tipo }} · {{ unidad.categoria }}
                    </p>

                    <div class="grid grid-cols-2 gap-3 text-sm mt-2">
                        <div class="bg-gray-950/60 border border-yellow-500/40 rounded-xl px-3 py-2 text-center">
                            <p class="text-[10px] uppercase tracking-wider text-yellow-400 font-semibold">ATK Super</p>
                            <p class="text-lg font-mono font-bold text-yellow-300">
                                {{ unidad.atkSuper }}
                            </p>
                        </div>
                        <div class="bg-gray-950/60 border border-emerald-500/40 rounded-xl px-3 py-2 text-center">
                            <p class="text-[10px] uppercase tracking-wider text-emerald-400 font-semibold">DEF Super</p>
                            <p class="text-lg font-mono font-bold text-emerald-300">
                                {{ unidad.defSuper }}
                            </p>
                        </div>
                    </div>

                    <p v-if="unidad.notas" class="mt-3 text-sm text-gray-300 line-clamp-3">
                        {{ unidad.notas }}
                    </p>

                    <footer class="mt-4 flex items-center justify-between text-[11px] text-gray-500">
                        <span>Creado: {{ unidad.fechaCreacion?.slice(0, 10) }}</span>
                        <span v-if="unidad.urlDokkan"
                            class="text-blue-400 hover:text-blue-300 underline underline-offset-4">
                            <a :href="unidad.urlDokkan" target="_blank" rel="noreferrer">Ver en Dokkan Info</a>
                        </span>
                    </footer>
                </article>
            </div>

            <!-- Sin datos -->
            <div v-if="!cargando && !error && unidades.length === 0" class="mt-10 text-center text-gray-400">
                No hay unidades registradas en el JSON.
            </div>
        </div>
    </main>
</template>
