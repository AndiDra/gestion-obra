/* Gestión de obra: funciones compartidas por todos los módulos.
   Datos de trabajo: localStorage del navegador.
   Datos definitivos: archivos JSON (catalogo.json y uno por obra) que guardás en tu repo. */
(function () {
  const LS = window.localStorage;
  const K = {
    cat: 'gdo.catalogo',
    obras: 'gdo.obras',
    obra: id => 'gdo.obra.' + id,
    actual: 'gdo.obraActual',
    sucio: k => 'gdo.sucio.' + k,
    archivo: k => 'gdo.archivo.' + k
  };

  /* ---------- Utilidades ---------- */
  const clone = o => JSON.parse(JSON.stringify(o));
  const uid = p => (p || 'id') + '-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  const hoy = () => new Date().toISOString().slice(0, 10);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const _nf = {};
  function fmt(n, dec = 2) {
    if (n == null || n === '' || isNaN(n)) return '—';
    const k = 'f' + dec;
    if (!_nf[k]) _nf[k] = new Intl.NumberFormat('es-AR', { minimumFractionDigits: dec, maximumFractionDigits: dec });
    return _nf[k].format(n);
  }
  function fmtQ(n, max = 3) { // cantidades: sin ceros sobrantes
    if (n == null || n === '' || isNaN(n)) return '—';
    const k = 'q' + max;
    if (!_nf[k]) _nf[k] = new Intl.NumberFormat('es-AR', { maximumFractionDigits: max });
    return _nf[k].format(n);
  }
  const money = (n, dec = 0) => (n == null || isNaN(n)) ? '—' : '$ ' + fmt(n, dec);
  const usd = (n, dec = 0) => (n == null || isNaN(n)) ? '—' : 'US$ ' + fmt(n, dec);
  // Valor para mostrar dentro de un input (sin separador de miles para que se pueda editar)
  function inNum(n) {
    if (n == null || n === '' || isNaN(n)) return '';
    if (!_nf.in) _nf.in = new Intl.NumberFormat('es-AR', { maximumFractionDigits: 6 });
    return _nf.in.format(n);
  }
  // Acepta "1.234,5", "1234,5", "1234.5", "12.500", "$ 3.000", "15%"
  function parseNum(s) {
    if (typeof s === 'number') return isNaN(s) ? null : s;
    if (s == null) return null;
    s = String(s).trim().replace(/\s|\$|%|US/gi, '');
    if (s === '') return null;
    if (s.includes(',')) s = s.replace(/\./g, '').replace(',', '.');
    else if (/^-?\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, '');
    const n = Number(s);
    return isNaN(n) ? null : n;
  }
  const UNI = { m2: 'm²', m3: 'm³' };
  const u = x => UNI[x] || (x || '');
  const slug = s => (s || 'obra').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
    .replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '').slice(0, 50) || 'obra';
  function letra(i) { let s = ''; i++; while (i > 0) { i--; s = String.fromCharCode(97 + (i % 26)) + s; i = Math.floor(i / 26); } return s; }

  /* ---------- Catálogo ---------- */
  function getCatalogo() {
    try { const s = LS.getItem(K.cat); if (s) return normalizarCatalogo(JSON.parse(s)); } catch (e) { }
    return normalizarCatalogo(clone(window.CATALOGO_BASE));
  }
  function setCatalogo(c) { c.actualizado = new Date().toISOString(); LS.setItem(K.cat, JSON.stringify(c)); }
  function normalizarCatalogo(c) {
    c.version = c.version || 1; c.tipo = 'catalogo';
    c.rubros = c.rubros || []; c.insumos = c.insumos || []; c.recetas = c.recetas || [];
    const base = {}; ((window.CATALOGO_BASE && window.CATALOGO_BASE.recetas) || []).forEach(r => base[r.id] = r);
    c.recetas.forEach(r => {
      r.comp = r.comp || [];
      if (r.puntos === undefined) r.puntos = base[r.id] && base[r.id].puntos ? base[r.id].puntos.slice() : [];
      if (r.rend === undefined) r.rend = null;
    });
    c.proveedores = c.proveedores || []; c.precios = c.precios || []; c.alias = c.alias || {};
    return c;
  }
  /* Precios por proveedor: el último cargado (por fecha) es el vigente */
  const DIAS_VIEJO = 30;
  function preciosVigentes(c) {
    const v = {};
    (c.precios || []).forEach(p => {
      const m = v[p.ins] || (v[p.ins] = {});
      const ant = m[p.prov];
      if (!ant || (p.fecha || '') >= (ant.fecha || '')) m[p.prov] = p;
    });
    return v;
  }
  function masBarato(vig, insId) {
    const m = vig[insId]; if (!m) return null;
    let mejor = null;
    Object.values(m).forEach(p => { const n = parseNum(p.precio); if (n != null && (!mejor || n < parseNum(mejor.precio))) mejor = p; });
    return mejor;
  }
  function diasDesde(fecha) {
    if (!fecha) return null;
    return Math.floor((Date.now() - new Date(fecha + 'T12:00').getTime()) / 86400000);
  }

  /* ---------- Obras ---------- */
  const REPARTO_BASE = [
    ['Diseño de arquitectura', 18], ['Cómputo y presupuesto', 18.5], ['Cálculo estructural y predimensionado', 22.5],
    ['Planos constructivos', 21.5], ['Dirección y seguimiento de obra', 19.5]
  ];
  function nuevaObra(nombre) {
    return {
      version: 1, tipo: 'obra', id: uid('obra'),
      nombre: nombre || 'Obra nueva', cliente: '', ubicacion: '', fecha: hoy(), superficie: null,
      tipoObra: '', notas: '', condiciones: 'Presupuesto válido por 15 días. Los materiales se compran por separado y no incluyen flete.',
      usd: { cot: null, fuente: 'Dólar BNA vendedor', fecha: hoy() },
      honorarios: { pct: 15, base: 'mo', reparto: REPARTO_BASE.map(([n, p]) => ({ id: uid('h'), nombre: n, pct: p })) },
      etapas: [{ id: uid('e'), nombre: 'Etapa 1', modo: 'unitario', monto: null, tareas: [] }],
      extras: [], compras: {}, locales: [], compra: {}, plan: { inicio: null, base: null },
      adicionales: [
        { id: uid('a'), nombre: 'IVA', tipo: 'pct', valor: 0 },
        { id: uid('a'), nombre: 'Movilidad', tipo: 'monto', valor: 0 },
        { id: uid('a'), nombre: 'Seguro', tipo: 'monto', valor: 0 }
      ]
    };
  }
  function normalizarObra(o) {
    const base = nuevaObra();
    for (const k of Object.keys(base)) if (o[k] === undefined) o[k] = base[k];
    o.tipo = 'obra';
    o.usd = Object.assign({ cot: null, fuente: '', fecha: '' }, o.usd || {});
    o.honorarios = Object.assign({ pct: 15, base: 'mo', reparto: [] }, o.honorarios || {});
    o.etapas.forEach(e => { e.tareas = e.tareas || []; e.modo = e.modo || 'unitario'; });
    o.compras = o.compras || {}; o.extras = o.extras || []; o.adicionales = o.adicionales || []; o.locales = o.locales || []; o.compra = o.compra || {};
    o.plan = Object.assign({ inicio: null, base: null }, o.plan || {});
    o.etapas.forEach(e => e.tareas.forEach(t => {
      t.plan = Object.assign({ dias: null, rend: null, dep: [], lag: 0, gremio: '', iniR: null, finR: null }, t.plan || {});
      t.puntos = t.puntos || []; t.puntosOk = t.puntosOk || {};
    }));
    o.locales.forEach(l => { l.art = l.art || []; });
    return o;
  }
  function listObras() { try { return JSON.parse(LS.getItem(K.obras) || '[]'); } catch (e) { return []; } }
  function getObra(id) { try { const s = LS.getItem(K.obra(id)); return s ? normalizarObra(JSON.parse(s)) : null; } catch (e) { return null; } }
  function setObra(o) {
    o.actualizado = new Date().toISOString();
    LS.setItem(K.obra(o.id), JSON.stringify(o));
    const l = listObras().filter(x => x.id !== o.id);
    l.push({ id: o.id, nombre: o.nombre });
    l.sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'));
    LS.setItem(K.obras, JSON.stringify(l));
  }
  function delObra(id) {
    LS.removeItem(K.obra(id)); LS.removeItem(K.sucio('obra:' + id)); LS.removeItem(K.archivo('obra:' + id));
    LS.setItem(K.obras, JSON.stringify(listObras().filter(x => x.id !== id)));
    if (getActual() === id) LS.removeItem(K.actual);
  }
  const getActual = () => LS.getItem(K.actual);
  const setActual = id => LS.setItem(K.actual, id);

  /* ---------- Estado de guardado ---------- */
  const setSucio = (k, v) => v ? LS.setItem(K.sucio(k), '1') : LS.removeItem(K.sucio(k));
  const esSucio = k => LS.getItem(K.sucio(k)) === '1';
  const getArchivo = k => LS.getItem(K.archivo(k));
  const setArchivo = (k, n) => n ? LS.setItem(K.archivo(k), n) : LS.removeItem(K.archivo(k));

  /* ---------- Archivos JSON ----------
     En Chrome/Edge se usa la API de archivos: la primera vez elegís dónde guardar
     y después "Guardar" sobrescribe el mismo archivo. En otros navegadores se descarga. */
  function idb() {
    return new Promise((res, rej) => {
      const r = indexedDB.open('gdo', 1);
      r.onupgradeneeded = () => r.result.createObjectStore('handles');
      r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
    });
  }
  async function idbGet(k) {
    try { const db = await idb(); return await new Promise(res => { const q = db.transaction('handles').objectStore('handles').get(k); q.onsuccess = () => res(q.result || null); q.onerror = () => res(null); }); }
    catch (e) { return null; }
  }
  async function idbSet(k, v) {
    try { const db = await idb(); await new Promise(res => { const tx = db.transaction('handles', 'readwrite'); tx.objectStore('handles').put(v, k); tx.oncomplete = res; tx.onerror = res; }); }
    catch (e) { }
  }
  const tieneFS = 'showSaveFilePicker' in window;
  async function permiso(h) {
    const o = { mode: 'readwrite' };
    if ((await h.queryPermission(o)) === 'granted') return true;
    return (await h.requestPermission(o)) === 'granted';
  }
  const TIPOS = [{ description: 'Archivo JSON', accept: { 'application/json': ['.json'] } }];

  async function guardarArchivo(clave, obj, nombreSugerido, opciones = {}) {
    const txt = JSON.stringify(obj, null, 2);
    if (tieneFS) {
      try {
        let h = opciones.como ? null : await idbGet(clave);
        if (h && !(await permiso(h))) h = null;
        if (!h) { h = await window.showSaveFilePicker({ suggestedName: nombreSugerido, types: TIPOS }); await idbSet(clave, h); }
        const w = await h.createWritable(); await w.write(txt); await w.close();
        setArchivo(clave, h.name); setSucio(clave, false);
        return h.name;
      } catch (e) {
        if (e.name === 'AbortError') return null;
        throw e;
      }
    }
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([txt], { type: 'application/json' }));
    a.download = nombreSugerido; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 3000);
    setArchivo(clave, nombreSugerido + ' (descargado)'); setSucio(clave, false);
    return nombreSugerido;
  }
  async function abrirArchivo() {
    if ('showOpenFilePicker' in window) {
      try {
        const [h] = await window.showOpenFilePicker({ types: TIPOS });
        const f = await h.getFile();
        return { data: JSON.parse(await f.text()), handle: h, nombre: f.name };
      } catch (e) {
        if (e.name === 'AbortError') return null;
        if (e instanceof SyntaxError) throw new Error('El archivo no es un JSON válido.');
        throw e;
      }
    }
    return new Promise((res, rej) => {
      const i = document.createElement('input'); i.type = 'file'; i.accept = '.json,application/json';
      i.onchange = async () => {
        const f = i.files[0]; if (!f) return res(null);
        try { res({ data: JSON.parse(await f.text()), handle: null, nombre: f.name }); }
        catch (e) { rej(new Error('El archivo no es un JSON válido.')); }
      };
      i.click();
    });
  }
  async function recordarArchivo(clave, handle, nombre) {
    if (handle) await idbSet(clave, handle);
    setArchivo(clave, nombre); setSucio(clave, false);
  }

  /* ---------- Avisos ---------- */
  let _t;
  function toast(msg, tipo) {
    document.querySelectorAll('.toast').forEach(x => x.remove());
    const d = document.createElement('div'); d.className = 'toast' + (tipo === 'error' ? ' error' : '');
    d.setAttribute('role', 'status'); d.textContent = msg; document.body.appendChild(d);
    clearTimeout(_t); _t = setTimeout(() => d.remove(), tipo === 'error' ? 6000 : 2800);
  }

  /* ---------- Íconos ---------- */
  const ICO = {
    arriba: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 10l4-4 4 4"/></svg>',
    abajo: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 6l4 4 4-4"/></svg>',
    borrar: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 4l8 8M12 4l-8 8"/></svg>',
    medir: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="1.5" y="5" width="13" height="6"/><path d="M4 5v2.5M6.5 5v1.5M9 5v2.5M11.5 5v1.5"/></svg>',
    copiar: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="5" y="5" width="8.5" height="8.5"/><path d="M3 11V2.5h8.5"/></svg>',
    volver: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M6 4L2.5 7.5 6 11M3 7.5h7a3.5 3.5 0 010 7H8"/></svg>'
  };

  /* ---------- Marca ---------- */
  // Monograma K hueco, aproximado al logo de KRAST (reemplazable por el SVG original)
  const LOGO_K = (t = 24, color = 'currentColor') => `<svg width="${t}" height="${t}" viewBox="0 0 100 100" aria-hidden="true" fill="none" stroke="${color}" stroke-width="7" stroke-linejoin="miter"><path d="M14 8H36V42L66 8H94L60 46L94 92H66L44 62L36 70V92H14Z"/></svg>`;

  /* ---------- Navegación ---------- */
  const MODULOS = [
    { id: 'catalogo', href: 'catalogo.html', t: 'Catálogo', listo: true },
    { id: 'presupuesto', href: 'presupuesto.html', t: 'Presupuesto', listo: true },
    { id: 'computo', href: 'computo.html', t: 'Cómputo', listo: true },
    { id: 'compras', href: 'compras.html', t: 'Compras y precios', listo: true },
    { id: 'plan', href: 'plan.html', t: 'Plan de trabajos', listo: true },
    { id: 'estructura', href: 'estructura.html', t: 'Estructura', listo: false },
    { id: 'tramites', href: 'tramites.html', t: 'Trámites', listo: false },
    { id: 'planos', href: 'planos.html', t: 'Planos', listo: false },
    { id: 'reuniones', href: 'reuniones.html', t: 'Reuniones y certificación', listo: false }
  ];
  function nav(activo) {
    const el = document.getElementById('gdo-nav'); if (!el) return;
    el.className = 'nav';
    el.innerHTML = `<a class="marca" href="index.html" aria-label="KRAST Studio, Gestión de obra: inicio">
        ${LOGO_K(24)}<span><span class="m-nom">KRAST</span><span class="m-sub">Studio · Gestión de obra</span></span></a>` +
      MODULOS.map(m => m.listo
        ? `<a class="mod${m.id === activo ? ' activo' : ''}" href="${m.href}"${m.id === activo ? ' aria-current="page"' : ''}>${m.t}</a>`
        : `<span class="mod" title="Próximamente">${m.t}</span>`).join('') +
      `<a class="mod ayuda${activo === 'ayuda' ? ' activo' : ''}" href="ayuda.html">Ayuda</a>`;
    // Altura de la barra para que los paneles fijos queden debajo
    const medir = () => document.documentElement.style.setProperty('--nav-h', el.offsetHeight + 'px');
    medir(); window.addEventListener('resize', medir);
  }

  /* ---------- Cálculo de una obra ----------
     Devuelve todos los importes para pantalla, rótulo, PDF y futuros módulos. */
  /* Locales: piso, cielorraso, muros netos, perímetro y volumen */
  const MEDIDAS = {
    piso: { t: 'Sup. de piso', u: 'm2' }, cielo: { t: 'Sup. de cielorraso', u: 'm2' },
    muros: { t: 'Sup. de muros (neta)', u: 'm2' }, perim: { t: 'Perímetro', u: 'ml' }, vol: { t: 'Volumen', u: 'm3' },
    agua: { t: 'Bocas de agua (fría + caliente)', u: 'un' }, desague: { t: 'Bocas de desagüe', u: 'un' },
    elec: { t: 'Bocas eléctricas', u: 'un' }, gas: { t: 'Bocas de gas', u: 'un' }
  };
  /* Artefactos: bocas que necesita cada uno (af/ac agua fría/caliente, de desagüe, el eléctrica, gs gas) */
  const ARTEFACTOS = [
    { id: 'inodoro', t: 'Inodoro', af: 1, de: 1, nota: 'desagüe 110' },
    { id: 'bidet', t: 'Bidet', af: 1, ac: 1, de: 1 },
    { id: 'lavatorio', t: 'Lavatorio / bacha de baño', af: 1, ac: 1, de: 1 },
    { id: 'ducha', t: 'Ducha', af: 1, ac: 1, de: 1, nota: 'rejilla de piso' },
    { id: 'banera', t: 'Bañera', af: 1, ac: 1, de: 1 },
    { id: 'mingitorio', t: 'Mingitorio', af: 1, de: 1 },
    { id: 'pileta-cocina', t: 'Pileta de cocina', af: 1, ac: 1, de: 1 },
    { id: 'pileta-lavar', t: 'Pileta de lavar', af: 1, ac: 1, de: 1 },
    { id: 'lavarropas', t: 'Lavarropas', af: 1, de: 1, el: 1 },
    { id: 'lavavajillas', t: 'Lavavajillas', af: 1, de: 1, el: 1 },
    { id: 'anafe-gas', t: 'Anafe o cocina a gas', gs: 1, el: 1, nota: 'toma para encendido' },
    { id: 'horno-elec', t: 'Horno eléctrico', el: 1, nota: 'circuito especial' },
    { id: 'anafe-elec', t: 'Anafe eléctrico / inducción', el: 1, nota: 'circuito especial' },
    { id: 'heladera', t: 'Heladera', el: 1 },
    { id: 'campana', t: 'Campana / extractor', el: 1 },
    { id: 'termo-gas', t: 'Termotanque o calefón a gas', af: 1, ac: 1, gs: 1, nota: 'ventilación' },
    { id: 'termo-elec', t: 'Termotanque eléctrico', af: 1, ac: 1, el: 1 },
    { id: 'calefactor', t: 'Calefactor TB', gs: 1, nota: 'salida al exterior' },
    { id: 'aire', t: 'Aire acondicionado', el: 1, de: 1, nota: 'desagüe de condensado' },
    { id: 'toallero', t: 'Toallero eléctrico', el: 1 },
    { id: 'parrilla', t: 'Parrilla con anafe a gas', gs: 1 }
  ];
  const ART = Object.fromEntries(ARTEFACTOS.map(a => [a.id, a]));
  function bocasLocal(l) {
    const b = { af: 0, ac: 0, de: 0, el: 0, gs: 0 };
    (l.art || []).forEach(x => {
      const a = ART[x.a], n = parseNum(x.n); if (!a) return;
      const k = n == null ? 1 : n;
      ['af', 'ac', 'de', 'el', 'gs'].forEach(f => b[f] += (a[f] || 0) * k);
    });
    b.luz = parseNum(l.luz) || 0; b.tomas = parseNum(l.tomas) || 0;
    return b;
  }
  function calcLocal(l) {
    const L = parseNum(l.l), A = parseNum(l.a), H = parseNum(l.h) || 0;
    const supM = parseNum(l.sup), perM = parseNum(l.per);
    const piso = supM != null ? supM : (L != null && A != null ? L * A : 0);
    const perim = perM != null ? perM : (L != null && A != null ? 2 * (L + A) : 0);
    const murosB = perim * H;
    const b = bocasLocal(l);
    return { piso, cielo: piso, perim, murosB, muros: Math.max(0, murosB - (parseNum(l.ab) || 0)), vol: piso * H,
      agua: b.af + b.ac, desague: b.de, elec: b.luz + b.tomas + b.el, gas: b.gs, bocas: b };
  }
  function mapaLocales(o) {
    const m = {};
    ((o && o.locales) || []).forEach(l => { m[l.id] = Object.assign({ nombre: l.nombre }, calcLocal(l)); });
    return m;
  }
  function parcialMedicion(m, locs) {
    if (m.loc) {
      const L = locs && locs[m.loc]; if (!L) return 0;
      const n = parseNum(m.n);
      return (n == null ? 1 : n) * (L[m.med || 'piso'] || 0);
    }
    const dims = [m.l, m.a, m.h].map(parseNum).filter(v => v != null);
    if (!dims.length) return 0;
    const n = parseNum(m.n);
    return (n == null ? 1 : n) * dims.reduce((p, v) => p * v, 1);
  }
  function cantidadTarea(t, locs) {
    if (t.med && t.med.length) return t.med.reduce((s, m) => s + parcialMedicion(m, locs), 0);
    return parseNum(t.cant) || 0;
  }
  function calcularObra(o, cat) {
    const rec = {}; cat.recetas.forEach(r => rec[r.id] = r);
    const ins = {}; cat.insumos.forEach(i => ins[i.id] = i);
    const nec = {};
    const avisos = [];
    const locs = mapaLocales(o);

    const etapas = o.etapas.map((e, ei) => {
      const montoE = parseNum(e.monto) || 0;
      let pctSum = 0;
      const matE = {};
      const tareas = e.tareas.map((t, ti) => {
        const codigo = (ei + 1) + '.' + letra(ti);
        const matT = {};
        const cant = cantidadTarea(t, locs);
        const r = t.receta ? rec[t.receta] || null : null;
        let pu = null, monto = 0, pct = null, puCatalogo = false;
        if (e.modo === 'porcentaje') {
          pct = parseNum(t.pct) || 0; pctSum += pct;
          monto = montoE * pct / 100;
          pu = cant ? monto / cant : null;
        } else {
          pu = parseNum(t.pu);
          if (pu == null && r && parseNum(r.mo) != null) { pu = parseNum(r.mo); puCatalogo = true; }
          monto = (pu || 0) * cant;
        }
        if (r) r.comp.forEach(c => {
          const q = cant * (parseNum(c.cons) || 0);
          if (!q) return;
          matE[c.ins] = (matE[c.ins] || 0) + q;
          matT[c.ins] = (matT[c.ins] || 0) + q;
          const n = nec[c.ins] || (nec[c.ins] = { cant: 0, origen: [] });
          n.cant += q; n.origen.push(codigo + ' ' + (t.desc || r.nombre));
        });
        if (t.receta && !r) avisos.push(`La tarea ${codigo} usa un ítem que ya no está en el catálogo.`);
        return { id: t.id, codigo, cant, pu, puCatalogo, monto, pct, receta: r, mat: matT };
      });
      const subtotal = tareas.reduce((s, t) => s + t.monto, 0);
      if (e.modo === 'porcentaje' && e.tareas.length && Math.abs(pctSum - 100) > 0.01)
        avisos.push(`Etapa ${ei + 1}: los porcentajes suman ${fmtQ(pctSum, 2)}% (deberían sumar 100%).`);
      return { id: e.id, numero: ei + 1, subtotal, pctSum, tareas, mat: matE };
    });
    const mo = etapas.reduce((s, e) => s + e.subtotal, 0);

    let sinPrecio = 0;
    const materiales = Object.keys(nec).map(id => {
      const i = ins[id];
      const ov = (o.compras || {})[id] || {};
      if (!i) { avisos.push('Un ítem usa un insumo que ya no está en el catálogo.'); return null; }
      const cont = parseNum(i.cont) || 1;
      const auto = Math.ceil(nec[id].cant / cont - 1e-9);
      const comprar = ov.cant != null ? ov.cant : auto;
      const precioCat = parseNum(i.precio);
      const precio = ov.precio != null ? ov.precio : precioCat;
      if (precio == null) sinPrecio++;
      return {
        id, insumo: i, necesario: nec[id].cant, origen: nec[id].origen, auto, comprar,
        ajustado: ov.cant != null, precio, precioCat, precioObra: ov.precio != null,
        subtotal: (precio || 0) * comprar
      };
    }).filter(Boolean).sort((a, b) =>
      (a.insumo.cat || '').localeCompare(b.insumo.cat || '', 'es') || a.insumo.nombre.localeCompare(b.insumo.nombre, 'es'));
    const matCatalogo = materiales.reduce((s, m) => s + m.subtotal, 0);
    const extras = (o.extras || []).map(x => ({ id: x.id, subtotal: (parseNum(x.cant) || 0) * (parseNum(x.precio) || 0) }));
    const matExtras = extras.reduce((s, x) => s + x.subtotal, 0);
    const mat = matCatalogo + matExtras;
    if (sinPrecio) avisos.push(`${sinPrecio} material${sinPrecio > 1 ? 'es' : ''} sin precio: cargalos en el catálogo o en la pestaña Materiales.`);

    const h = o.honorarios || {};
    const baseHon = h.base === 'mo_mat' ? mo + mat : mo;
    const honorarios = baseHon * (parseNum(h.pct) || 0) / 100;
    const reparto = (h.reparto || []).map(r => ({ id: r.id, monto: honorarios * (parseNum(r.pct) || 0) / 100 }));
    const repartoSum = (h.reparto || []).reduce((s, r) => s + (parseNum(r.pct) || 0), 0);
    if ((h.reparto || []).length && Math.abs(repartoSum - 100) > 0.01)
      avisos.push(`El reparto de honorarios suma ${fmtQ(repartoSum, 2)}% (debería sumar 100%).`);

    const subtotal = mo + mat + honorarios;
    const adicionales = (o.adicionales || []).map(a => ({
      id: a.id, monto: a.tipo === 'pct' ? subtotal * (parseNum(a.valor) || 0) / 100 : (parseNum(a.valor) || 0)
    }));
    const adic = adicionales.reduce((s, a) => s + a.monto, 0);
    const total = subtotal + adic;
    const cot = parseNum(o.usd && o.usd.cot);
    const sup = parseNum(o.superficie);
    return {
      locs, etapas, mo, materiales, extras, matCatalogo, matExtras, mat, sinPrecio,
      baseHon, honorarios, reparto, repartoSum, subtotal, adicionales, adic, total,
      cot, totalUsd: cot ? total / cot : null, sup,
      m2: sup ? total / sup : null, usdM2: sup && cot ? total / cot / sup : null, avisos
    };
  }

  /* ---------- Fechas (días hábiles lunes a viernes) ---------- */
  const s2d = s => { if (!s) return null; const [y, m, d] = s.split('-').map(Number); return new Date(Date.UTC(y, m - 1, d)); };
  const d2s = d => d ? d.toISOString().slice(0, 10) : null;
  const habil = d => { const w = d.getUTCDay(); return w >= 1 && w <= 5; };
  const masDias = (d, n) => new Date(d.getTime() + n * 86400000);
  function aHabil(d) { let x = d; while (!habil(x)) x = masDias(x, 1); return x; }
  function sumarHabiles(d, n) {   // n puede ser negativo
    let x = d, paso = n >= 0 ? 1 : -1, k = Math.abs(n);
    while (k > 0) { x = masDias(x, paso); if (habil(x)) k--; }
    return x;
  }
  function habilesEntre(a, b) {   // días hábiles de a a b, ambos incluidos
    if (!a || !b || b < a) return 0;
    let n = 0; for (let x = a; x <= b; x = masDias(x, 1)) if (habil(x)) n++;
    return n;
  }
  const fechaAR = s => s ? s2d(s).toLocaleDateString('es-AR', { day: '2-digit', month: '2-digit', year: '2-digit', timeZone: 'UTC' }) : '—';

  const GREMIOS = ['Albañil', 'Construcción en seco', 'Hormigón armado', 'Plomero', 'Gasista', 'Electricista', 'Techista',
    'Impermeabilizador', 'Yesero', 'Colocador', 'Pintor', 'Carpintero', 'Herrero', 'Vidriero', 'Marmolero', 'Limpieza'];
  const GREMIO_RUBRO = { r01: 'Albañil', r02: 'Albañil', r03: 'Hormigón armado', r04: 'Albañil', r05: 'Construcción en seco', r06: 'Impermeabilizador',
    r07: 'Techista', r08: 'Albañil', r09: 'Albañil', r10: 'Construcción en seco', r11: 'Colocador', r12: 'Colocador', r13: 'Carpintero',
    r14: 'Plomero', r15: 'Electricista', r16: 'Gasista', r17: 'Pintor', r18: 'Limpieza' };

  /* ---------- Plan de trabajos ----------
     Cada tarea: duración en días hábiles (a mano, o cantidad ÷ rendimiento), dependencias fin-inicio
     con desfase en días hábiles, y fechas reales que corren a las que dependen de ella. */
  function calcularPlan(o, cat, C) {
    C = C || calcularObra(o, cat);
    const hoy = s2d(new Date().toISOString().slice(0, 10));
    const inicio = aHabil(s2d(o.plan.inicio) || hoy);
    const lista = [], porId = {}, avisos = [];
    o.etapas.forEach((e, ei) => e.tareas.forEach((t, ti) => {
      const ct = C.etapas[ei].tareas[ti], p = t.plan, r = ct.receta;
      const rend = parseNum(p.rend) != null ? parseNum(p.rend) : (r ? parseNum(r.rend) : null);
      const durAuto = rend && ct.cant ? Math.max(1, Math.ceil(ct.cant / rend - 1e-9)) : null;
      const durMan = parseNum(p.dias);
      const dur = Math.max(1, Math.round(durMan != null ? durMan : (durAuto != null ? durAuto : 1)));
      const pts = (r && r.puntos ? r.puntos : []).concat(t.puntos || []);
      const x = { id: t.id, t, e, ei, ti, ct, codigo: ct.codigo, nombre: t.desc || (r && r.nombre) || 'Tarea sin descripción',
        gremio: p.gremio || (r && GREMIO_RUBRO[r.rubro]) || '', gremioSug: !p.gremio, dur, durAuto, durMan, rend,
        sinDur: durMan == null && durAuto == null, puntos: pts, puntosOk: pts.filter(q => t.puntosOk[q]).length };
      lista.push(x); porId[t.id] = x;
    }));
    // orden topológico con detección de ciclos
    const estado = {};
    function resolver(x, pila) {
      if (estado[x.id] === 2) return;
      if (estado[x.id] === 1) { avisos.push(`Hay una dependencia circular que pasa por la tarea ${x.codigo}: se ignoró.`); return 'ciclo'; }
      estado[x.id] = 1;
      let ini = inicio;
      (x.t.plan.dep || []).forEach(did => {
        const d = porId[did]; if (!d || d === x) return;
        if (resolver(d) === 'ciclo' && estado[d.id] !== 2) return;
        const cand = sumarHabiles(d.fin, 1 + (Math.round(parseNum(x.t.plan.lag) || 0)));
        if (cand > ini) ini = cand;
      });
      x.iniPlan = aHabil(ini);
      const iniR = s2d(x.t.plan.iniR), finR = s2d(x.t.plan.finR);
      x.ini = iniR || x.iniPlan;
      x.fin = finR || sumarHabiles(aHabil(x.ini), x.dur - 1);
      if (finR && iniR && finR < iniR) avisos.push(`Tarea ${x.codigo}: la fecha real de fin es anterior a la de inicio.`);
      x.real = { ini: !!iniR, fin: !!finR };
      x.estado = finR ? 'fin' : iniR ? (x.fin < hoy ? 'atr' : 'curso') : (x.ini < hoy ? 'atr' : 'pend');
      estado[x.id] = 2;
    }
    lista.forEach(x => resolver(x));
    const base = o.plan.base && o.plan.base.t ? o.plan.base.t : null;
    lista.forEach(x => {
      x.base = base && base[x.id] ? { ini: s2d(base[x.id].ini), fin: s2d(base[x.id].fin) } : null;
      x.atraso = x.base ? (x.fin > x.base.fin ? habilesEntre(masDias(x.base.fin, 1), x.fin) : -habilesEntre(masDias(x.fin, 1), x.base.fin)) : null;
    });
    const fin = lista.reduce((m, x) => x.fin > m ? x.fin : m, inicio);
    const finBase = base ? lista.reduce((m, x) => x.base && x.base.fin > m ? x.base.fin : m, inicio) : null;
    // Encargos anticipados (materiales adicionales con tarea y semanas de anticipación)
    const encargos = o.extras.filter(x => x.tarea).map(x => {
      const tt = porId[x.tarea], sem = parseNum(x.anticip) || 0;
      const cuando = tt ? masDias(tt.ini, -Math.round(sem * 7)) : null;
      const est = (o.compra['x|' + x.id] || {}).estado || 'pendiente';
      const dias = cuando ? Math.round((cuando - hoy) / 86400000) : null;
      const alerta = est !== 'pendiente' ? 'ok' : dias < 0 ? 'vencido' : dias <= 7 ? 'semana' : dias <= 21 ? 'proximo' : 'lejano';
      return { x, tarea: tt, sem, cuando, est, dias, alerta };
    }).sort((a, b) => (a.cuando || 0) - (b.cuando || 0));
    return { hoy, inicio, fin, finBase, lista, porId, avisos: [...new Set(avisos)], encargos, duracion: habilesEntre(inicio, fin) };
  }

  /* ---------- Flujo de fondos quincenal del cliente ----------
     Mano de obra repartida en los días hábiles de cada tarea. Materiales en la quincena anterior
     al inicio de la tarea (o en la fecha de encargo). Honorarios en proporción a la mano de obra
     y adicionales en proporción al resto. */
  function quincena(d) { const y = d.getUTCFullYear(), m = d.getUTCMonth(), q = d.getUTCDate() <= 15 ? 1 : 2; return { k: y * 100 + m * 2 + q, y, m, q }; }
  function qAnterior(q) { return q.q === 2 ? { y: q.y, m: q.m, q: 1, k: q.k - 1 } : (q.m === 0 ? { y: q.y - 1, m: 11, q: 2, k: (q.y - 1) * 100 + 22 + 2 } : { y: q.y, m: q.m - 1, q: 2, k: q.y * 100 + (q.m - 1) * 2 + 2 }); }
  function qSiguiente(q) { return q.q === 1 ? { y: q.y, m: q.m, q: 2, k: q.k + 1 } : (q.m === 11 ? { y: q.y + 1, m: 0, q: 1, k: (q.y + 1) * 100 + 1 } : { y: q.y, m: q.m + 1, q: 1, k: q.y * 100 + (q.m + 1) * 2 + 1 }); }
  function qEtiqueta(q) {
    const mes = new Date(Date.UTC(q.y, q.m, 1)).toLocaleDateString('es-AR', { month: 'short', year: 'numeric', timeZone: 'UTC' }).replace('.', '');
    const ult = new Date(Date.UTC(q.y, q.m + 1, 0)).getUTCDate();
    return { corto: `${q.q === 1 ? '1ª' : '2ª'} ${mes}`, rango: q.q === 1 ? '1 al 15' : `16 al ${ult}` };
  }
  function calcularFlujo(o, cat, C, P) {
    C = C || calcularObra(o, cat); P = P || calcularPlan(o, cat, C);
    const q0 = quincena(P.inicio), qPrevio = qAnterior(q0);
    const filas = {};
    const fila = q => filas[q.k] || (filas[q.k] = { q, mo: 0, mat: 0, hon: 0, adic: 0 });
    const enQ = (d) => { const q = quincena(d); return q.k < q0.k ? qPrevio : q; };
    P.lista.forEach(x => {
      // mano de obra
      const dias = []; for (let d = aHabil(x.ini); d <= x.fin; d = masDias(d, 1)) if (habil(d)) dias.push(d);
      const porDia = dias.length ? x.ct.monto / dias.length : 0;
      if (!dias.length && x.ct.monto) fila(enQ(x.ini)).mo += x.ct.monto;
      dias.forEach(d => fila(enQ(d)).mo += porDia);
    });
    // materiales del catálogo: costo de compra repartido entre tareas según cantidad
    const qPago = x => { const q = quincena(x.ini); return q.k <= q0.k ? qPrevio : qAnterior(q); };
    C.materiales.forEach(m => {
      if (!m.subtotal) return;
      const tot = m.necesario || 1;
      P.lista.forEach(x => { const q = x.ct.mat[m.id]; if (q) fila(qPago(x)).mat += m.subtotal * q / tot; });
    });
    // materiales adicionales
    o.extras.forEach((x, i) => {
      const sub = C.extras[i].subtotal; if (!sub) return;
      const tt = x.tarea && P.porId[x.tarea];
      if (!tt) { fila(qPrevio).mat += sub; return; }
      const sem = parseNum(x.anticip) || 0;
      if (sem > 0) fila(enQ(masDias(tt.ini, -Math.round(sem * 7)))).mat += sub;
      else fila(qPago(tt)).mat += sub;
    });
    // honorarios y adicionales proporcionales
    const ks = Object.keys(filas).map(Number).sort((a, b) => a - b);
    if (!ks.length) return { filas: [], total: 0, previo: qPrevio };
    ks.forEach(k => { const f = filas[k]; f.hon = C.mo ? C.honorarios * f.mo / C.mo : 0; });
    const baseAdic = C.subtotal || 1;
    ks.forEach(k => { const f = filas[k]; f.adic = C.adic * (f.mo + f.mat + f.hon) / baseAdic; });
    // completar quincenas vacías intermedias
    const out = []; let q = filas[ks[0]].q;
    while (q.k <= ks[ks.length - 1]) { out.push(filas[q.k] || { q, mo: 0, mat: 0, hon: 0, adic: 0 }); q = qSiguiente(q); }
    let acum = 0; const total = out.reduce((s, f) => s + f.mo + f.mat + f.hon + f.adic, 0);
    out.forEach(f => { f.total = f.mo + f.mat + f.hon + f.adic; acum += f.total; f.acum = acum; f.pct = total ? acum / total : 0;
      f.previo = f.q.k === qPrevio.k && qPrevio.k < q0.k; f.et = qEtiqueta(f.q); });
    return { filas: out, total, previo: qPrevio };
  }

  window.GDO = {
    clone, uid, hoy, esc, fmt, fmtQ, money, usd, inNum, parseNum, u, slug, letra,
    getCatalogo, setCatalogo, normalizarCatalogo, preciosVigentes, masBarato, diasDesde, DIAS_VIEJO,
    nuevaObra, normalizarObra, listObras, getObra, setObra, delObra, getActual, setActual,
    setSucio, esSucio, getArchivo, setArchivo, guardarArchivo, abrirArchivo, recordarArchivo, tieneFS,
    s2d, d2s, habil, aHabil, sumarHabiles, habilesEntre, masDias, fechaAR, GREMIOS, GREMIO_RUBRO, calcularPlan, calcularFlujo, qEtiqueta,
    ARTEFACTOS, ART, bocasLocal,
    toast, ICO, MODULOS, nav, LOGO_K, MEDIDAS, calcLocal, mapaLocales, parcialMedicion, cantidadTarea, calcularObra
  };
})();
