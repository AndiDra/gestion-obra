/* Catálogo base de Gestión de obra.
   Se usa la primera vez (o al restaurar). Después el catálogo vive en el navegador
   y en tu archivo catalogo.json.
   Precios vacíos a propósito: se cargan desde catalogo.html.
   Consumos: los marcados "planilla propia" salen de tus Excel (Proyecto 71 / Estudio 71);
   el resto son valores de referencia a verificar. Incluyen desperdicio.
   Puntos clave: lo que tiene que estar listo antes de arrancar cada ítem (de referencia, editables). */
window.CATALOGO_BASE = {
  version: 1,
  tipo: "catalogo",
  actualizado: null,
  rubros: [
    { id: "r01", nombre: "Trabajos preliminares" },
    { id: "r02", nombre: "Movimiento de suelos" },
    { id: "r03", nombre: "Fundaciones y estructura de HºAº" },
    { id: "r04", nombre: "Mampostería" },
    { id: "r05", nombre: "Steel frame y construcción en seco" },
    { id: "r06", nombre: "Aislaciones" },
    { id: "r07", nombre: "Cubiertas" },
    { id: "r08", nombre: "Revoques" },
    { id: "r09", nombre: "Contrapisos y carpetas" },
    { id: "r10", nombre: "Cielorrasos" },
    { id: "r11", nombre: "Pisos y zócalos" },
    { id: "r12", nombre: "Revestimientos" },
    { id: "r13", nombre: "Carpinterías" },
    { id: "r14", nombre: "Instalación sanitaria" },
    { id: "r15", nombre: "Instalación eléctrica" },
    { id: "r16", nombre: "Instalación de gas" },
    { id: "r17", nombre: "Pinturas" },
    { id: "r18", nombre: "Varios y limpieza" }
  ],
  insumos: [
    // Aglomerantes y áridos
    { id: "i-cemento", cat: "Aglomerantes y áridos", nombre: "Cemento portland", unidad: "kg", pres: "Bolsa 50 kg", cont: 50, precio: null, fecha: "" },
    { id: "i-cal", cat: "Aglomerantes y áridos", nombre: "Cal hidráulica", unidad: "kg", pres: "Bolsa 30 kg", cont: 30, precio: null, fecha: "" },
    { id: "i-plasticor", cat: "Aglomerantes y áridos", nombre: "Cemento de albañilería (tipo Plasticor)", unidad: "kg", pres: "Bolsa 40 kg", cont: 40, precio: null, fecha: "" },
    { id: "i-arena", cat: "Aglomerantes y áridos", nombre: "Arena mediana", unidad: "m3", pres: "m³", cont: 1, precio: null, fecha: "" },
    { id: "i-arenafina", cat: "Aglomerantes y áridos", nombre: "Arena fina", unidad: "m3", pres: "m³", cont: 1, precio: null, fecha: "" },
    { id: "i-piedra", cat: "Aglomerantes y áridos", nombre: "Piedra partida 6-20", unidad: "m3", pres: "m³", cont: 1, precio: null, fecha: "" },
    { id: "i-cascote", cat: "Aglomerantes y áridos", nombre: "Cascote", unidad: "m3", pres: "m³", cont: 1, precio: null, fecha: "" },
    { id: "i-hidrofugo", cat: "Aglomerantes y áridos", nombre: "Hidrófugo", unidad: "kg", pres: "kg", cont: 1, precio: null, fecha: "" },
    { id: "i-fino", cat: "Aglomerantes y áridos", nombre: "Revoque fino premezcla", unidad: "kg", pres: "Bolsa 25 kg", cont: 25, precio: null, fecha: "" },
    { id: "i-hormigon", cat: "Aglomerantes y áridos", nombre: "Hormigón elaborado H21", unidad: "m3", pres: "m³", cont: 1, precio: null, fecha: "" },

    // Hierros y losas
    { id: "i-acero", cat: "Hierros y losas", nombre: "Acero ADN 420 (promedio de diámetros)", unidad: "kg", pres: "kg", cont: 1, precio: null, fecha: "" },
    { id: "i-h6", cat: "Hierros y losas", nombre: "Hierro ADN 420 Ø6", unidad: "ml", pres: "Barra 12 m", cont: 12, precio: null, fecha: "" },
    { id: "i-h8", cat: "Hierros y losas", nombre: "Hierro ADN 420 Ø8", unidad: "ml", pres: "Barra 12 m", cont: 12, precio: null, fecha: "" },
    { id: "i-h10", cat: "Hierros y losas", nombre: "Hierro ADN 420 Ø10", unidad: "ml", pres: "Barra 12 m", cont: 12, precio: null, fecha: "" },
    { id: "i-h12", cat: "Hierros y losas", nombre: "Hierro ADN 420 Ø12", unidad: "ml", pres: "Barra 12 m", cont: 12, precio: null, fecha: "" },
    { id: "i-alambre", cat: "Hierros y losas", nombre: "Alambre de atar Nº16", unidad: "kg", pres: "Rollo 5 kg", cont: 5, precio: null, fecha: "" },
    { id: "i-clavos", cat: "Hierros y losas", nombre: "Clavos punta parís", unidad: "kg", pres: "Paquete 5 kg", cont: 5, precio: null, fecha: "" },
    { id: "i-malla", cat: "Hierros y losas", nombre: "Malla sima 15x15 Ø6", unidad: "m2", pres: "Panel 6,00 x 2,40 m", cont: 14.4, precio: null, fecha: "" },
    { id: "i-vigueta", cat: "Hierros y losas", nombre: "Vigueta pretensada", unidad: "ml", pres: "ml", cont: 1, precio: null, fecha: "" },
    { id: "i-bovedilla", cat: "Hierros y losas", nombre: "Bovedilla de telgopor para losa", unidad: "un", pres: "Unidad", cont: 1, precio: null, fecha: "" },

    // Mampuestos
    { id: "i-lh8", cat: "Mampuestos", nombre: "Ladrillo hueco 8x18x33", unidad: "un", pres: "Unidad", cont: 1, precio: null, fecha: "" },
    { id: "i-lh12", cat: "Mampuestos", nombre: "Ladrillo hueco 12x18x33", unidad: "un", pres: "Pallet 144 u", cont: 144, precio: null, fecha: "" },
    { id: "i-lh18", cat: "Mampuestos", nombre: "Ladrillo hueco 18x18x33", unidad: "un", pres: "Unidad", cont: 1, precio: null, fecha: "" },
    { id: "i-lcomun", cat: "Mampuestos", nombre: "Ladrillo común", unidad: "un", pres: "Millar", cont: 1000, precio: null, fecha: "" },

    // Steel frame y seco
    { id: "i-pgc100", cat: "Steel frame y seco", nombre: "Perfil PGC 100", unidad: "ml", pres: "Perfil 6 m", cont: 6, precio: null, fecha: "" },
    { id: "i-pgu100", cat: "Steel frame y seco", nombre: "Perfil PGU 100", unidad: "ml", pres: "Perfil 6 m", cont: 6, precio: null, fecha: "" },
    { id: "i-montante", cat: "Steel frame y seco", nombre: "Montante 69 mm", unidad: "ml", pres: "Perfil 2,60 m", cont: 2.6, precio: null, fecha: "" },
    { id: "i-solera", cat: "Steel frame y seco", nombre: "Solera 70 mm", unidad: "ml", pres: "Perfil 2,60 m", cont: 2.6, precio: null, fecha: "" },
    { id: "i-placa", cat: "Steel frame y seco", nombre: "Placa de yeso 12,5 mm estándar", unidad: "m2", pres: "Placa 1,20 x 2,40 m", cont: 2.88, precio: null, fecha: "" },
    { id: "i-placa-rh", cat: "Steel frame y seco", nombre: "Placa de yeso 12,5 mm RH (verde)", unidad: "m2", pres: "Placa 1,20 x 2,40 m", cont: 2.88, precio: null, fecha: "" },
    { id: "i-osb", cat: "Steel frame y seco", nombre: "Placa OSB 11,1 mm", unidad: "m2", pres: "Placa 1,22 x 2,44 m", cont: 2.977, precio: null, fecha: "" },
    { id: "i-osb18", cat: "Steel frame y seco", nombre: "Placa OSB 18 mm", unidad: "m2", pres: "Placa 1,22 x 2,44 m", cont: 2.977, precio: null, fecha: "" },
    { id: "i-cementicia", cat: "Steel frame y seco", nombre: "Placa cementicia 8 mm", unidad: "m2", pres: "Placa 1,20 x 2,40 m", cont: 2.88, precio: null, fecha: "" },
    { id: "i-t1", cat: "Steel frame y seco", nombre: "Tornillo T1 (perfil-perfil)", unidad: "un", pres: "Caja 100 u", cont: 100, precio: null, fecha: "" },
    { id: "i-t2", cat: "Steel frame y seco", nombre: "Tornillo T2 (placa-perfil)", unidad: "un", pres: "Caja 100 u", cont: 100, precio: null, fecha: "" },
    { id: "i-hex", cat: "Steel frame y seco", nombre: "Tornillo hexagonal punta mecha", unidad: "un", pres: "Caja 100 u", cont: 100, precio: null, fecha: "" },
    { id: "i-masilla", cat: "Steel frame y seco", nombre: "Masilla para juntas", unidad: "kg", pres: "Balde 18 kg", cont: 18, precio: null, fecha: "" },
    { id: "i-cinta", cat: "Steel frame y seco", nombre: "Cinta para juntas", unidad: "ml", pres: "Rollo 150 m", cont: 150, precio: null, fecha: "" },
    { id: "i-lana", cat: "Steel frame y seco", nombre: "Lana de vidrio 50 mm", unidad: "m2", pres: "Rollo 18 m²", cont: 18, precio: null, fecha: "" },
    { id: "i-barrera", cat: "Steel frame y seco", nombre: "Barrera de agua y viento", unidad: "m2", pres: "Rollo 50 m² (verificar)", cont: 50, precio: null, fecha: "" },
    { id: "i-eps", cat: "Steel frame y seco", nombre: "Placa EPS 30 mm", unidad: "m2", pres: "Placa 1,00 x 1,00 m", cont: 1, precio: null, fecha: "" },
    { id: "i-basecoat", cat: "Steel frame y seco", nombre: "Base coat (EIFS)", unidad: "kg", pres: "Bolsa 25 kg", cont: 25, precio: null, fecha: "" },
    { id: "i-mallafv", cat: "Steel frame y seco", nombre: "Malla de fibra de vidrio", unidad: "m2", pres: "Rollo 50 m²", cont: 50, precio: null, fecha: "" },
    { id: "i-finish", cat: "Steel frame y seco", nombre: "Revestimiento acrílico texturado (finish)", unidad: "kg", pres: "Balde 30 kg", cont: 30, precio: null, fecha: "" },

    // Aislaciones y cubiertas
    { id: "i-membrana", cat: "Aislaciones y cubiertas", nombre: "Membrana asfáltica 4 mm con aluminio", unidad: "m2", pres: "Rollo 10 m²", cont: 10, precio: null, fecha: "" },
    { id: "i-imprimacion", cat: "Aislaciones y cubiertas", nombre: "Imprimación asfáltica", unidad: "l", pres: "Lata 18 l", cont: 18, precio: null, fecha: "" },
    { id: "i-pintasf", cat: "Aislaciones y cubiertas", nombre: "Pintura asfáltica", unidad: "l", pres: "Lata 18 l", cont: 18, precio: null, fecha: "" },
    { id: "i-chapa", cat: "Aislaciones y cubiertas", nombre: "Chapa acanalada C25 cincalum", unidad: "m2", pres: "m²", cont: 1, precio: null, fecha: "" },
    { id: "i-correa", cat: "Aislaciones y cubiertas", nombre: "Perfil C 120 (correas)", unidad: "ml", pres: "Barra 12 m", cont: 12, precio: null, fecha: "" },
    { id: "i-cumbrera", cat: "Aislaciones y cubiertas", nombre: "Cumbrera de chapa", unidad: "ml", pres: "ml", cont: 1, precio: null, fecha: "" },
    { id: "i-canaleta", cat: "Aislaciones y cubiertas", nombre: "Canaleta de chapa galvanizada", unidad: "ml", pres: "ml", cont: 1, precio: null, fecha: "" },
    { id: "i-tornillo-techo", cat: "Aislaciones y cubiertas", nombre: "Tornillo autoperforante con arandela (techo)", unidad: "un", pres: "Caja 100 u", cont: 100, precio: null, fecha: "" },
    { id: "i-aislante-techo", cat: "Aislaciones y cubiertas", nombre: "Aislante espuma aluminizada 10 mm", unidad: "m2", pres: "Rollo 20 m²", cont: 20, precio: null, fecha: "" },
    { id: "i-malla-sosten", cat: "Aislaciones y cubiertas", nombre: "Malla de sostén para aislación", unidad: "m2", pres: "m²", cont: 1, precio: null, fecha: "" },
    { id: "i-convertidor", cat: "Aislaciones y cubiertas", nombre: "Convertidor de óxido", unidad: "l", pres: "Lata 4 l", cont: 4, precio: null, fecha: "" },

    // Pisos y revestimientos
    { id: "i-piso", cat: "Pisos y revestimientos", nombre: "Cerámico / porcelanato de piso", unidad: "m2", pres: "m²", cont: 1, precio: null, fecha: "" },
    { id: "i-revest", cat: "Pisos y revestimientos", nombre: "Revestimiento cerámico de pared", unidad: "m2", pres: "m²", cont: 1, precio: null, fecha: "" },
    { id: "i-pegamento", cat: "Pisos y revestimientos", nombre: "Pegamento para cerámicos", unidad: "kg", pres: "Bolsa 30 kg", cont: 30, precio: null, fecha: "" },
    { id: "i-pastina", cat: "Pisos y revestimientos", nombre: "Pastina", unidad: "kg", pres: "kg", cont: 1, precio: null, fecha: "" },
    { id: "i-zocalo", cat: "Pisos y revestimientos", nombre: "Zócalo", unidad: "ml", pres: "ml", cont: 1, precio: null, fecha: "" },

    // Pinturas
    { id: "i-latex-int", cat: "Pinturas", nombre: "Látex interior", unidad: "l", pres: "Balde 20 l", cont: 20, precio: null, fecha: "" },
    { id: "i-latex-ext", cat: "Pinturas", nombre: "Látex exterior", unidad: "l", pres: "Balde 20 l", cont: 20, precio: null, fecha: "" },
    { id: "i-latex-cielo", cat: "Pinturas", nombre: "Látex para cielorrasos", unidad: "l", pres: "Balde 20 l", cont: 20, precio: null, fecha: "" },
    { id: "i-fijador", cat: "Pinturas", nombre: "Fijador sellador", unidad: "l", pres: "Bidón 4 l", cont: 4, precio: null, fecha: "" },

    // Instalaciones
    { id: "i-corrugado", cat: "Instalaciones", nombre: "Caño corrugado 3/4\"", unidad: "ml", pres: "Rollo 25 m", cont: 25, precio: null, fecha: "" },
    { id: "i-cable25", cat: "Instalaciones", nombre: "Cable unipolar 2,5 mm²", unidad: "ml", pres: "Rollo 100 m", cont: 100, precio: null, fecha: "" },
    { id: "i-caja-luz", cat: "Instalaciones", nombre: "Caja de luz", unidad: "un", pres: "Unidad", cont: 1, precio: null, fecha: "" },
    { id: "i-modulo", cat: "Instalaciones", nombre: "Módulo llave o toma con bastidor y tapa", unidad: "un", pres: "Unidad", cont: 1, precio: null, fecha: "" },
    { id: "i-pp20", cat: "Instalaciones", nombre: "Caño termofusión 20 mm", unidad: "ml", pres: "Barra 4 m", cont: 4, precio: null, fecha: "" },
    { id: "i-pvc110", cat: "Instalaciones", nombre: "Caño PVC 110 mm", unidad: "ml", pres: "Barra 4 m", cont: 4, precio: null, fecha: "" },
    { id: "i-pvc40", cat: "Instalaciones", nombre: "Caño PVC 40 mm", unidad: "ml", pres: "Barra 4 m", cont: 4, precio: null, fecha: "" }
  ],
  recetas: [
    // r01 Trabajos preliminares
    { id: "rc-limpieza", rubro: "r01", nombre: "Limpieza y nivelación de terreno", unidad: "m2", mo: null, notas: "Solo mano de obra.", comp: [] },
    { id: "rc-obrador", rubro: "r01", nombre: "Obrador, cerco y cartel de obra", unidad: "gl", mo: null, notas: "Solo mano de obra. Materiales como adicionales.", comp: [] },

    // r02 Movimiento de suelos
    { id: "rc-excavacion", rubro: "r02", nombre: "Excavación para bases y zanjas", unidad: "m3", mo: null, notas: "Solo mano de obra.", comp: [] },
    { id: "rc-relleno", rubro: "r02", nombre: "Relleno y compactación", unidad: "m3", mo: null, notas: "Solo mano de obra.", comp: [] },

    // r03 Estructura (dosificación de planilla propia HºAº: 7 bolsas, 0,7 m³ arena, 0,7 m³ piedra por m³)
    { id: "rc-ha-bases", rubro: "r03", nombre: "Hormigón armado en bases", unidad: "m3", mo: null, notas: "Dosificación de planilla propia. Acero 40 kg/m³ de referencia: ajustar con el predimensionado.", puntos: ["Excavación verificada en medidas y nivel de fundación", "Armadura revisada: diámetros, separación y recubrimiento", "Pases de cloacas y cañerías previstos"], comp: [
      { ins: "i-cemento", cons: 350 }, { ins: "i-arena", cons: 0.7 }, { ins: "i-piedra", cons: 0.7 }, { ins: "i-acero", cons: 40 }, { ins: "i-alambre", cons: 0.6 } ] },
    { id: "rc-ha-columnas", rubro: "r03", nombre: "Hormigón armado en columnas", unidad: "m3", mo: null, notas: "Acero 120 kg/m³ de referencia.", puntos: ["Encofrado aplomado y apuntalado", "Armadura y estribos revisados", "Pases de instalaciones dejados"], comp: [
      { ins: "i-cemento", cons: 350 }, { ins: "i-arena", cons: 0.7 }, { ins: "i-piedra", cons: 0.7 }, { ins: "i-acero", cons: 120 }, { ins: "i-alambre", cons: 1.8 } ] },
    { id: "rc-ha-vigas", rubro: "r03", nombre: "Hormigón armado en vigas y encadenados", unidad: "m3", mo: null, notas: "Acero 110 kg/m³ de referencia.", puntos: ["Encofrado nivelado y apuntalado", "Armadura y estribos revisados", "Pases de instalaciones dejados"], comp: [
      { ins: "i-cemento", cons: 350 }, { ins: "i-arena", cons: 0.7 }, { ins: "i-piedra", cons: 0.7 }, { ins: "i-acero", cons: 110 }, { ins: "i-alambre", cons: 1.65 } ] },
    { id: "rc-ha-losa", rubro: "r03", nombre: "Losa maciza de hormigón armado", unidad: "m3", mo: null, notas: "Acero 80 kg/m³ de referencia.", puntos: ["Apuntalamiento verificado", "Cañerías eléctricas y pases colocados antes de llenar", "Armadura con separadores", "Pedido de hormigón confirmado"], comp: [
      { ins: "i-cemento", cons: 350 }, { ins: "i-arena", cons: 0.7 }, { ins: "i-piedra", cons: 0.7 }, { ins: "i-acero", cons: 80 }, { ins: "i-alambre", cons: 1.2 } ] },
    { id: "rc-ha-platea", rubro: "r03", nombre: "Platea de hormigón armado", unidad: "m3", mo: null, notas: "Acero 70 kg/m³ de referencia.", puntos: ["Cañerías bajo platea colocadas y probadas", "Film de polietileno colocado", "Armadura con separadores", "Pedido de hormigón confirmado"], comp: [
      { ins: "i-cemento", cons: 350 }, { ins: "i-arena", cons: 0.7 }, { ins: "i-piedra", cons: 0.7 }, { ins: "i-acero", cons: 70 }, { ins: "i-alambre", cons: 1.05 } ] },
    { id: "rc-losa-viguetas", rubro: "r03", nombre: "Losa de viguetas y bovedillas de telgopor (capa 5 cm)", unidad: "m2", mo: null, notas: "Viguetas cada 50 cm. Capa de compresión con malla sima.", puntos: ["Apuntalamiento verificado", "Cañerías eléctricas y pases colocados antes de llenar", "Malla con separadores", "Pedido de hormigón confirmado"], comp: [
      { ins: "i-vigueta", cons: 2 }, { ins: "i-bovedilla", cons: 2 }, { ins: "i-malla", cons: 1.1 }, { ins: "i-cemento", cons: 21 }, { ins: "i-arena", cons: 0.042 }, { ins: "i-piedra", cons: 0.042 }, { ins: "i-alambre", cons: 0.1 } ] },
    { id: "rc-hormigon-elab", rubro: "r03", nombre: "Hormigón elaborado H21 colocado", unidad: "m3", mo: null, notas: "3% de desperdicio.", puntos: ["Pedido confirmado con día, hora y acceso del camión"], comp: [
      { ins: "i-hormigon", cons: 1.03 } ] },

    // r04 Mampostería (mortero de planilla propia: 81 kg cemento, 122 kg cal, 0,93 m³ arena por m³)
    { id: "rc-lh8", rubro: "r04", nombre: "Tabique de ladrillo hueco 8x18x33", unidad: "m2", mo: null, notas: "Mortero proporcional al de LH12 (planilla propia).", puntos: ["Capa aisladora ejecutada", "Replanteo de muros y vanos verificado"], comp: [
      { ins: "i-lh8", cons: 15.54 }, { ins: "i-cemento", cons: 0.49 }, { ins: "i-cal", cons: 0.73 }, { ins: "i-arena", cons: 0.0056 } ] },
    { id: "rc-lh12", rubro: "r04", nombre: "Muro de ladrillo hueco 12x18x33", unidad: "m2", mo: null, notas: "Planilla propia (Baños Proyecto 71).", puntos: ["Capa aisladora ejecutada", "Replanteo de muros y vanos verificado", "Dinteles y encadenados previstos"], comp: [
      { ins: "i-lh12", cons: 15.54 }, { ins: "i-cemento", cons: 0.75 }, { ins: "i-cal", cons: 1.13 }, { ins: "i-arena", cons: 0.0086 } ] },
    { id: "rc-lh18", rubro: "r04", nombre: "Muro de ladrillo hueco 18x18x33", unidad: "m2", mo: null, notas: "Mortero proporcional al de LH12.", puntos: ["Capa aisladora ejecutada", "Replanteo de muros y vanos verificado", "Dinteles y encadenados previstos"], comp: [
      { ins: "i-lh18", cons: 15.54 }, { ins: "i-cemento", cons: 1.12 }, { ins: "i-cal", cons: 1.69 }, { ins: "i-arena", cons: 0.0129 } ] },
    { id: "rc-lc15", rubro: "r04", nombre: "Muro de ladrillo común 15 cm", unidad: "m2", mo: null, notas: "Referencia: 60 ladrillos y 0,04 m³ de mortero por m².", puntos: ["Capa aisladora ejecutada", "Replanteo de muros y vanos verificado"], comp: [
      { ins: "i-lcomun", cons: 60 }, { ins: "i-cemento", cons: 3.24 }, { ins: "i-cal", cons: 4.88 }, { ins: "i-arena", cons: 0.037 } ] },
    { id: "rc-lc30", rubro: "r04", nombre: "Muro de ladrillo común 30 cm", unidad: "m2", mo: null, notas: "Referencia: 120 ladrillos y 0,085 m³ de mortero por m².", puntos: ["Capa aisladora ejecutada", "Replanteo de muros y vanos verificado"], comp: [
      { ins: "i-lcomun", cons: 120 }, { ins: "i-cemento", cons: 6.9 }, { ins: "i-cal", cons: 10.4 }, { ins: "i-arena", cons: 0.079 } ] },

    // r05 Steel frame y seco
    { id: "rc-sf-muro", rubro: "r05", nombre: "Muro exterior steel frame (PGC 100 c/40, OSB, barrera, lana, placa interior)", unidad: "m2", mo: null, notas: "Referencia a verificar. Sin terminación exterior: sumar EIFS o placa cementicia.", puntos: ["Platea o solera nivelada y anclajes previstos", "Vanos replanteados según planilla de carpinterías", "Instalaciones definidas antes de cerrar el interior"], comp: [
      { ins: "i-pgc100", cons: 3 }, { ins: "i-pgu100", cons: 0.8 }, { ins: "i-osb", cons: 1.05 }, { ins: "i-barrera", cons: 1.1 }, { ins: "i-lana", cons: 1.05 }, { ins: "i-placa", cons: 1.05 },
      { ins: "i-hex", cons: 30 }, { ins: "i-t2", cons: 15 }, { ins: "i-masilla", cons: 0.45 }, { ins: "i-cinta", cons: 1.5 } ] },
    { id: "rc-sf-eifs", rubro: "r05", nombre: "Terminación exterior EIFS (EPS 30 mm, base coat, malla y finish)", unidad: "m2", mo: null, notas: "Referencia a verificar.", puntos: ["Barrera y placas de soporte terminadas", "Carpinterías colocadas y selladas"], comp: [
      { ins: "i-eps", cons: 1.05 }, { ins: "i-basecoat", cons: 5 }, { ins: "i-mallafv", cons: 1.1 }, { ins: "i-finish", cons: 2.5 } ] },
    { id: "rc-sf-cementicia", rubro: "r05", nombre: "Terminación exterior con placa cementicia 8 mm", unidad: "m2", mo: null, notas: "Referencia a verificar.", puntos: ["Barrera de agua y viento colocada", "Carpinterías colocadas"], comp: [
      { ins: "i-cementicia", cons: 1.05 }, { ins: "i-hex", cons: 12 } ] },
    { id: "rc-dw-tabique", rubro: "r05", nombre: "Tabique de placa de yeso 12,5 mm, dos caras (montante 70 c/40)", unidad: "m2", mo: null, notas: "Sin lana de vidrio: agregarla si lleva.", puntos: ["Instalaciones colocadas y probadas antes de cerrar la segunda cara", "Refuerzos para muebles colgados, mesadas y artefactos", "Aislación colocada si corresponde"], comp: [
      { ins: "i-placa", cons: 2.1 }, { ins: "i-montante", cons: 2.4 }, { ins: "i-solera", cons: 0.8 }, { ins: "i-t1", cons: 4 }, { ins: "i-t2", cons: 30 }, { ins: "i-masilla", cons: 0.9 }, { ins: "i-cinta", cons: 3 } ] },

    // r06 Aislaciones
    { id: "rc-capa-aisladora", rubro: "r06", nombre: "Capa aisladora horizontal (cajón hidrófugo)", unidad: "m2", mo: null, notas: "Referencia a verificar.", puntos: ["Nivel de piso terminado definido"], comp: [
      { ins: "i-cemento", cons: 9 }, { ins: "i-arena", cons: 0.022 }, { ins: "i-hidrofugo", cons: 0.45 }, { ins: "i-pintasf", cons: 0.5 } ] },
    { id: "rc-membrana", rubro: "r06", nombre: "Membrana asfáltica 4 mm sobre losa", unidad: "m2", mo: null, notas: "Incluye solapes.", puntos: ["Superficie limpia, seca y con pendientes", "Embudos y babetas resueltos"], comp: [
      { ins: "i-membrana", cons: 1.15 }, { ins: "i-imprimacion", cons: 0.3 } ] },

    // r07 Cubiertas
    { id: "rc-chapa", rubro: "r07", nombre: "Cubierta de chapa acanalada sobre perfiles C", unidad: "m2", mo: null, notas: "Planilla propia (Análisis de costos Proyecto 71), sin viga cajón.", puntos: ["Estructura y correas aplomadas", "Aislación lista para colocar", "Canaletas y bajadas definidas"], comp: [
      { ins: "i-chapa", cons: 1.2 }, { ins: "i-correa", cons: 1.7 }, { ins: "i-canaleta", cons: 0.25 }, { ins: "i-tornillo-techo", cons: 16 }, { ins: "i-cumbrera", cons: 0.15 },
      { ins: "i-aislante-techo", cons: 1.2 }, { ins: "i-malla-sosten", cons: 1.15 }, { ins: "i-convertidor", cons: 0.04 } ] },

    // r08 Revoques
    { id: "rc-rev-ext", rubro: "r08", nombre: "Revoque exterior: azotado hidrófugo y grueso", unidad: "m2", mo: null, notas: "Planilla propia (Baños Proyecto 71).", puntos: ["Marcos de carpinterías amurados", "Instalaciones embutidas y probadas"], comp: [
      { ins: "i-cemento", cons: 7.78 }, { ins: "i-cal", cons: 4.56 }, { ins: "i-arena", cons: 0.03 }, { ins: "i-hidrofugo", cons: 0.19 } ] },
    { id: "rc-rev-int", rubro: "r08", nombre: "Revoque grueso interior a la cal", unidad: "m2", mo: null, notas: "Planilla propia (Baños Proyecto 71).", puntos: ["Cañerías embutidas y cajas colocadas a plomo", "Marcos de carpinterías amurados", "Instalaciones probadas antes de revocar"], comp: [
      { ins: "i-cemento", cons: 2.99 }, { ins: "i-cal", cons: 5.55 }, { ins: "i-arena", cons: 0.02 } ] },
    { id: "rc-rev-fino", rubro: "r08", nombre: "Revoque fino interior con premezcla", unidad: "m2", mo: null, notas: "Rinde 6 a 7 m² por bolsa de 25 kg (planilla propia).", puntos: ["Revoque grueso curado y seco"], comp: [
      { ins: "i-fino", cons: 3.85 } ] },

    // r09 Contrapisos y carpetas
    { id: "rc-contrapiso", rubro: "r09", nombre: "Contrapiso de hormigón pobre 10 cm", unidad: "m2", mo: null, notas: "Referencia: 200 kg cemento, 0,5 m³ arena, 0,8 m³ piedra por m³. Verificar.", puntos: ["Cañerías bajo piso colocadas y probadas", "Niveles y pendientes definidos"], comp: [
      { ins: "i-cemento", cons: 20 }, { ins: "i-arena", cons: 0.05 }, { ins: "i-piedra", cons: 0.08 } ] },
    { id: "rc-carpeta", rubro: "r09", nombre: "Carpeta cementicia 3 cm (1:3)", unidad: "m2", mo: null, notas: "Referencia a verificar.", puntos: ["Contrapiso seco y limpio", "Niveles definitivos marcados"], comp: [
      { ins: "i-cemento", cons: 13.5 }, { ins: "i-arena", cons: 0.033 } ] },

    // r10 Cielorrasos
    { id: "rc-dw-cielo", rubro: "r10", nombre: "Cielorraso suspendido de placa de yeso 12,5 mm", unidad: "m2", mo: null, notas: "Referencia a verificar.", puntos: ["Bocas de luz y cañerías pasadas y probadas", "Instalaciones de planta alta probadas", "Refuerzos para artefactos colgantes", "Aislación colocada"], comp: [
      { ins: "i-placa", cons: 1.05 }, { ins: "i-montante", cons: 2.5 }, { ins: "i-solera", cons: 0.4 }, { ins: "i-t1", cons: 4 }, { ins: "i-t2", cons: 15 }, { ins: "i-masilla", cons: 0.45 }, { ins: "i-cinta", cons: 1.5 } ] },

    // r11 Pisos y zócalos
    { id: "rc-piso", rubro: "r11", nombre: "Piso cerámico o porcelanato con pegamento", unidad: "m2", mo: null, notas: "8% de desperdicio.", puntos: ["Carpeta seca y nivelada", "Pendientes hacia rejillas verificadas", "Material completo y del mismo lote"], comp: [
      { ins: "i-piso", cons: 1.08 }, { ins: "i-pegamento", cons: 5 }, { ins: "i-pastina", cons: 0.3 } ] },
    { id: "rc-zocalo", rubro: "r11", nombre: "Zócalo cerámico", unidad: "ml", mo: null, notas: "", puntos: ["Piso terminado y pastinado"], comp: [
      { ins: "i-zocalo", cons: 1.05 }, { ins: "i-pegamento", cons: 0.5 }, { ins: "i-pastina", cons: 0.05 } ] },

    // r12 Revestimientos
    { id: "rc-revest", rubro: "r12", nombre: "Revestimiento cerámico en paredes", unidad: "m2", mo: null, notas: "8% de desperdicio.", puntos: ["Instalaciones probadas", "Altura de llaves y canillas definida", "Ubicación de accesorios y mampara definida"], comp: [
      { ins: "i-revest", cons: 1.08 }, { ins: "i-pegamento", cons: 5 }, { ins: "i-pastina", cons: 0.25 } ] },

    // r13 Carpinterías
    { id: "rc-carpinteria", rubro: "r13", nombre: "Colocación de carpintería", unidad: "un", mo: null, notas: "Solo mano de obra. Aberturas como materiales adicionales.", puntos: ["Vanos verificados contra la planilla de carpinterías"], comp: [] },

    // r14 Sanitaria
    { id: "rc-boca-agua", rubro: "r14", nombre: "Boca de agua fría o caliente (termofusión)", unidad: "un", mo: null, notas: "Referencia: 4 ml de caño por boca. Accesorios aparte.", puntos: ["Prueba de presión hecha antes de tapar"], comp: [
      { ins: "i-pp20", cons: 4 } ] },
    { id: "rc-cloaca110", rubro: "r14", nombre: "Desagüe cloacal PVC 110 mm", unidad: "ml", mo: null, notas: "Accesorios aparte.", puntos: ["Pendientes verificadas", "Prueba hidráulica antes de tapar"], comp: [
      { ins: "i-pvc110", cons: 1.05 } ] },
    { id: "rc-desague40", rubro: "r14", nombre: "Desagüe secundario PVC 40 mm", unidad: "ml", mo: null, notas: "Accesorios aparte.", puntos: ["Pendientes verificadas", "Prueba hidráulica antes de tapar"], comp: [
      { ins: "i-pvc40", cons: 1.05 } ] },
    { id: "rc-artefacto", rubro: "r14", nombre: "Colocación de artefacto sanitario", unidad: "un", mo: null, notas: "Solo mano de obra. Artefactos como materiales adicionales.", puntos: ["Bocas a la altura del artefacto elegido", "Artefacto en obra y revisado"], comp: [] },

    // r15 Eléctrica
    { id: "rc-boca-elec", rubro: "r15", nombre: "Boca eléctrica (centro o toma)", unidad: "un", mo: null, notas: "Referencia a verificar.", puntos: ["Ubicación de bocas marcada y aprobada por el cliente"], comp: [
      { ins: "i-corrugado", cons: 8 }, { ins: "i-cable25", cons: 24 }, { ins: "i-caja-luz", cons: 1 }, { ins: "i-modulo", cons: 1 } ] },

    // r16 Gas
    { id: "rc-gas", rubro: "r16", nombre: "Instalación de gas por artefacto", unidad: "un", mo: null, notas: "Solo mano de obra.", puntos: ["Prueba de hermeticidad"], comp: [] },

    // r17 Pinturas
    { id: "rc-latex-int", rubro: "r17", nombre: "Látex interior, fijador y 2 manos", unidad: "m2", mo: null, notas: "", puntos: ["Superficies secas, enduidas y lijadas", "Pisos y carpinterías protegidos"], comp: [
      { ins: "i-fijador", cons: 0.1 }, { ins: "i-latex-int", cons: 0.25 } ] },
    { id: "rc-latex-ext", rubro: "r17", nombre: "Látex exterior, fijador y 2 manos", unidad: "m2", mo: null, notas: "", puntos: ["Superficies secas y reparadas", "Carpinterías protegidas"], comp: [
      { ins: "i-fijador", cons: 0.1 }, { ins: "i-latex-ext", cons: 0.3 } ] },
    { id: "rc-latex-cielo", rubro: "r17", nombre: "Látex para cielorrasos, 2 manos", unidad: "m2", mo: null, notas: "", puntos: ["Juntas masilladas y lijadas", "Pisos protegidos"], comp: [
      { ins: "i-fijador", cons: 0.1 }, { ins: "i-latex-cielo", cons: 0.25 } ] },

    // r18 Varios
    { id: "rc-ayuda", rubro: "r18", nombre: "Ayuda de gremios", unidad: "mes", mo: null, notas: "", comp: [] },
    { id: "rc-limpieza-final", rubro: "r18", nombre: "Limpieza final de obra", unidad: "m2", mo: null, notas: "", comp: [] }
  ]
};
