import React, { useState } from 'react'
import OrderCheckout from './OrderCheckout'
import { toppingOptions, sizePrices } from '../data'

const OrderForm = () => {

    const [crust, setCrust] = useState('')
    const [size, setSize] = useState(0)
    const [toppings1, setToppings1] = useState('')
    const [toppings2, setToppings2] = useState('')
    const [order, setOrder] = useState([])

    const handleOrder = (e) => {
        e.preventDefault()
        const newOrder = {
            id: Date.now,
            crust: crust,
            size: size,
            toppings1: toppings1,
            toppings2: toppings2,
            price: sizePrices[size]
        }
        setOrder([...order, newOrder])
        setCrust('')
        setSize(0)
        setToppings1('')
        setToppings2('')
    }

    console.log(order)

  return (
    <div style={{display:'flex', height:'100%'}}>

        <form onSubmit={handleOrder} className='orderForm'>

            <label htmlFor="toppings1">Toppings 1:</label>
            <select id="toppings1" value={toppings1}
                onChange={e => setToppings1(e.target.value) }>
                {toppingOptions.map((option, index)=>(
                    <option key={index} value={option}>{option}</option>
                ))}
            </select>

            <label htmlFor="toppings2">Toppings 2:</label>
            <select id="toppings2" value={toppings2}
                onChange={e => setToppings2(e.target.value) }>
                {toppingOptions.map((option, index)=>(
                    <option key={index} value={option}>{option}</option>
                ))}
            </select>         


            <label htmlFor="crust">Crust:</label>
            <select id="crust" value={crust}
                onChange={e => setCrust(e.target.value)}>
                <option value=""> </option>
                <option value="Thin">Thin Crust</option>
                <option value="Regular">Regular Crust</option>
                <option value="Deep Dish">Deep Dish Crust</option>
            </select>

            <label htmlFor="size">Size:</label>
            <select id="size" value={size}
                onChange={e => setSize(e.target.value)}>
                <option value=""> </option>
                <option value={12}>12"</option>
                <option value={14}>14"</option>
                <option value={16}>16"</option>
                <option value={18}>18"</option>
                <option value={20}>20"</option>                
            </select>

            <button className='orderButton' type='submit'>Add Pizza</button>
            

        </form>

        <OrderCheckout orders={order} />

    </div>
  )
}

export default OrderForm