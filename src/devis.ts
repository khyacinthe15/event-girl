// Formulaire de devis : estimation en direct, envoi WhatsApp ou e-mail
import { PRIX, CONTACT } from "./content";

const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
export const fmt = (n: number) => n.toLocaleString("fr-FR").replace(/\s/g, " ") + " F";

export function initDevis() {
  const pre = $<HTMLSelectElement>("pre"), nb = $<HTMLSelectElement>("nb"), hs = $<HTMLSelectElement>("hs");
  const nuit = $<HTMLInputElement>("nuit"), dt = $<HTMLInputElement>("date");
  const nom = $<HTMLInputElement>("nom"), tel = $<HTMLInputElement>("tel"), lieu = $<HTMLInputElement>("lieu"), msg = $<HTMLTextAreaElement>("msg");
  const tot = $("tot"), det = $("det"), err = $("err"), wa = $<HTMLAnchorElement>("wa"), mail = $<HTMLAnchorElement>("mail");

  pre.innerHTML =
    PRIX.map(([t], i) => `<option value="${i}">${t.replace(/&/g, "&amp;")}</option>`).join("") +
    '<option value="d">Décoration d’événement</option><option value="m">Maîtrise d’événement</option>';
  dt.min = new Date().toISOString().slice(0, 10);

  const calc = (): number | null => {
    const p = pre.value, n = +nb.value, h = +hs.value;
    if (isNaN(+p) || !n) {
      tot.textContent = "Sur devis";
      det.textContent = isNaN(+p) ? "Décoration et maîtrise d’événement sont chiffrées sur devis." : "Précisez le nombre d’hôtesses dans votre message.";
      return null;
    }
    let up = 0;
    const notes: string[] = [];
    if (nuit.checked) { up += 0.2; notes.push("nuit +20 %"); }
    if (dt.value && (new Date(dt.value + "T08:00").getTime() - Date.now()) / 36e5 < 48) { up += 0.2; notes.push("urgence +20 %"); }
    const base = PRIX[+p][1];
    const t = Math.round(base * n * (1 + up) + h * 2500 * n);
    tot.textContent = fmt(t);
    det.textContent = `${n} × ${fmt(base)}${h ? ` + ${h} h supp.` : ""}${notes.length ? " · " + notes.join(", ") : ""} · base 8 h à Bouaké, hors tenue et maquillage.`;
    return t;
  };
  [pre, nb, hs, nuit, dt].forEach((el) => el.addEventListener("input", calc));
  calc();

  const text = () => {
    const t = calc();
    const date = dt.value ? new Date(dt.value + "T12:00").toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" }) : "à préciser";
    return [
      "Bonjour Events Girl’s, je souhaite un devis.",
      `Nom : ${nom.value.trim()}`,
      `Téléphone : ${tel.value.trim()}`,
      `Prestation : ${pre.selectedOptions[0].text}`,
      `Hôtesses : ${nb.selectedOptions[0].text}`,
      `Date : ${date}`,
      `Lieu : ${lieu.value.trim() || "à préciser"}`,
      hs.value !== "0" ? `Heures supplémentaires : ${hs.value}` : "",
      nuit.checked ? "Prestation de nuit : oui" : "",
      t ? `Estimation indicative : ${fmt(t)}` : "",
      msg.value.trim() ? `Message : ${msg.value.trim()}` : "",
    ].filter(Boolean).join("\n");
  };
  const update = () => {
    wa.href = `https://wa.me/${CONTACT.whatsapp}?text=` + encodeURIComponent(text());
    mail.href = `mailto:${CONTACT.email}?subject=` + encodeURIComponent("Demande de devis") + "&body=" + encodeURIComponent(text());
  };
  const form = $<HTMLFormElement>("f");
  form.addEventListener("input", update);
  update();
  form.addEventListener("submit", (e) => { e.preventDefault(); wa.click(); });
  wa.addEventListener("click", (e) => {
    update();
    const miss = ([[nom, "votre nom"], [tel, "votre téléphone"], [dt, "la date"]] as [HTMLInputElement, string][]).filter(([el]) => !el.value.trim());
    if (miss.length) {
      e.preventDefault();
      err.textContent = "Merci d’indiquer " + miss.map((m) => m[1]).join(", ") + ".";
      miss[0][0].focus();
      return;
    }
    err.textContent = "";
  });
}
