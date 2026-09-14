import React from 'react'

const Product = ({ pro }) => {
    const { id, name, price, description } = pro;
    return (
        <>
            <tr>
                <td>{id}</td>
                <td>{name}</td>
                <td>{price}</td>
            </tr>
            <tr style={{background:'gray', color:'white'}}>
                <td colSpan={3}>{description}</td>
            </tr>
        </>
    )
}
export default Product