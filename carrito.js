document.querySelector('.btn-add-to-cart').addEventListener('click', () => {
  alert('¡Gracias por tu compra!');
  localStorage.removeItem('carrito');
  location.reload(); // Recarga la página para mostrar "vacío"
});

// Agrega al carrito
const botones = document.querySelectorAll('.btn-add-to-cart');

botones.forEach(boton => {
  boton.addEventListener('click', () => {
    const nombre = boton.getAttribute('data-nombre');
    const precio = parseFloat(boton.getAttribute('data-precio'));

    const carrito = JSON.parse(localStorage.getItem('carrito')) || [];

    carrito.push({ nombre, precio });
    localStorage.setItem('carrito', JSON.stringify(carrito));

    alert(`${nombre} fue agregado al carrito.`);
  });
});
