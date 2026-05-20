import "./Main.css";

function CartItem(props) {
  return (
    <div className="cart_item">
      <img src={props.image} alt={props.title} />

      <div className="cart_info">
        <h4>{props.title}</h4>

        <p className="price">${props.price}</p>

        <span>{props.count} items</span>
      </div>
    </div>
  );
}

function Main() {
  const foods = [
    {
      id: 1,
      image:
        "https://cdn.dummyjson.com/recipe-images/1.webp",
      title: "Orange Juice",
      price: "0.98",
      count: 1,
    },
    {
      id: 2,
      image:
        "https://cdn.dummyjson.com/recipe-images/2.webp",
      title: "Truffle Burger",
      price: "15.99",
      count: 2,
    },
    {
      id: 3,
      image:
        "https://cdn.dummyjson.com/recipe-images/3.webp",
      title: "Veggie Bean Bliss",
      price: "14.96",
      count: 1,
    },
  ];

  return (
    <div className="main">
      
      <div className="top">
        <div>
          <p className="gray">Current Order</p>
          <h3>#69420D</h3>
        </div>

        <div>
          <p className="gray">Table Number</p>
          <h3>36</h3>
        </div>
      </div>

      <div className="tabs">
        <button className="active">Dine In</button>
        <button>Takeaway</button>
      </div>

      <div className="cart_list">
        {foods.map((food) => (
          <CartItem
            key={food.id}
            image={food.image}
            title={food.title}
            price={food.price}
            count={food.count}
          />
        ))}
      </div>

      <div className="summary">
        <div>
          <span>Subtotal</span>
          <span>$ 58.42</span>
        </div>

        <div>
          <span>Tax</span>
          <span>$ 5.84</span>
        </div>

        <div className="total">
          <span>Total</span>
          <span>$ 64.94</span>
        </div>
      </div>

      <button className="print_btn">Print bill</button>
    </div>
  );
}

export default Main;