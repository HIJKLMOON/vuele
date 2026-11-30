import { nextTick, onBeforeUnmount, ref, type Ref } from "vue";
import { postSse, type SseEvent } from "@/shared/network/sse";

interface ChunkPayload {
  seq?: number;
  content?: string;
  message?: string;
}

export interface SseCommunicationOptions {
  url?: string;
  prompt?: string;
}

export interface SseCommunication {
  messages: Ref<string[]>;
  streaming: Ref<boolean>;
  error: Ref<string>;
  listRef: Ref<HTMLUListElement | null>;
  start: () => Promise<void>;
  stop: () => void;
}

function createSseCommunication({
  url = "/api/stream",
  prompt = "持续输出的数据",
}: SseCommunicationOptions = {}): SseCommunication {
  const messages = ref<string[]>([]);
  const streaming = ref(false);
  const error = ref("");
  const listRef = ref<HTMLUListElement | null>(null);

  let controller: AbortController | null = null;

  const scrollToBottom = () => {
    nextTick(() => {
      const el = listRef.value;
      if (el) el.scrollTop = el.scrollHeight;
    });
  };

  const stop = () => {
    controller?.abort();
    controller = null;
    streaming.value = false;
  };

  const onEvent = (event: SseEvent) => {
    let payload: ChunkPayload = {};
    try {
      payload = JSON.parse(event.data) as ChunkPayload;
    } catch {
      // data 不是 JSON 就原样展示
    }

    if (event.event === "message") {
      const text = payload.content ?? event.data;
      messages.value.push(payload.seq ? `${payload.seq}. ${text}` : text);
      scrollToBottom();
    } else if (event.event === "done") {
      messages.value.push(`—— ${payload.message ?? "流已结束"} ——`);
      scrollToBottom();
    } else {
      messages.value.push(`[${event.event}] ${payload.message ?? event.data}`);
      scrollToBottom();
    }
  };

  const start = async () => {
    if (streaming.value) return;

    stop();
    messages.value = [];
    error.value = "";
    streaming.value = true;

    controller = new AbortController();

    try {
      await postSse({
        url,
        body: { prompt },
        signal: controller.signal,
        onEvent,
      });
    } catch (err) {
      // 主动停止会让 fetch 抛 AbortError，不算错误
      if (!(err instanceof DOMException && err.name === "AbortError")) {
        error.value = err instanceof Error ? err.message : String(err);
      }
    } finally {
      streaming.value = false;
      controller = null;
    }
  };

  return {
    messages,
    streaming,
    error,
    listRef,
    start,
    stop,
  };
}

export function useSseCommunication(options: SseCommunicationOptions = {}) {
  const state = createSseCommunication(options);
  onBeforeUnmount(state.stop);
  return state;
}

const singleton = createSseCommunication();

export const messages = singleton.messages;
export const streaming = singleton.streaming;
export const error = singleton.error;
export const listRef = singleton.listRef;
export const start = singleton.start;
export const stop = singleton.stop;

export default useSseCommunication;
