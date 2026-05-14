import React from 'react'

const Header = ({ titulo }) => {
  return (
    <header className='bg-cyan-700 shadow'>
      <div className='container mx-auto flex justify-between items-center'>
        
        <h4>{titulo}</h4>

        <nav>
          <ul className='flex gap-4 text-gray-600'>
            
            <li className='hover:text-amber-300 cursor-pointer'>
              Inicio
            </li>

            <li className='hover:text-amber-300 cursor-pointer'>
              Proyecto
            </li>

          </ul>
        </nav>

      </div>
    </header>
  )
}

export default Header