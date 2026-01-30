import { createApp } from "vue";
import App from "./App.vue";
import "./style.css";
import router from "./router";

// VeeValidate v4 - Configuración global CORRECTA
import { defineRule } from "vee-validate"; // ← Solo desde vee-validate
import { required, min, max } from "@vee-validate/rules";


// Registrar reglas globalmente (SIN configure)
defineRule("required", required);
defineRule("min", min);
defineRule("max", max);

// Regla personalizada para IDs Dokkan
defineRule("integer", (value) => {
  return /^\d+$/.test(String(value)) || "Debe ser un número entero positivo";
});

// Mensajes personalizados por defecto (opcional)
defineRule("required", (value) => {
  return required(value) || "Este campo es obligatorio";
});

defineRule("min", (value, [length]) => {
  return min(value, [length]) || `Mínimo ${length} caracteres`;
});

defineRule("max", (value, [length]) => {
  return max(value, [length]) || `Máximo ${length} caracteres`;
});

const app = createApp(App);
app.use(router);
app.mount("#app");
