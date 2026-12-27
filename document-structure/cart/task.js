const products = document.querySelectorAll('.product');
const cartProducts = document.querySelector('.cart__products');
const cart = document.querySelector('.cart');

cart.hidden = true;

products.forEach((product) => {
    const value = product.querySelector('.product__quantity-value');
    const controls = product.querySelectorAll('.product__quantity-control');
    const addButton = product.querySelector('.product__add');

    controls.forEach((control) => {
        control.addEventListener('click', () => {
            let count = Number(value.textContent);

            if (control.classList.contains('product__quantity-control_inc')) {
                count++;
            }

            if(control.classList.contains('product__quantity-control_dec')) {
                count = Math.max(1, count - 1);
            }

            value.textContent = count;
        });
    });

    addButton.addEventListener('click', () => {
        const id = product.dataset.id;
        const image = product.querySelector('.product__image');
        const src = image.src;
        const count = Number(value.textContent);

        const existingProduct = cartProducts.querySelector(`[data-id='${id}']`);

        if (existingProduct) {
            const existingCount = existingProduct.querySelector('.cart__product-count');
            existingCount.textContent = Number(existingCount.textContent) + count;
        } else {
            const cartProduct = document.createElement('div');
            cartProduct.classList.add('cart__product');

            cartProduct.dataset.id = id;

            const cartImage = document.createElement('img');
            cartImage.classList.add('cart__product-image');
            cartImage.src = src;
            cartProduct.append(cartImage);

            const cartCount = document.createElement('div');
            cartCount.classList.add('cart__product-count');
            cartCount.textContent = count;
            cartProduct.append(cartCount);

            cartProducts.append(cartProduct);

            cartProduct.addEventListener('click', () => {
                cartProduct.remove();
            });
        }

        cart.hidden = false;
    });
});