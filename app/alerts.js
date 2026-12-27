// Sound and notifications. A notification needs the student's permission and an
// open tab; the calendar export covers the time when Study Alto is closed.
let audio;
export function unlockSound() {
  try {
    audio ||= new AudioContext();
    audio.resume();
  } catch {}
}
export function chime() {
  if (!audio) return;
  [660, 880].forEach((f, i) => {
    const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime + i * 0.22;
    o.frequency.value = f;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.18, t + 0.03);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.35);
    o.connect(g).connect(audio.destination);
    o.start(t);
    o.stop(t + 0.4);
  });
}
export async function askPermission() {
  if (typeof Notification === "undefined") return false;
  return (await Notification.requestPermission()) === "granted";
}
// Returns false when the page has to show the text itself.
export async function notify(text, tag) {
  if (typeof Notification === "undefined" || Notification.permission !== "granted") return false;
  try {
    const sw = await navigator.serviceWorker?.getRegistration();
    if (!sw) return false;
    await sw.showNotification("Study Alto", { body: text, tag, icon: "/icon-192.png" });
    return true;
  } catch {
    return false;
  }
}
// Once per device: remembers the keys already shown.
export function fresh(key) {
  try {
    const seen = JSON.parse(localStorage.getItem("alto-reminded") || "[]");
    if (seen.includes(key)) return false;
    localStorage.setItem("alto-reminded", JSON.stringify([...seen, key].slice(-60)));
    return true;
  } catch {
    return false;
  }
}
