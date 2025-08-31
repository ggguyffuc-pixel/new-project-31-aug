const cart = {};

function changeQuantity(item, price, change) {
  if (!cart[item]) {
    cart[item] = { qty: 0, price: price };
  }
  cart[item].qty += change;
  if (cart[item].qty < 0) {
    cart[item].qty = 0;
  }
  document.getElementById(item.replace(/\s/g, '') + '-qty').textContent = cart[item].qty;
  updateCart();
}

function updateCart() {
  const cartList = document.getElementById('cart-items');
  const cartTotalEl = document.getElementById('cart-total');
  cartList.innerHTML = '';
  let total = 0;
  let totalItems = 0; 

  for (let item in cart) {
    if (cart[item].qty > 0) {
      let li = document.createElement('li');

   
      li.textContent = `${item} x ${cart[item].qty} = $${(cart[item].qty * cart[item].price).toFixed(2)} `;

      let removeBtn = document.createElement('button');
      removeBtn.textContent = "❌";
      removeBtn.style.marginLeft = "10px";
      removeBtn.onclick = () => {
        delete cart[item]; 
        updateCart();      
      };

      li.appendChild(removeBtn);
      cartList.appendChild(li);

      total += cart[item].qty * cart[item].price;
      totalItems += cart[item].qty; 
    }
  }

  
  cartTotalEl.textContent = total.toFixed(2);

  
  let itemsCountEl = document.getElementById('cart-items-count');
  if (!itemsCountEl) {
    itemsCountEl = document.createElement('div');
    itemsCountEl.id = 'cart-items-count';
    itemsCountEl.style.fontSize = '0.9rem';
    itemsCountEl.style.marginTop = '5px';
    cartTotalEl.parentNode.appendChild(itemsCountEl);
  }
  itemsCountEl.textContent = `🛒 Items: ${totalItems}`;
}

function clearCart() {
  for (const k in cart) {
    if (Object.prototype.hasOwnProperty.call(cart, k)) {
      delete cart[k];
    }
  }

  
  document.querySelectorAll("[id$='-qty']").forEach(el => el.textContent = '0');

  updateCart();

  if (typeof localStorage !== 'undefined') localStorage.removeItem('cart');
}


document.addEventListener('DOMContentLoaded', () => {
  const clearBtn = document.getElementById('clear-cart');
  if (!clearBtn) {
    console.warn('زر المسح مش موجود: تأكد من وجود عنصر id="clear-cart" في الـ HTML');
    return;
  }
  clearBtn.addEventListener('click', (e) => {
    e.preventDefault();
    clearCart();
    
   alert('تم الحذف بنجاح');

  });
});


document.addEventListener('DOMContentLoaded', () => {
  const checkoutBtn = document.getElementById('checkout-btn');
  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
      if (Object.keys(cart).length === 0) {
        alert("⚠ الكارت فاضي! ضيف منتجات الأول");
      } else {
        alert("✅ تم تأكيد طلبك بنجاح!");
        clearCart(); 
      }
    });
  }
});