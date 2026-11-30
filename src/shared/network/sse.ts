export interface SseEvent {
  /** event 字段，规范缺省值是 "message" */
  event: string;
  /** 多行 data 按规范用 "\n" 拼接 */
  data: string;
  /** id 字段 */
  id?: string;
}

export interface PostSseOptions {
  url: string;
  /** 会以 JSON 形式 POST 给后端 */
  body?: unknown;
  signal?: AbortSignal;
  headers?: Record<string, string>;
  /** 每解析出一条完整事件回调一次 */
  onEvent: (event: SseEvent) => void;
}

/** 一个 SSE 事件以空行结束（\r\n\r\n 或 \n\n） */
const EVENT_BOUNDARY = /\r?\n\r?\n/;
const LINE_BOUNDARY = /\r?\n/;

function parseBlock(block: string): SseEvent | null {
  let event = "message";
  let id: string | undefined;
  const data: string[] = [];

  for (const line of block.split(LINE_BOUNDARY)) {
    // 空行已作为分隔符被切掉；以 ":" 开头的是注释，常用作心跳
    if (line === "" || line.startsWith(":")) continue;

    const colon = line.indexOf(":");
    const field = colon === -1 ? line : line.slice(0, colon);
    let value = colon === -1 ? "" : line.slice(colon + 1);
    if (value.startsWith(" ")) value = value.slice(1);

    if (field === "event") event = value;
    else if (field === "data") data.push(value);
    else if (field === "id") id = value;
    // retry 字段对 fetch 流没意义，忽略
  }

  if (data.length === 0) return null;
  return { event, data: data.join("\n"), id };
}

/**
 * 用 fetch + ReadableStream 消费 SSE。
 */
export async function postSse({
  url,
  body,
  signal,
  headers,
  onEvent,
}: PostSseOptions): Promise<void> {
  const token = localStorage.getItem("token");

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "text/event-stream",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...headers,
    },
    body: body === undefined ? undefined : JSON.stringify(body),
    signal,
  });

  if (!response.ok) {
    throw new Error(`SSE 连接失败：HTTP ${response.status}`);
  }
  if (!response.body) {
    throw new Error("当前浏览器不支持流式响应（response.body 为空）");
  }
  let buffer = "";

  const decoder = new TextDecoder();
  const reader = response.body.getReader();

  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;

      buffer += decoder.decode(value, { stream: true });

      const blocks = buffer.split(EVENT_BOUNDARY);
      // 最后一段可能是半条事件，留到下一轮再拼
      buffer = blocks.pop() ?? "";
      for (const block of blocks) {
        const event = parseBlock(block);
        if (event) onEvent(event);
      }
    }

    // 冲掉 TextDecoder 里残留的半个多字节字符，再处理最后一条
    buffer += decoder.decode();
    const tail = parseBlock(buffer);
    if (tail) onEvent(tail);
  } finally {
    reader.releaseLock();
  }
}
