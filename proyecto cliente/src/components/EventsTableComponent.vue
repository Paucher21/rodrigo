<script setup>
import { ref, computed, onMounted } from 'vue';

const eventos = ref([]);
const cargando = ref(true);
const filtroTexto = ref('');
const filtroTipo = ref('');
const filasExpandidas = ref([]); // Array de IDs expandidos

// Cargar datos
const cargarEventos = async () => {
    try {
        const res = await fetch('../../public/data/eventos.json');
        if (!res.ok) throw new Error('Error cargando eventos');
        eventos.value = await res.json();
    } catch (e) {
        console.error(e);
    } finally {
        cargando.value = false;
    }
};

// Lógica de filtrado
const eventosFiltrados = computed(() => {
    return eventos.value.filter(evento => {
        const coincideTexto = evento.nombre.toLowerCase().includes(filtroTexto.value.toLowerCase());
        const coincideTipo = filtroTipo.value === '' || evento.tipo === filtroTipo.value;
        return coincideTexto && coincideTipo;
    });
});

// Lógica de expandir/colapsar
const toggleFila = (id) => {
    if (filasExpandidas.value.includes(id)) {
        filasExpandidas.value = filasExpandidas.value.filter(rowId => rowId !== id);
    } else {
        filasExpandidas.value.push(id);
    }
};

const estaExpandida = (id) => filasExpandidas.value.includes(id);

// Tipos únicos para el select
const tiposDisponibles = computed(() => {
    return [...new Set(eventos.value.map(e => e.tipo))];
});

onMounted(cargarEventos);
</script>

<template>
    <section class="bg-black text-white min-h-screen py-12 px-4">
        <div class="max-w-6xl mx-auto">

            <!-- Cabecera -->
            <h2
                class="text-4xl font-black mb-8 text-center bg-gradient-to-r from-purple-400 via-pink-400 to-red-500 bg-clip-text text-transparent">
                📅 Tabla de Eventos Activos
            </h2>

            <!-- Filtros -->
            <div
                class="flex flex-col md:flex-row gap-4 mb-8 bg-gray-900/50 p-6 rounded-2xl border border-gray-700/50 backdrop-blur-sm shadow-xl">
                <div class="flex-1">
                    <label class="block text-sm font-bold text-gray-400 mb-2">Buscar Evento</label>
                    <input v-model="filtroTexto" type="text" placeholder="Nombre del evento..."
                        class="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-xl focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all text-white" />
                </div>

                <div class="w-full md:w-64">
                    <label class="block text-sm font-bold text-gray-400 mb-2">Tipo de Evento</label>
                    <select v-model="filtroTipo"
                        class="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-xl focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all text-white cursor-pointer">
                        <option value="">Todos los tipos</option>
                        <option v-for="tipo in tiposDisponibles" :key="tipo" :value="tipo">
                            {{ tipo }}
                        </option>
                    </select>
                </div>
            </div>

            <!-- Tabla Interactiva -->
            <div
                class="overflow-hidden bg-gray-900/40 border border-gray-700/50 rounded-2xl shadow-2xl backdrop-blur-md">
                <div class="overflow-x-auto">
                    <table class="w-full text-left border-collapse">
                        <thead>
                            <tr
                                class="bg-gradient-to-r from-gray-900 to-gray-800 text-gray-400 text-sm uppercase tracking-wider border-b border-gray-700">
                                <th class="p-5 font-bold">Estado</th>
                                <th class="p-5 font-bold">Nombre del Evento</th>
                                <th class="p-5 font-bold">Tipo</th>
                                <th class="p-5 font-bold">Dificultad</th>
                                <th class="p-5 font-bold text-right">Acción</th>
                            </tr>
                        </thead>
                        <tbody v-if="!cargando">
                            <template v-for="evento in eventosFiltrados" :key="evento.id">

                                <!-- Fila Principal -->
                                <tr @click="toggleFila(evento.id)"
                                    class="border-b border-gray-800 hover:bg-gray-800/50 cursor-pointer transition-colors duration-200 group"
                                    :class="{ 'bg-gray-800/30': estaExpandida(evento.id) }">
                                    <td class="p-5">
                                        <span
                                            class="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-green-900/50 text-green-400 border border-green-500/30">
                                            <span class="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
                                            Activo
                                        </span>
                                    </td>
                                    <td
                                        class="p-5 font-semibold text-white group-hover:text-purple-300 transition-colors">
                                        {{ evento.nombre }}
                                    </td>
                                    <td class="p-5">
                                        <span
                                            class="px-2 py-1 rounded text-xs font-mono bg-gray-700 text-gray-300 border border-gray-600">
                                            {{ evento.tipo }}
                                        </span>
                                    </td>
                                    <td class="p-5">
                                        <span class="font-bold" :class="{
                                            'text-red-400': evento.dificultad === 'Super 2' || evento.dificultad === 'Legendary',
                                            'text-orange-400': evento.dificultad === 'Z-Hard',
                                            'text-yellow-400': evento.dificultad === 'Hard'
                                        }">
                                            {{ evento.dificultad }}
                                        </span>
                                    </td>
                                    <td class="p-5 text-right">
                                        <button class="text-gray-400 hover:text-white transition-transform duration-300"
                                            :class="{ 'rotate-180': estaExpandida(evento.id) }">
                                            ▼
                                        </button>
                                    </td>
                                </tr>

                                <!-- Fila Expandida (Detalles) -->
                                <tr v-if="estaExpandida(evento.id)" class="bg-gray-900/80 border-b border-gray-700">
                                    <td colspan="5" class="p-0">
                                        <div class="p-6 grid grid-cols-1 md:grid-cols-2 gap-6 animate-fadeIn">
                                            <!-- Info Boss -->
                                            <div class="space-y-3">
                                                <h4 class="text-purple-400 font-bold uppercase text-xs tracking-widest">
                                                    Información del Jefe</h4>
                                                <div
                                                    class="flex items-start gap-4 p-4 bg-black/40 rounded-xl border border-gray-700">
                                                    <div
                                                        class="w-12 h-12 bg-gray-700 rounded-full flex items-center justify-center text-xl">
                                                        👹
                                                    </div>
                                                    <div>
                                                        <p class="text-white font-bold">{{ evento.jefe }}</p>
                                                        <p class="text-sm text-gray-400 mt-1">Coste Stamina: <span
                                                                class="text-blue-400 font-mono">{{ evento.coste
                                                                }}</span></p>
                                                        <p class="text-sm text-gray-400">Finaliza: <span
                                                                class="text-red-400">{{ evento.fechaFin }}</span></p>
                                                    </div>
                                                </div>
                                            </div>

                                            <!-- Drops y Estrategia -->
                                            <div class="space-y-3">
                                                <h4 class="text-green-400 font-bold uppercase text-xs tracking-widest">
                                                    Recompensas y Guía</h4>
                                                <div class="p-4 bg-black/40 rounded-xl border border-gray-700">
                                                    <p class="text-sm text-gray-300 mb-2">
                                                        <strong class="text-white">🎁 Drops:</strong> {{
                                                        evento.drops.join(', ') }}
                                                    </p>
                                                    <div
                                                        class="text-sm text-gray-300 bg-yellow-900/20 p-3 rounded-lg border border-yellow-700/30">
                                                        <strong class="text-yellow-500">💡 Estrategia:</strong>
                                                        {{ evento.estrategia }}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </td>
                                </tr>

                            </template>
                        </tbody>
                    </table>

                    <!-- Estado Vacío -->
                    <div v-if="!cargando && eventosFiltrados.length === 0" class="p-12 text-center text-gray-500">
                        No se encontraron eventos con esos filtros.
                    </div>
                </div>
            </div>

        </div>
    </section>
</template>

<style scoped>
.animate-fadeIn {
    animation: fadeIn 0.3s ease-out forwards;
}

@keyframes fadeIn {
    from {
        opacity: 0;
        transform: translateY(-10px);
    }

    to {
        opacity: 1;
        transform: translateY(0);
    }
}
</style>
