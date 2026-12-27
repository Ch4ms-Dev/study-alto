// Optional copy of the plan on this device. Off by default because devices are shared.
// Each account has its own place, named by an identifier the server gives only to its
// owner. A reused name therefore never opens someone else's copy.
const OLD = "alto-offline"; // one place for every account, before version 11
const slot = (id) => (id ? OLD + ":" + id : OLD);
const wish = (id) => "alto-offline-on:" + id;
function read(key) {
  try {
    const c = JSON.parse(localStorage.getItem(key));
    return c?.username && c.data?.subjects ? c : null;
  } catch {
    return null;
  }
}
function keys() {
  try {
    return Object.keys(localStorage).filter((k) => k === OLD || k.startsWith(OLD + ":"));
  } catch {
    return [];
  }
}
const mine = (k, id, username) => k === slot(id) || (k === OLD && read(k)?.username === username);

export const readCopy = (id, username) => read(slot(id)) || (read(OLD)?.username === username ? read(OLD) : null);
export const copies = () => keys().flatMap((k) => { const c = read(k); return c ? [{ id: k === OLD ? "" : k.slice(OLD.length + 1), username: c.username }] : []; });
export function wantsCopy(id, username) {
  try {
    return localStorage.getItem(wish(id)) === "1" || !!readCopy(id, username);
  } catch {
    return false;
  }
}
// False when the browser has no room. A copy the server already has is then removed:
// opened later, an out-of-date copy could undo newer work.
export function writeCopy(id, copy) {
  const put = () => {
    localStorage.setItem(slot(id), JSON.stringify(copy));
    if (id && read(OLD)?.username === copy.username) localStorage.removeItem(OLD);
  };
  try {
    localStorage.setItem(wish(id), "1");
    put();
    return true;
  } catch {
    if (copy.dirty) return false;
    try {
      for (const k of keys()) if (mine(k, id, copy.username)) localStorage.removeItem(k);
      put();
      return true;
    } catch {
      return false;
    }
  }
}
// True once nothing of this account is left on the device.
export function dropCopy(id, username) {
  try {
    for (const k of keys()) if (mine(k, id, username)) localStorage.removeItem(k);
    localStorage.removeItem(wish(id));
    return !keys().some((k) => mine(k, id, username));
  } catch {
    return false;
  }
}
// Copies of other accounts. Those holding unsent work wait for their owner.
export const otherCopies = (id, username) => keys().filter((k) => !mine(k, id, username));
export function dropOthers(id, username, unsent = false) {
  try {
    for (const k of otherCopies(id, username)) if (unsent || !read(k)?.dirty) localStorage.removeItem(k);
  } catch {}
}
// Signing out needs the server. Without it, the device is locked until it can finish.
const LOCK = "alto-lock";
export function lock(action) {
  try {
    if (action) localStorage.setItem(LOCK, action);
    else localStorage.removeItem(LOCK);
    return true;
  } catch {
    return false;
  }
}
export function locked() {
  try {
    const action = localStorage.getItem(LOCK);
    return ["logout", "logoutAll"].includes(action) ? action : "";
  } catch {
    return "";
  }
}
export function download(name, text, type = "text/plain;charset=utf-8") {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([text], { type }));
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 60000);
}
