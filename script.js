document.addEventListener('DOMContentLoaded', () => {
    const agregarBtns = document.querySelectorAll('.agregar-btn');
    const cartItemsList = document.getElementById('cart-items');
    const cartTotalPrice = document.getElementById('cart-total-price');

    let carrito = [];

    function actualizarCarrito() {
        cartItemsList.innerHTML = '';
        let total = 0;

        carrito.forEach(item => {
            const li = document.createElement('li');
            li.innerHTML = `
                <span>${item.nombre} x${item.cantidad}</span>
                <span>S/${(item.precio * item.cantidad).toFixed(2)}</span>
            `;
            cartItemsList.appendChild(li);
            total += item.precio * item.cantidad;
        });

        cartTotalPrice.textContent = `S/${total.toFixed(2)}`;
        
        // Muestra una alerta con SweetAlert2
        if (carrito.length > 0) {
            Swal.fire({
                position: 'top-end',
                icon: 'success',
                title: 'Producto agregado al carrito',
                showConfirmButton: false,
                timer: 1500
            });
        }
    }

    agregarBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const card = e.target.closest('.card');
            const nombre = card.getAttribute('data-nombre');
            const precio = parseFloat(card.getAttribute('data-precio'));

            const productoExistente = carrito.find(item => item.nombre === nombre);

            if (productoExistente) {
                productoExistente.cantidad++;
            } else {
                carrito.push({ nombre, precio, cantidad: 1 });
            }

            actualizarCarrito();
        });
    });
});