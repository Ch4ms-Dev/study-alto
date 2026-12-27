let binding;
export function bind(value) {
  binding = value;
}
// stay: the caller handles an ended session itself, because unsaved work is on screen.
export async function api(url, { stay, ...opts } = {}) {
  const response = await fetch(url, {
    ...opts,
    cache: "no-store",
    headers: { ...opts.headers, "X-Study-Session": binding || "" },
  });
  if (response.status === 401 && !stay) {
    document.body.style.visibility = "hidden";
    location.replace("/");
  }
  return response;
}
