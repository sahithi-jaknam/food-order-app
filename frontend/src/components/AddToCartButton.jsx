import { useCart } from '../context/CartContext'
import '../cart.css'

// "Add to cart" button for one menu item. Sold-out items can't be added.
function AddToCartButton({ item }) {
  const { addToCart } = useCart()

  return (
    <button className="add-to-cart" onClick={() => addToCart(item)} disabled={!item.available}>
      Add to cart
    </button>
  )
}

export default AddToCartButton
