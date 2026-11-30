import { ref } from "vue";
import { http } from "@/shared/network";

export interface PingResponse {
  message: string;
}

export function usePing() {
  const data = ref("");
  const loading = ref(false);

  const ping = async () => {
    loading.value = true;
    try {
      const res = await http.get<PingResponse>("/ping");
      data.value = res.message;
    } finally {
      loading.value = false;
    }
  };

  return { data, loading, ping };
}
