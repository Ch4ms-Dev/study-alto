import { pipeline, env, TextStreamer } from "./transformers.min.js";
env.allowLocalModels = false;
env.useBrowserCache = true;
env.backends.onnx.wasm.numThreads = 1;
let instance;
async function localAssets() {
  if (!["127.0.0.1", "localhost"].includes(location.hostname)) return;
  const info = await fetch("/auto-offline.json")
    .then((r) => (r.ok ? r.json() : null))
    .catch(() => null);
  if (!info?.size) return;
  env.useBrowserCache = false;
  env.allowLocalModels = true;
  env.allowRemoteModels = false;
  env.localModelPath = "/model/";
  env.backends.onnx.wasm.wasmPaths = location.origin + "/runtime/";
  const load = globalThis.fetch.bind(globalThis);
  // Assemble the local model as a stream so each static asset fits the development server limit.
  globalThis.fetch = async (url, init) => {
    if (!String(url).endsWith("/onnx/model_quantized.onnx"))
      return load(url, init);
    let part = 0;
    const body = new ReadableStream({
      async pull(controller) {
        const r = await load("/model/part-" + part + ".bin", init);
        if (!r.ok) throw Error("Incomplete local model");
        controller.enqueue(new Uint8Array(await r.arrayBuffer()));
        if (++part === info.parts) controller.close();
      },
    });
    return new Response(body, {
      headers: {
        "Content-Type": "application/octet-stream",
        "Content-Length": String(info.size),
      },
    });
  };
}
const post = (type, text) => self.postMessage({ type, text });
self.onmessage = async ({ data }) => {
  try {
    if (!instance) {
      post("progress", "Preparing the on-device model…");
      await localAssets();
      instance = await pipeline(
        "text-generation",
        "onnx-community/Qwen2.5-0.5B-Instruct",
        {
          device: "wasm",
          dtype: "q8",
          progress_callback: (r) => {
            if (r.status === "progress" && r.file.endsWith(".onnx"))
              post(
                "progress",
                "Loading model · " +
                  Math.round(r.loaded / 1000000) +
                  " MB" +
                  (r.total
                    ? " / " + Math.round(r.total / 1000000) + " MB"
                    : ""),
              );
          },
        },
      );
    }
    post("progress", "Thinking…");
    const streamer = new TextStreamer(instance.tokenizer, {
      skip_prompt: true,
      skip_special_tokens: true,
      callback_function: (t) => post("word", t),
    });
    const out = await instance(data, {
      max_new_tokens: 260,
      do_sample: false,
      repetition_penalty: 1.03,
      streamer,
    });
    const answer = out[0].generated_text.at(-1).content;
    if (!answer?.trim()) throw Error("Empty response");
    post("done", answer);
  } catch (error) {
    post("error", String(error.message || error).slice(0, 250));
  }
};
