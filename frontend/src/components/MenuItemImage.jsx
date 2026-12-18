// Picture of a menu item. Items without an image get a plain grey box instead,
// so every row in the list lines up the same way.
function MenuItemImage({ item }) {
  if (!item.imageUrl) {
    return <div className="item-image item-image-empty" />
  }
  return <img className="item-image" src={item.imageUrl} alt={item.name} />
}

export default MenuItemImage
