/* ================================================
   FUNCIÓN AUXILIAR: mostrar resultado en pantalla
   Recibe el id del div y un array de líneas HTML
================================================ */
function mostrarResultado(id, lineas) {
  const div = document.getElementById(id);
  div.innerHTML = lineas.join('\n');  /* une líneas con salto */
  div.classList.add('visible');       /* hace visible el div */
}

/* ================================================
   FUNCIÓN AUXILIAR: mostrar error de validación
================================================ */
function mostrarError(id, mensaje) {
  const div = document.getElementById(id);
  div.innerHTML = `<span class="line-error">⚠ ${mensaje}</span>`;
  div.classList.add('visible');
}


/* ================================================
   EJERCICIO 1 — COMISIÓN POR VENTAS
   Lógica:
     ventas < 500.000              → 0 %
     500.000 ≤ ventas ≤ 1.000.000 → 5 %
     1.000.000 < ventas ≤ 1.500.000 → 10 %
     1.500.000 < ventas ≤ 2.000.000 → 15 %
     ventas > 2.000.000            → 20 %
================================================ */
function calcularComision() {

  /* Leer valores del formulario */
  const nombre = document.getElementById('vendedor').value.trim();
  const ventas  = parseFloat(document.getElementById('ventas').value);

  /* Validar que los campos no estén vacíos o sean inválidos */
  if (!nombre) {
    mostrarError('resultado1', 'Por favor ingresa el nombre del vendedor.');
    return;
  }
  if (isNaN(ventas) || ventas < 0) {
    mostrarError('resultado1', 'Por favor ingresa un valor de ventas válido.');
    return;
  }

  /* Determinar porcentaje de comisión con if-else encadenado */
  let porcentaje;

  if (ventas < 500000) {
    porcentaje = 0;
  } else if (ventas <= 1000000) {
    porcentaje = 5;
  } else if (ventas <= 1500000) {
    porcentaje = 10;
  } else if (ventas <= 2000000) {
    porcentaje = 15;
  } else {
    porcentaje = 20;
  }

  /* Calcular el valor en dinero de la comisión */
  const comision = ventas * (porcentaje / 100);

  /* Formatear números como moneda colombiana */
  const fmt = (n) => n.toLocaleString('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0
  });

  /* Imprimir en la consola del navegador (F12) */
  console.log('=== Ejercicio 1: Comisión por ventas ===');
  console.log('Vendedor    :', nombre);
  console.log('Total ventas:', fmt(ventas));
  console.log('Comisión %  :', porcentaje + '%');
  console.log('Valor comis.:', fmt(comision));

  /* Mostrar resultado en pantalla */
  mostrarResultado('resultado1', [
    `<span class="line-label">Vendedor     →</span> <span class="line-value">${nombre}</span>`,
    `<span class="line-label">Total ventas →</span> <span class="line-value">${fmt(ventas)}</span>`,
    `<span class="line-label">Comisión (%) →</span> <span class="line-warn">${porcentaje}%</span>`,
    `<span class="line-label">Valor comis. →</span> <span class="line-value">${fmt(comision)}</span>`,
  ]);
}


/* ================================================
   EJERCICIO 2 — EDAD DEL PERRO EN AÑOS HUMANOS
   Fórmula: años humanos = edad perro × 7
================================================ */
function calcularEdadPerro() {

  /* Leer edad del perro */
  const edadPerro = parseFloat(document.getElementById('edadPerro').value);

  /* Validar entrada */
  if (isNaN(edadPerro) || edadPerro < 0) {
    mostrarError('resultado2', 'Por favor ingresa una edad válida (número positivo).');
    return;
  }

  /* Conversión: multiplicar por 7 */
  const edadHumana = edadPerro * 7;

  /* Imprimir en consola del navegador */
  console.log('=== Ejercicio 2: Edad del perro ===');
  console.log('Edad del perro  :', edadPerro, 'años');
  console.log('Edad en humanos :', edadHumana, 'años');

  /* Mostrar en pantalla */
  mostrarResultado('resultado2', [
    `<span class="line-label">Edad del perro →</span> <span class="line-value">${edadPerro} año${edadPerro !== 1 ? 's' : ''}</span>`,
    `<span class="line-label">Años humanos   →</span> <span class="line-value">${edadHumana} años</span>`,
  ]);
}


/* ================================================
   EJERCICIO 3 — ÍNDICE DE MASA CORPORAL (IMC)
   Fórmula: IMC = peso / (altura²)
   Clasificaciones:
     IMC < 18.5       → Bajo peso
     18.5 ≤ IMC < 25  → Peso normal
     25   ≤ IMC < 30  → Sobrepeso
     IMC ≥ 30         → Obesidad
================================================ */
function calcularIMC() {

  /* Leer peso y altura del formulario */
  const peso   = parseFloat(document.getElementById('peso').value);
  const altura = parseFloat(document.getElementById('altura').value);

  /* Validar datos */
  if (isNaN(peso) || peso <= 0) {
    mostrarError('resultado3', 'Por favor ingresa un peso válido en kilogramos.');
    return;
  }
  if (isNaN(altura) || altura <= 0) {
    mostrarError('resultado3', 'Por favor ingresa una altura válida en metros.');
    return;
  }

  /* Cálculo del IMC: peso dividido entre la altura al cuadrado */
  const imc = peso / (altura * altura);

  /* Determinar la clasificación según los rangos establecidos */
  let clasificacion;
  let claseColor;   /* clase CSS para colorear el resultado */

  if (imc < 18.5) {
    clasificacion = 'Bajo peso';
    claseColor    = 'pill-blue';
  } else if (imc < 25) {
    clasificacion = 'Peso normal';
    claseColor    = 'pill-green';
  } else if (imc < 30) {
    clasificacion = 'Sobrepeso';
    claseColor    = 'pill-yellow';
  } else {
    clasificacion = 'Obesidad';
    claseColor    = 'pill-red';
  }

  /* Redondear IMC a 2 decimales para mostrarlo */
  const imcRedondeado = imc.toFixed(2);

  /* Imprimir en consola del navegador */
  console.log('=== Ejercicio 3: IMC ===');
  console.log('Peso         :', peso, 'kg');
  console.log('Altura       :', altura, 'm');
  console.log('IMC          :', imcRedondeado);
  console.log('Clasificación:', clasificacion);

  /* Mostrar resultado en pantalla */
  mostrarResultado('resultado3', [
    `<span class="line-label">Peso          →</span> <span class="line-value">${peso} kg</span>`,
    `<span class="line-label">Altura        →</span> <span class="line-value">${altura} m</span>`,
    `<span class="line-label">IMC           →</span> <span class="line-value">${imcRedondeado}</span>`,
    `<span class="line-label">Clasificación →</span> <span class="pill ${claseColor}">${clasificacion}</span>`,
  ]);
}