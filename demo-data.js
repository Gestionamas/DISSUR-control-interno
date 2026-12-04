/* =====================================================================
   Rutipollo Control · Generador de datos de prueba
   Lo usa index.html en "modo demostración" y herramientas/sembrar.html
   para llenar Firestore. Genera 2 vendedores, 10 clientes y N días de
   ventas, compras, gastos, mermas, rendiciones, cobros y recorridos.
   ===================================================================== */
(function(){
  'use strict';
  const OFF = 5 * 3600e3, DIA = 864e5;
  const r2 = x => Math.round(x * 100) / 100;
  const lp = ms => { const d = new Date(ms - OFF); return {y:d.getUTCFullYear(), m:d.getUTCMonth(), d:d.getUTCDate(), dow:d.getUTCDay(), h:d.getUTCHours()}; };
  const limaMs = (y, m, d, h = 0, mi = 0) => Date.UTC(y, m, d, h, mi) + OFF;
  const dk = ms => { const p = lp(ms); return p.y + '-' + String(p.m + 1).padStart(2, '0') + '-' + String(p.d).padStart(2, '0'); };

  const CATEGORIAS = [
    {id:'combustible', nombre:'Combustible y transporte', orden:1, icono:'⛽', palabrasClave:['GRIFO','COMBUST','GASOL','PETRO','DIESEL','GLP','GNV','PRIMAX','REPSOL','PECSA','PEAJE','LLANTA','LUBRIC','ESTACION DE SERVICIO']},
    {id:'mantenimiento', nombre:'Mantenimiento del camión', orden:2, icono:'🔧', palabrasClave:['MANTENIMIENTO','REPUESTO','MECANIC','ACEITE','BATERIA','LAVADO','CAMION']},
    {id:'documentos', nombre:'Documentos del vehículo', orden:3, icono:'📄', palabrasClave:['SOAT','REVISION TECNICA','SEGURO']},
    {id:'mercaderia', nombre:'Compra de mercadería', orden:4, icono:'🐔', palabrasClave:['COMPRA DE POLLO','COMPRA DE MERCADER','EMBUTIDO','MERCADER','^POLLO','HUEVO','MENUDENCIA']},
    {id:'honorarios', nombre:'Honorarios', orden:5, icono:'🧾', palabrasClave:['HONORARIO','RECIBO POR H','R.H.E','CONTADOR','CONTABIL']},
    {id:'sueldos', nombre:'Sueldos y jornales', orden:6, icono:'👷', palabrasClave:['SUELDO','JORNAL','PLANILLA','PROPINA']},
    {id:'servicios', nombre:'Luz, agua e internet', orden:7, icono:'💡', palabrasClave:['LUZ','AGUA','SEDAPAL','ENEL','LUZ DEL SUR','INTERNET','CLARO','MOVISTAR','ENTEL']},
    {id:'local', nombre:'Alquiler y local', orden:8, icono:'🏠', palabrasClave:['ALQUILER','ARRIENDO']},
    {id:'insumos', nombre:'Insumos y bolsas', orden:9, icono:'🛍️', palabrasClave:['BOLSA','HIELO','DETERGENTE','LEJIA','GUANTES','PAPEL']},
    {id:'otros', nombre:'Otros gastos', orden:99, icono:'📦', palabrasClave:[]},
  ];

  function generar(op){
    op = Object.assign({dias:30, base:{lat:-12.0464, lng:-77.0428}, semilla:20261202, ahora:Date.now()}, op || {});
    let s = op.semilla >>> 0;
    const rnd = () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
    const ent = (a, b) => a + Math.floor(rnd() * (b - a + 1));
    const uno = arr => arr[Math.floor(rnd() * arr.length)];
    let n = 0; const id = p => p + (++n).toString(36).padStart(5, '0');
    const B = op.base;

    const db = {usuarios:{}, clientes:{}, categorias:{}, ajustes:{}, ventas:{}, compras:{}, gastos:{}, mermas:{}, kardex:{}, rendiciones:{}, cobros:{}, recorridos:{}};
    db.usuarios.u_rosa = {nombre:'Rosa', rol:'duena', activo:true, color:1, creado:op.ahora - 90*DIA, _pass:'demo'};
    db.usuarios.u_carmen = {nombre:'Carmen', rol:'admin', activo:true, color:0, creado:op.ahora - 90*DIA, _pass:'demo'};
    db.usuarios.u_juan = {nombre:'Juan', rol:'vendedor', activo:true, color:2, creado:op.ahora - 90*DIA, _pass:'demo'};
    db.usuarios.u_maria = {nombre:'María', rol:'vendedor', activo:true, color:1, creado:op.ahora - 90*DIA, _pass:'demo'};
    CATEGORIAS.forEach(c => db.categorias[c.id] = Object.assign({tipo:'gasto', activa:true}, c));
    db.ajustes.general = {nombreNegocio:'Rico Pollo Dissur', ubicacionBase:B, metaDiaria:3000, precioReferenciaKg:9.8, taraJaba:2.2, mermaToleradaPct:3, mermasComoEgreso:false, voz:{activa:true, volumen:0.9}, creditoDiasVence:15};

    const nombres = [['Pollería El Buen Sabor','Ruta Norte'],['Restaurante Doña Luchita','Ruta Norte'],['Mercado Central Puesto 14','Ruta Norte'],['Chifa Lung Fung','Ruta Norte'],['Bodega Don Pepe','Ruta Norte'],
      ['Pollos a la Brasa Kikiriki','Ruta Sur'],['Menú Casero La Abuela','Ruta Sur'],['Mercado Modelo Puesto 3','Ruta Sur'],['Cevichería El Muelle','Ruta Sur'],['Hotel Los Andes','Ruta Sur']];
    const cli = nombres.map(([nombre, ruta], i) => { const cid = 'c' + (i + 1); const ang = (i / nombres.length) * Math.PI * 2;
      db.clientes[cid] = {nombre, ruta, telefono:'9' + String(ent(10000000, 99999999)), direccion:'', limiteCredito: i % 3 === 0 ? 1500 : i % 3 === 1 ? 800 : 0,
        ubicacion:{lat:r2((B.lat + (ruta === 'Ruta Norte' ? 0.025 : -0.025) + Math.sin(ang) * 0.012) * 1e4) / 1e4, lng:r2((B.lng + Math.cos(ang) * 0.02) * 1e4) / 1e4}};
      return Object.assign({id:cid}, db.clientes[cid]); });
    const vend = [{id:'u_juan', nombre:'Juan', ruta:'Ruta Norte'}, {id:'u_maria', nombre:'María', ruta:'Ruta Sur'}];

    const hoy = lp(op.ahora);
    const inicio = limaMs(hoy.y, hoy.m, hoy.d) - (op.dias - 1) * DIA;
    db.kardex[id('k')] = {fecha:inicio - 60e3, producto:'pollo', tipo:'inicial', kg:180, jabas:9, costoKg:7.4, nota:'Saldo inicial', creadoPor:'u_rosa', creadoEn:inicio};
    db.kardex[id('k')] = {fecha:inicio - 60e3, producto:'menudencia', tipo:'inicial', kg:25, jabas:0, costoKg:4.2, nota:'Saldo inicial', creadoPor:'u_rosa', creadoEn:inicio};

    for (let d = 0; d < op.dias; d++){
      const dia = inicio + d * DIA, p = lp(dia), esHoy = d === op.dias - 1, domingo = p.dow === 0;
      const horaMax = esHoy ? Math.max(5, lp(op.ahora).h) : 23;
      const tVent = (h, mi) => limaMs(p.y, p.m, p.d, h, mi);
      // ---- ventas en ruta
      let kgDia = 0;
      const ventasDia = [];
      vend.forEach(v => {
        const cs = cli.filter(c => c.ruta === v.ruta); const nv = domingo ? ent(2, 4) : ent(5, 9);
        let h = 6, mi = ent(0, 40); const puntos = [{lat:B.lat, lng:B.lng, t:tVent(6, 0)}], paradas = [];
        for (let i = 0; i < nv; i++){
          mi += ent(20, 55); if (mi >= 60){ h += Math.floor(mi / 60); mi %= 60; }
          if (h >= 15 || h > horaMax || (esHoy && tVent(h, mi) > op.ahora)) break;
          const c = cs[i % cs.length]; const k = r2(6 + rnd() * 30), pk = r2(9.3 + rnd() * 1.4), tot = r2(k * pk);
          const pago = uno(['efectivo','efectivo','efectivo','efectivo','yape','yape','plin','banco','credito','credito']);
          const t = tVent(h, mi), vid = id('v');
          const ub = {lat:r2((c.ubicacion.lat + (rnd() - 0.5) * 0.0008) * 1e5) / 1e5, lng:r2((c.ubicacion.lng + (rnd() - 0.5) * 0.0008) * 1e5) / 1e5};
          db.ventas[vid] = {fecha:t, vendedorId:v.id, vendedorNombre:v.nombre, ruta:v.ruta, clienteId:c.id, clienteNombre:c.nombre,
            items:[{producto:'pollo', kg:k, jabas:Math.floor(k / 20), precioKg:pk, subtotal:tot}].concat(rnd() < 0.2 ? [{producto:'menudencia', kg:r2(2 + rnd() * 4), jabas:0, precioKg:6.5, subtotal:0}] : []),
            total:tot, pago, pagado: pago === 'credito' ? 0 : tot, saldo: pago === 'credito' ? tot : 0, ubicacion:ub, anulada:false, creadoPor:v.id, creadoEn:t};
          const it = db.ventas[vid].items; if (it[1]){ it[1].subtotal = r2(it[1].kg * it[1].precioKg); db.ventas[vid].total = r2(tot + it[1].subtotal); if (pago === 'credito') db.ventas[vid].saldo = db.ventas[vid].total; else db.ventas[vid].pagado = db.ventas[vid].total; }
          kgDia += k; ventasDia.push(vid);
          const prev = puntos[puntos.length - 1];
          for (let s2 = 1; s2 <= 3; s2++) puntos.push({lat:prev.lat + (ub.lat - prev.lat) * s2 / 3 + (rnd() - 0.5) * 0.002, lng:prev.lng + (ub.lng - prev.lng) * s2 / 3 + (rnd() - 0.5) * 0.002, t:prev.t + (t - prev.t) * s2 / 3});
          puntos[puntos.length - 1] = {lat:ub.lat, lng:ub.lng, t};
          paradas.push({lat:ub.lat, lng:ub.lng, t, ventaId:vid, direccion:''});
        }
        if (paradas.length && d >= op.dias - 3){ if (!esHoy) puntos.push({lat:B.lat, lng:B.lng, t:paradas[paradas.length - 1].t + 30 * 60e3}); db.recorridos[v.id + '_' + dk(dia)] = {vendedorId:v.id, fecha:dia, puntos, paradas}; }
      });
      // ---- ventas de local
      const nl = ent(2, 5);
      for (let i = 0; i < nl; i++){ const h = ent(8, 18); if (h > horaMax) continue; const t = tVent(h, ent(0, 59)); if (t > op.ahora) continue;
        const k = r2(1.5 + rnd() * 6), pk = r2(10.2 + rnd() * 0.8), tot = r2(k * pk), pago = uno(['efectivo','efectivo','yape','plin']);
        db.ventas[id('v')] = {fecha:t, vendedorId:'u_carmen', vendedorNombre:'Carmen', ruta:'Local', clienteId:'', clienteNombre:'Cliente varios', items:[{producto:'pollo', kg:k, jabas:0, precioKg:pk, subtotal:tot}], total:tot, pago, pagado:tot, saldo:0, anulada:false, creadoPor:'u_carmen', creadoEn:t};
        kgDia += k; }
      if (d === op.dias - 6 && ventasDia[2]){ const v = db.ventas[ventasDia[2]]; v.anulada = true; v.motivoAnulacion = 'Se registró dos veces'; v.anuladaPorNombre = 'Carmen'; v.anuladaEn = v.fecha + 3600e3; }
      // ---- compra de pollo de la madrugada
      const jabas = Math.max(6, Math.round(kgDia / 0.95 / 20)); const netoJ = 19 + rnd() * 3; const bruto = r2(jabas * (netoJ + 2.2)); const neto = r2(bruto - jabas * 2.2); const pc = r2(7.1 + rnd() * 0.8);
      const tc = tVent(4, ent(20, 50));
      if (tc <= op.ahora) db.compras[id('p')] = {fecha:tc, proveedor:uno(['Avícola San Fernando','Granja Los Pinos','Avícola Redondos']), producto:'pollo', kgBruto:bruto, tara:2.2, jabas, kgNeto:neto, precioKg:pc, total:r2(neto * pc), pago:uno(['banco','efectivo','banco']), comprobante:{tipo:'factura', serie:'F00' + ent(1, 3), numero:String(ent(1000, 9999))}, foto:null, creadoPor:'u_rosa', creadoEn:tc};
      if (d % 3 === 0 && tc <= op.ahora) { const k = r2(20 + rnd() * 15); db.compras[id('p')] = {fecha:tc + 600e3, proveedor:'Distribuidora La Chacra', producto:'menudencia', kgBruto:k, tara:0, jabas:0, kgNeto:k, precioKg:4.3, total:r2(k * 4.3), pago:'efectivo', comprobante:{tipo:'boleta', serie:'B001', numero:String(ent(100, 999))}, foto:null, creadoPor:'u_carmen', creadoEn:tc}; }
      // ---- mermas
      if (rnd() < 0.55 && tVent(9, 0) <= op.ahora){ const og = uno(['proveedor','almacen','almacen','ruta']); const mot = {proveedor:['Llegó malogrado','Faltó peso'], almacen:['Deshidratación','Vencido','Descompuesto','Malogrado en cámara'], ruta:['Malogrado en ruta','Devolución de cliente']}[og];
        const k = r2(1.5 + rnd() * (d === op.dias - 4 ? 22 : 7)); db.mermas[id('m')] = {fecha:tVent(9, ent(0, 59)), producto:'pollo', kg:k, motivo:uno(mot), origen:og, costoEstimado:r2(k * 7.45), nota:'', foto:null, creadoPor:'u_carmen', creadoEn:tVent(9, 0)}; }
      // ---- gastos
      const gasto = (h, cat, desc, monto, o = {}) => { const t = tVent(h, ent(0, 59)); if (t > op.ahora) return; db.gastos[id('g')] = Object.assign({fecha:t, categoria:cat, descripcion:desc, monto:r2(monto), pago:'efectivo', proveedor:'', comprobante:{tipo:'', serie:'', numero:'', ruc:''}, foto:null, leidoPorOCR:false, vendedorId:null, creadoPor:'u_carmen', creadoEn:t}, o); };
      if (!domingo){ gasto(7, 'combustible', 'Petróleo para el camión', 70 + rnd() * 50, {proveedor:'Grifo Primax Av. Universitaria', comprobante:{tipo:'ticket', serie:'T001', numero:String(ent(10000, 99999)), ruc:'20331061655'}, vendedorId:'u_juan', leidoPorOCR:rnd() < 0.5});
        if (rnd() < 0.5) gasto(10, 'combustible', 'Peaje', 6.2, {vendedorId:'u_maria'});
        gasto(8, 'insumos', 'Bolsas y hielo', 18 + rnd() * 20, rnd() < 0.6 ? {} : {comprobante:{tipo:'boleta', serie:'B002', numero:String(ent(100, 999)), ruc:''}}); }
      if (p.dow === 6) gasto(16, 'sueldos', 'Jornal de ayudante', 350, {pago:'yape'});
      if (p.dow === 3) gasto(15, 'mantenimiento', 'Cambio de aceite y filtro', 180 + rnd() * 60, {proveedor:'Taller Mecánico Hnos. Quispe', comprobante:{tipo:'boleta', serie:'B001', numero:String(ent(1000, 4000)), ruc:''}});
      if (p.d === 5) gasto(11, 'local', 'Alquiler del local', 1800, {pago:'banco', comprobante:{tipo:'recibo', serie:'', numero:'', ruc:''}});
      if (p.d === 10) gasto(11, 'honorarios', 'Honorarios del contador', 400, {pago:'yape', comprobante:{tipo:'honorarios', serie:'E001', numero:String(ent(100, 200)), ruc:'10456789012'}});
      if (p.d === 15) gasto(11, 'servicios', 'Recibo de luz', 260 + rnd() * 40, {pago:'banco', proveedor:'Luz del Sur'});
      // ---- rendiciones de días pasados
      if (!esHoy) vend.forEach(v => {
        const vs = Object.values(db.ventas).filter(x => x.vendedorId === v.id && x.fecha >= dia && x.fecha < dia + DIA && !x.anulada);
        if (!vs.length) return;
        const ef = Math.round(vs.filter(x => x.pago === 'efectivo').reduce((a, x) => a + Math.round(x.pagado * 100), 0));
        const gr = Object.values(db.gastos).filter(g => g.vendedorId === v.id && g.fecha >= dia && g.fecha < dia + DIA && g.pago === 'efectivo').reduce((a, g) => a + Math.round(g.monto * 100), 0);
        const esp = ef - gr; const falla = rnd() < 0.12 ? -2000 : rnd() < 0.06 ? 1000 : 0; const cont = esp + falla;
        const dif = cont - esp; const estado = Math.abs(dif) < 50 ? 'cuadra' : dif < 0 ? 'falta' : 'sobra';
        db.rendiciones[v.id + '_' + dk(dia)] = {fecha:dia + 20 * 3600e3, vendedorId:v.id, vendedorNombre:v.nombre, esperado:{efectivo:ef / 100, yape:0, plin:0, banco:0}, gastosRuta:gr / 100, esperadoTotal:esp / 100, contado:cont / 100, denominaciones:{}, diferencia:dif / 100, estado, nota: estado === 'falta' ? 'Vuelto mal dado' : '', cerrada:true, cerradaPor:'u_carmen', cerradaPorNombre:'Carmen', cerradaEn:dia + 20.5 * 3600e3, creadoPor:'u_carmen', creadoEn:dia + 20 * 3600e3};
      });
    }
    // ---- cobros de créditos antiguos
    Object.entries(db.ventas).forEach(([vid, v]) => {
      if (v.pago !== 'credito' || v.anulada) return; const edad = (op.ahora - v.fecha) / DIA;
      if (edad > 5 && rnd() < 0.7){ const total = rnd() < 0.75; const monto = total ? v.total : r2(v.total * (0.3 + rnd() * 0.4)); const t = v.fecha + ent(2, Math.max(3, Math.floor(edad) - 1)) * DIA;
        db.cobros[id('b')] = {ventaId:vid, clienteId:v.clienteId, clienteNombre:v.clienteNombre, fecha:Math.min(t, op.ahora - 3600e3), monto, pago:uno(['efectivo','yape','plin']), nota:'', creadoPor:'u_carmen', creadoEn:t};
        v.pagado = r2(v.pagado + monto); v.saldo = r2(v.total - v.pagado); }
    });
    return db;
  }
  window.RPC_DEMO = {generar, CATEGORIAS};
})();
