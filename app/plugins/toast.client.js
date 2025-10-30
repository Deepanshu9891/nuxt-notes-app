import Toast, { useToast } from "vue-toastification";
import "vue-toastification/dist/index.css";

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.use(Toast, {
    position: "top-right",
    timeout: 2500,
    closeOnClick: true,
    pauseOnHover: true,
    draggable: true,
  });

  return {
    provide: {
      toast: useToast(),
    },
  };
});
