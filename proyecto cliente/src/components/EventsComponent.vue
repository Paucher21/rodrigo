<template>
    <form @submit.prevent="guardarEvento" class="bg-black text-white min-h-screen py-12 px-4 sm:px-6 lg:px-8">
        <div
            class="max-w-2xl mx-auto p-8 bg-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-3xl shadow-2xl">

            <!-- Título -->
            <router-link to="/Events/Table"
                class="block py-2 pr-4 pl-3 text-gray-700 border-b border-gray-100 hover:bg-gray-50 lg:hover:bg-transparent lg:border-0 lg:hover:text-primary-700 lg:p-0 dark:text-gray-400 lg:dark:hover:text-white dark:hover:bg-gray-700 dark:hover:text-white lg:dark:hover:bg-transparent dark:border-gray-700">
                Tabla de Eventos</router-link>
            <h2
                class="text-4xl font-black mb-12 text-center bg-gradient-to-r from-emerald-400 via-green-400 to-teal-500 bg-clip-text text-transparent drop-shadow-lg">
                🎪 Nuevo Evento Dokkan Battle
            </h2>

            <!-- Nombre del evento -->
            <div class="mb-10">
                <label class="block text-xl font-bold text-gray-200 mb-4 tracking-wide">
                    📛 Nombre del evento *
                </label>
                <input v-model="form.nombre" type="text"
                    class="w-full px-8 py-6 bg-gradient-to-r from-gray-800/60 to-gray-900/60 border-2 border-gray-600/50 rounded-2xl text-xl placeholder-gray-400 shadow-inner focus:outline-none focus:border-emerald-400 focus:ring-4 focus:ring-emerald-400/20 transition-all duration-500 hover:shadow-xl hover:border-gray-500/70"
                    placeholder="Extreme Z Battle - Goku (SS4)" />
                <div v-if="errores.nombre"
                    class="text-red-400 text-lg mt-3 font-bold animate-pulse bg-red-900/50 p-3 rounded-xl border-l-4 border-red-400">
                    {{ errores.nombre }}
                </div>
            </div>

            <!-- Tipo de evento -->
            <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
                <div>
                    <label class="block text-lg font-bold text-gray-200 mb-4 tracking-wide">
                        🏷️ Tipo de evento *
                    </label>
                    <select v-model="form.tipo"
                        class="w-full px-8 py-6 bg-gradient-to-r from-gray-800/60 to-gray-900/60 border-2 border-gray-600/50 rounded-2xl text-xl font-bold focus:outline-none focus:border-orange-400 focus:ring-4 focus:ring-orange-400/20 transition-all duration-500 hover:shadow-xl hover:border-gray-500/70 cursor-pointer">
                        <option value="">Selecciona tipo</option>
                        <option value="dokkan">Dokkan Event</option>
                        <option value="extreme">Extreme Z Battle</option>
                        <option value="super">Super Battle Road</option>
                        <option value="strike">Super Strike</option>
                        <option value="prime">Prime Battle</option>
                        <option value="challenge">Challenge Event</option>
                        <option value="campaign">Campaign</option>
                    </select>
                    <div v-if="errores.tipo"
                        class="text-red-400 text-lg mt-3 font-bold animate-pulse bg-red-900/50 p-3 rounded-xl border-l-4 border-red-400">
                        {{ errores.tipo }}
                    </div>
                </div>

                <div>
                    <label class="block text-lg font-bold text-gray-200 mb-4 tracking-wide">
                        📅 Fecha inicio (YYYY-MM-DD) *
                    </label>
                    <input v-model="form.fechaInicio" type="date"
                        class="w-full px-8 py-6 bg-gradient-to-r from-gray-800/60 to-gray-900/60 border-2 border-gray-600/50 rounded-2xl text-xl font-bold focus:outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-400/20 transition-all duration-500 hover:shadow-xl hover:border-gray-500/70" />
                    <div v-if="errores.fechaInicio"
                        class="text-red-400 text-lg mt-3 font-bold animate-pulse bg-red-900/50 p-3 rounded-xl border-l-4 border-red-400">
                        {{ errores.fechaInicio }}
                    </div>
                </div>
            </div>

            <!-- Dificultades y recompensas -->
            <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
                <div>
                    <label class="block text-lg font-bold text-gray-200 mb-4 tracking-wide">
                        🎯 Unidad objetivo (ID opcional)
                    </label>
                    <input v-model="form.unidadObjetivo" type="text"
                        class="w-full px-8 py-6 bg-gradient-to-r from-gray-800/60 to-gray-900/60 border-2 border-gray-600/50 rounded-2xl text-xl placeholder-gray-400 shadow-inner focus:outline-none focus:border-purple-400 focus:ring-4 focus:ring-purple-400/20 transition-all duration-500 hover:shadow-xl hover:border-gray-500/70"
                        placeholder="12345 (ID Dokkan Info)" />
                    <div v-if="errores.unidadObjetivo"
                        class="text-red-400 text-lg mt-3 font-bold animate-pulse bg-red-900/50 p-3 rounded-xl border-l-4 border-red-400">
                        {{ errores.unidadObjetivo }}
                    </div>
                </div>

                <div>
                    <label class="block text-lg font-bold text-gray-200 mb-4 tracking-wide">
                        💎 Recompensa principal
                    </label>
                    <input v-model="form.recompensa" type="text"
                        class="w-full px-8 py-6 bg-gradient-to-r from-gray-800/60 to-gray-900/60 border-2 border-gray-600/50 rounded-2xl text-xl placeholder-gray-400 shadow-inner focus:outline-none focus:border-yellow-400 focus:ring-4 focus:ring-yellow-400/20 transition-all duration-500 hover:shadow-xl hover:border-gray-500/70"
                        placeholder="Dragon Stones x50, Medallas x77" />
                </div>
            </div>

            <!-- Notas -->
            <div class="mb-14">
                <label class="block text-lg font-bold text-gray-200 mb-4 tracking-wide">
                    📝 Descripción / Notas
                </label>
                <textarea v-model="form.notas" rows="6"
                    class="w-full px-8 py-6 bg-gradient-to-b from-gray-800/70 to-gray-900/70 border-2 border-gray-600/50 rounded-3xl text-lg placeholder-gray-400 resize-vertical focus:outline-none focus:border-indigo-400 focus:ring-4 focus:ring-indigo-400/20 transition-all duration-500 hover:shadow-2xl hover:border-gray-500/70 shadow-xl"
                    placeholder="Detalles: Evento semanal, disponible Lunes/Miércoles/Domingo, requiere TUR+, recompensas diarias, etc..."></textarea>
            </div>

            <!-- Botones -->
            <div class="flex flex-col sm:flex-row gap-6 justify-center">
                <button type="submit" :disabled="!esValido"
                    class="flex-1 disabled:opacity-50 disabled:cursor-not-allowed bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 hover:from-emerald-700 hover:via-teal-700 hover:to-cyan-700 px-12 py-8 rounded-3xl font-black text-2xl text-white shadow-2xl hover:shadow-3xl transform hover:-translate-y-2 transition-all duration-500 focus:outline-none focus:ring-8 focus:ring-emerald-500/40 max-w-md mx-auto sm:mx-0">
                    {{ guardando ? '⏳ Guardando...' : '💾 Guardar Evento' }}
                </button>
                <button type="button" @click="resetForm"
                    class="px-12 py-8 bg-gray-700/70 hover:bg-gray-600/70 border-2 border-gray-600/50 text-gray-200 rounded-3xl font-bold text-xl transition-all duration-500 hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-gray-400/50">
                    🔄 Limpiar
                </button>
            </div>

            <!-- Preview guardado -->
            <div v-if="eventoGuardado"
                class="mt-12 p-8 bg-gradient-to-r from-emerald-900/80 to-teal-900/80 border-2 border-emerald-500/50 rounded-3xl backdrop-blur-sm shadow-2xl animate-pulse">
                <div class="flex items-center gap-4 mb-4">
                    <div class="w-12 h-12 bg-emerald-500/30 rounded-2xl flex items-center justify-center">
                        <span class="text-emerald-400 text-2xl font-black">✅</span>
                    </div>
                    <h3 class="text-2xl font-black text-emerald-300">¡Evento guardado!</h3>
                </div>
                <p class="text-lg text-emerald-200">{{ form.nombre }}</p>
                <p class="text-sm text-emerald-100 mt-2">{{ form.tipo }} - Inicia: {{ form.fechaInicio }}</p>
            </div>
        </div>
    </form>
</template>

<script setup>
import { ref, computed, reactive } from 'vue';

const form = reactive({
    nombre: '',
    tipo: '',
    fechaInicio: '',
    unidadObjetivo: '',
    recompensa: '',
    notas: ''
});

const guardando = ref(false);
const eventoGuardado = ref(false);
const errores = ref({});

const regex = {
    nombre: /^[a-zA-Z0-9\s\(\)\[\]\-¡!¿?]{3,100}$/,
    tipo: /^(dokkan|extreme|super|strike|prime|challenge|campaign)$/,
    fechaInicio: /^\d{4}-\d{2}-\d{2}$/,
    unidadObjetivo: /^[0-9]{1,10}$|^$/, // Opcional, solo números
};

const validarCampo = (campo) => {
    const value = form[campo];
    if (!value) return 'Este campo es obligatorio';

    if (!regex[campo].test(value)) {
        if (campo === 'nombre') return 'Nombre inválido (3-100 chars, letras/números/espacios)';
        if (campo === 'tipo') return 'Tipo de evento inválido';
        if (campo === 'fechaInicio') return 'Fecha inválida (YYYY-MM-DD)';
        if (campo === 'unidadObjetivo') return 'ID solo números (1-10 dígitos)';
    }

    return '';
};

const esValido = computed(() => {
    Object.keys(errores.value).forEach(campo => {
        errores.value[campo] = validarCampo(campo);
    });
    return Object.values(errores.value).every(error => !error);
});

const guardarEvento = async () => {
    if (!esValido.value) return;

    guardando.value = true;

    try {
        // Guardar en localStorage como JSON
        const eventos = JSON.parse(localStorage.getItem('eventos-dokkan') || '[]');
        eventos.push({
            ...form,
            id: Date.now(),
            fechaCreacion: new Date().toISOString()
        });
        localStorage.setItem('eventos-dokkan', JSON.stringify(eventos));

        eventoGuardado.value = true;
        console.log('✅ Evento guardado:', form);

        // Reset después de 3s
        setTimeout(() => {
            resetForm();
        }, 3000);

    } catch (error) {
        console.error('❌ Error:', error);
    } finally {
        guardando.value = false;
    }
};

const resetForm = () => {
    Object.keys(form).forEach(key => {
        form[key] = '';
    });
    errores.value = {};
    eventoGuardado.value = false;
};
</script>
