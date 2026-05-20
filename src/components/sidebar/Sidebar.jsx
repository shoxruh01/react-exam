import React, { useState } from 'react'
import './Sidebar.css'
import Logo from '../../assets/Logo.png' // Logotip yo'li to'g'riligini tekshiring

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
      {/* Faqat ochiq bo'lgandagina matn ko'rinadi */}
      <span className={`text ${isOpen ? 'show' : 'hide'}`}>{text}</span>
    </div>
  )
}

const Sidebar = () => {
  // Sidebarni o'z ichida boshqarish uchun state (boshlanishiga yopiq yoki ochiq qilish mumkin)
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className={isOpen ? 'sidebar open' : 'sidebar'}>

      {/* LOGO (Bosganda ochiladi/yopiladi) */}
      <div className="logo" onClick={() => setIsOpen(!isOpen)} title="Menuni ochish/yopish">
        <img src={Logo} alt="logo" />
      </div>

      {/* MENU */}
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

      {/* PROFILE */}
      <div className="profile">
        <span className="profile-icon">👤</span>
        {isOpen && <span className="profile-text">Profile</span>}
      </div>

    </div>
  )
}

export default Sidebar