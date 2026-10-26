//type을 parameter로, id는 query로 받아 해당 데이터를 불러온다.
//--------------------------------------------------------
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams, useSearchParams } from 'react-router-dom'

const JSONPage = () => {
    const [response, setResponse] = useState(null);
    const navi = useNavigate();
    const {type} = useParams();
    const [search] = useSearchParams();
    const id = parseInt(search.get('id')) || 1;
    const size = 5;
    const [list, setList] = useState([]);

    const callAPI = () => {
        fetch(`https://jsonplaceholder.typicode.com/${type}`)
            .then(response => response.json())
            .then(json => {
                console.log(json);
                setResponse(json);
                const start = (id-1)*size +1;
                const end = id*size;
                const data = json.filter(item=> item.id >= start && item.id <= end);
                setList(data);
            })
    }

    useEffect(() => {
        callAPI();
    }, [type, id]);

    return (
        <div className='json'>
            <h5>{type} JSONPlaceHolder</h5>
            <div>
                {list.map(item => 
                    <p>{item.id}. {item.title}</p>
                )}
            </div>
            <div>
                <button disabled={id===1}
                    onClick={() => navi(`/json/${type}?id=${id-1}`)}>이전</button>
                <span>{id}</span>
                <button onClick={() => navi(`/json/${type}?id=${id+1}`)}>다음</button>
            </div>
        </div>
    )
}
export default JSONPage