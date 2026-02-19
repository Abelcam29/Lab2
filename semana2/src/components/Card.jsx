import React from 'react'

export const Card = ({id, name, price, description, category, image}) => {

return (
    <section style = {{minHeight:200}}>
    <h2 className="text-capitalize">#{id} - {name}</h2>
    <p><strong>Categoría:</strong> {category}</p>
    <p><strong>Precio:</strong> ${price}</p>
    <p><strong>Descripción:</strong> {description}</p>
    { /*imagen del producto */ }
        <div style={{textAlign: 'center', margin: '20px 0'}}>
            <img src={image} alt={name} style={{maxWidth: '200px', height: 'auto'}}/>
        </div>
    </section>
)
}