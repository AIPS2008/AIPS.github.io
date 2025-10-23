// ===== 1. Catálogo de Mustangs =====
const productos = [
    {
      nombre: 'Mustang 1965',
      descripcion: 'El clásico original que marcó el nacimiento del pony car.',
      precio: 35000,
      imagen: '<img src="m1965.png" alt="Mustang clásico">'
    },
    {
      nombre: 'Mustang Mach 1 (1969)',
      descripcion: 'Versión potente con motor V8 y diseño deportivo legendario.',
      precio: 48000,
      imagen: '<img src="m1.png" alt="Mustang Mach 1">'
    },,
    {
      nombre: 'Mustang Shelby GT500 (2014)',
      descripcion: 'Potencia brutal con un V8 sobrealimentado de más de 500 HP.',
      precio: 65000,
      imagen: '<img src="gt5.png" alt="Mustang Shelby GT500">'
    },
   ,
    {
      nombre: 'Mustang Dark Horse (2024)',
      descripcion: 'La nueva era del Mustang, con rendimiento e innovación al máximo.',
      precio: 70000,
      imagen: '<img src="dh.png" alt="Mustang Dark Horse">'
    }
  ];
  
  // ===== 2. Crear tarjeta =====
  const catalogo = document.getElementById('catalogo');
  
  function crearTarjetaProducto(producto) {
    const card = document.createElement('div');
    card.className = 'producto-card';
  
    // Aquí agregamos la imagen directamente como HTML
    card.innerHTML = `
      ${producto.imagen}
      <h2>${producto.nombre}</h2>
      <p>${producto.descripcion}</p>
      <span class="precio">$${producto.precio.toFixed(2)}</span>
      <button class="btn-comprar">Comprar</button>
    `;
  
    return card;
  }
  
  // ===== 3. Mostrar las tarjetas =====
  function renderizarCatalogo() {
    productos.forEach(producto => {
      const tarjeta = crearTarjetaProducto(producto);
      catalogo.appendChild(tarjeta);
    });
  }
  
  // ===== 4. Llamar la función al cargar =====
  renderizarCatalogo();
  