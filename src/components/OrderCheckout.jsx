import React from 'react'

const OrderCheckout = ({ orders }) => {

    const priceTotal = orders.reduce((sum, order) => 
        sum + order.price, 0
    )

  return (

    <div className='orderCheckout'>
        {orders.map(order =>(
            <div key={order.id}>
                <p>{order.size}" - {order.toppings1} {order.toppings2} Pizza</p>
                <p>${order.price}</p>
            </div>
        ))}

        <button className='orderButton'>Place Order</button>
        <h3>${priceTotal.toFixed(2)}</h3>
    </div>

  )
}

export default OrderCheckout