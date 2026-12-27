import { env } from "cloudflare:workers";
import { handle } from "./service";
const serve = (r: Request) => handle(r, env);
export { serve as GET, serve as POST, serve as DELETE };
