// Cada aba relê o estado local antes de escrever. Nenhum dado sai do navegador.
window.addEventListener("load", () => {
  const panel = document.querySelector("#progress");
  if (!panel) return;
  const get = id => document.getElementById(id);
  const platform = panel.dataset.platform;
  const key = platform + ":progresso:v1";
  const known = new Set(panel.dataset.ids.split(" ").filter(Boolean));
  const controls = [...document.querySelectorAll("[data-complete]")];
  const scopes = [...document.querySelectorAll("[data-scope]")].map(element => ({
    element, topics: element.dataset.scope.split(" ").filter(Boolean)
  }));
  const valid = id => typeof id === "string" && /^[a-z0-9]+(-[a-z0-9]+)*$/.test(id);
  let temporary = false;
  let memory = new Set();
  let proposal = null;
  let revision = 0;

  function warn() {
    temporary = true;
    get("warning").textContent = "Armazenamento indisponível ou inválido. Mudanças valem apenas nesta página.";
  }
  function read() {
    if (!temporary) {
      try {
        const raw = localStorage.getItem(key);
        const ids = raw === null ? [] : JSON.parse(raw);
        if (!Array.isArray(ids) || !ids.every(valid)) throw Error();
        memory = new Set(ids);
      } catch { warn(); }
    }
    return new Set(memory);
  }
  function display(ids) {
    const count = [...known].filter(id => ids.has(id)).length;
    get("count").textContent = count + " de " + known.size + " tópicos concluídos";
    get("meter").value = count;
    for (const {element, topics} of scopes) {
      const n = topics.filter(id => ids.has(id)).length;
      element.textContent = n + " de " + topics.length + " tópicos concluídos";
      element.hidden = false;
    }
    for (const input of controls) input.checked = ids.has(input.dataset.complete);
  }
  function save(ids) {
    memory = ids;
    if (!temporary) {
      try { localStorage.setItem(key, JSON.stringify([...ids])); }
      catch { warn(); }
    }
    display(ids);
  }
  function reset(message) {
    revision++;
    proposal = null;
    get("confirm").hidden = true;
    get("result").textContent = message;
    get("upload").value = "";
  }
  for (const input of controls) {
    input.parentElement.hidden = false;
    input.onchange = () => {
      const ids = read();
      if (input.checked) ids.add(input.dataset.complete);
      else ids.delete(input.dataset.complete);
      save(ids);
      reset("");
    };
  }
  get("erase").onclick = () => {
    if (!confirm("Apagar as marcações desta plataforma neste navegador?")) return;
    try {
      localStorage.removeItem(key);
      temporary = false;
      get("warning").textContent = "";
    } catch { warn(); }
    memory.clear();
    display(memory);
    reset("Marcações desta página apagadas.");
  };
  get("download").onclick = () => {
    const updatedAt = new Date().toISOString().replace(/\.\d{3}Z$/, "Z");
    const completed = [...read()].filter(id => known.has(id)).sort();
    const raw = JSON.stringify({version: 2, platform, completed, updatedAt}, null, 2);
    const a = document.createElement("a");
    a.download = platform + "-progresso.json";
    a.href = URL.createObjectURL(new Blob([raw], {type:"application/json"}));
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };
  get("upload").onchange = async event => {
    const file = event.target.files[0];
    reset("");
    if (!file) return;
    try {
      if (file.size > 1024 * 1024) throw Error();
      const stamp = revision;
      const raw = await file.text();
      if (revision !== stamp) return;
      const data = JSON.parse(raw);
      // O formato é plano. Rejeitar pares repetidos antes de aceitar o valor final.
      const keys = raw.match(/"(?:[^"\\]|\\.)*"\s*:/g) || [];
      if (keys.length !== 4 || Object.keys(data).length !== 4 || data.version !== 2 ||
          data.platform !== platform || !Array.isArray(data.completed) ||
          !data.completed.every(valid) || new Set(data.completed).size !== data.completed.length ||
          !/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\dZ$/.test(data.updatedAt) ||
          data.updatedAt.startsWith("0000") ||
          new Date(data.updatedAt).toISOString() !== data.updatedAt.replace("Z", ".000Z")) throw Error();
      const current = read();
      const missing = data.completed.filter(id => !known.has(id));
      proposal = data.completed.filter(id => known.has(id) && !current.has(id));
      get("result").textContent = "Novas marcações: " + proposal.length +
        ". IDs ignorados: " + (missing.join(", ") || "nenhum") + ".";
      get("confirm").hidden = proposal.length === 0;
    } catch { reset("Arquivo inválido ou de outra plataforma. Nada foi importado."); }
  };
  get("apply").onclick = () => {
    if (!proposal) return;
    save(new Set([...read(), ...proposal]));
    reset("Marcações reunidas.");
    get("upload").focus();
  };
  get("cancel").onclick = () => { reset("Importação cancelada."); get("upload").focus(); };
  window.addEventListener("storage", e => {
    if (e.key === key || e.key === null) { reset(""); display(read()); }
  });
  window.addEventListener("pageshow", () => display(read()));
  panel.hidden = false;
  display(read());
});
