import React, { useState } from 'react'
import './Sidebar.css'
import Logo from '../../assets/Logo.png' 

const menu = [
  {
     icon: '🏠',
      text: 'Table' 
    },
  {
     icon: '📄',
      text: 'Menus' 
    },
  {
     icon: '🛒',
      text: 'Order' 
    },
  {
     icon: '🎁',
      text: 'Promos' 
    },
  {
     icon: '📊',
      text: 'Report' 
    },
  {
     icon: '⚙️',
      text: 'Settings' 
    },
]

const SidebarItem = ({ icon, text, isOpen }) => {
  return (
    <div className="item">
      <span className="icon">{icon}</span>
      <span className={`text ${isOpen ? 'show' : 'hide'}`}>{text}</span>
    </div>
  )
}

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className={isOpen ? 'sidebar open' : 'sidebar'}>

      <div className="logo" onClick={() => setIsOpen(!isOpen)} title="Menuni ochish/yopish">
        <img src={Logo} alt="logo" />
      </div>

      <div className="menu">
        {
          menu.map((item, index) => (
            <SidebarItem
              key={index}
              icon={item.icon}
              text={item.text}
              isOpen={isOpen}
            />
          ))
        }
      </div>

      <div className="profile">
        <span className="profile-icon">👤</span>
        {isOpen && <span className="profile-text">Profile</span>}
      </div>

    </div>
  )
}

export default Sidebar