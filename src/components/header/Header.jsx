import "./Header.css"

const Header = ({ title, location, date }) => {
  return (
    <div className="header">

      <div className="headerLeft">
        <h1>{title}</h1>

        <span>
          {location} • {date}
        </span>
      </div>

    </div>
  )
}

export default Header