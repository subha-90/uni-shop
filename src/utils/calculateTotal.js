export default function calculateTotal(cart) {
    return cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  }  