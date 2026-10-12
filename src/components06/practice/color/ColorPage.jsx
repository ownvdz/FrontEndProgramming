//변경 색상을 클릭하면 큰박스의 색이 바뀌고 오른쪽 클릭하면 작은박스의 색상변경
import React, { useReducer, useState } from 'react'
import ColorSelect from './ColorSelect'
import ColorBox from './ColorBox'
import '../../Style06.css'
import { ColorContext } from './ColorContext'
import ColorCircle from './ColorCircle'

const reducer = (state, action) => {
    switch(action.type) {
        case 'big':
            return {
                ...state,
                big: action.color
            }
        case 'small':
            return {
                ...state,
                small: action.color
            }
    }
}
const initColor = {
    big: 'red',
    small: 'green'
}

const ColorPage = () => {
    const [state, dispatch] = useReducer(reducer, initColor);
    return (
        <ColorContext.Provider value={{state, dispatch}}>
            <div className='box'>
                <ColorSelect/>
                <hr/>
                <ColorBox/>
                <ColorCircle/>
            </div>
        </ColorContext.Provider>
    )
}

export default ColorPage
