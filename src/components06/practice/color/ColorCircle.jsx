import React, { useContext } from 'react'
import { ColorContext } from './ColorContext'


const ColorCircle = () => {
    const {dispatch, state} = useContext(ColorContext);

    const onLeft = (color) => {
        dispatch({type:'big', color});
    }
    const onRight = (e, color) => {
        e.preventDefault();
        dispatch({type:'small', color});
    }

    return (
        <div>
            <div onClick={() => onLeft()} 
                style={{width:'100px', height:'100px', borderRadius:'50%', backgroundColor:state.big}}/>
            <div
                style={{width:'50px', height:'50px', borderRadius:'50%', backgroundColor:state.small}}/>
        </div>
    )
}

export default ColorCircle