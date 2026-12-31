import { DurableObject } from "cloudflare:workers";
import strona from "../.open-next/worker.js";
import { zabezpiecz } from "./naglowki.mjs";
import { podgladLinku } from "./podglad-linku.mjs";
import { przekieruj } from "./stare-adresy.mjs";

const worker = {
  async fetch(zadanie, env, ctx) {
    const przekierowanie = przekieruj(zadanie);
    if (przekierowanie) return przekierowanie;
    return podgladLinku(zadanie, zabezpiecz(zadanie, await strona.fetch(zadanie, env, ctx)));
  },
};

export default worker;

// Wspólny licznik zgłoszeń z formularza dla wszystkich instancji Workera.
// Adresy IP są usuwane, gdy od ostatniego zgłoszenia minie całe okno.
export class LicznikZgloszen extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    ctx.storage.sql.exec("CREATE TABLE IF NOT EXISTS zgloszenia (ip TEXT, czas INTEGER)");
  }

  async przekroczony({ ip, limit, limitLaczny, okno }) {
    const { sql } = this.ctx.storage;
    const teraz = Date.now();
    sql.exec("DELETE FROM zgloszenia WHERE czas <= ?", teraz - okno);
    const { razem, zIp } = sql
      .exec("SELECT COUNT(*) AS razem, COUNT(CASE WHEN ip = ? THEN 1 END) AS zIp FROM zgloszenia", ip)
      .one();
    if (zIp >= limit || razem >= limitLaczny) return true;
    sql.exec("INSERT INTO zgloszenia (ip, czas) VALUES (?, ?)", ip, teraz);
    await this.ctx.storage.setAlarm(teraz + okno);
    return false;
  }

  alarm() {
    this.ctx.storage.sql.exec("DELETE FROM zgloszenia");
  }
}
