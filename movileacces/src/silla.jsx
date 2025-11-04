import React from 'react'


const SillaRuedas = ({ nombre, imagen }) => {
  return (
     <div className="bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden">
      <div className="aspect-square w-full relative">
        <img 
          src={imagen}
          alt={`Silla de ruedas ${nombre}`}
          className="w-full h-full object-cover object-center"
        />
      </div>
      <div className="p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-2">{nombre}</h2>
      </div>
    </div>
  )
}


export default SillaRuedas