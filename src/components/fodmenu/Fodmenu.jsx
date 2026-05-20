import "./Fodmenu.css"

const Fodmenu = () => {
  const items = [
    {
      id: 1,
      name: "Burger",
      icon: "🍔",
      active: true,
    },
    {
      id: 2,
      name: "Pizza",
      icon: "🍕",
    },
    {
      id: 3,
      name: "French fries",
      icon: "🍟",
    },
    {
      id: 4,
      name: "Soda",
      icon: "🥤",
    },
    {
      id: 5,
      name: "Juice",
      icon: "🧃",
    },
    {
      id: 6,
      name: "Chicken",
      icon: "🍗",
    },
  ]

  return (
    <div className="fodmenu">
      {items.map((item) => (
        <button
          key={item.id}
          className={item.active ? "fodmenuItem active" : "fodmenuItem"}
        >
          <span>{item.icon}</span>

          <p>{item.name}</p>
        </button>
      ))}
    </div>
  )
}

export default Fodmenu