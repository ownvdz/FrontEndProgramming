import React, {useEffect, useState} from 'react';
import axios from 'axios';
import { useSearchParams } from 'react-router-dom';
import { Table, Spinner } from 'react-bootstrap'
import SearchForm from '../common/SearchForm';
import PagingButton from '../common/PagingButton'

const LocalPage = () => {
    const [loading, setLoading] = useState(false);
    const [response, setResponse] = useState('');
    const [search] = useSearchParams();

    const size=10;
    const query=search.get('query') || '인하공전';
    const page=parseInt(search.get('page')) || 1;

    const callAPI = async() => {
        setLoading(true);
        const url = 'https://dapi.kakao.com/v2/local/search/keyword.json';
        const config = {
            headers:{'Authorization':`KakaoAK ${process.env.REACT_APP_KAKAOAK}`},
            params:{size, query, page}
        }
        const res = await axios(url, config);
        console.log(res.data);
        setResponse(res.data);
        setLoading(false);
    }

    useEffect(()=>{
        callAPI();
    }, [page, query]);

    if (loading || !response) return (
        <div className='text-center my-5'>
            <Spinner animation="border" role="status">
                <span className="visually-hidden">Loading...</span>
            </Spinner>
        </div>
    )

    const {meta, documents} = response;
    const last = Math.ceil(meta.pageable_count/size);
    return (
        <div>
            <h1 className='text-center my-5'>장소 검색</h1>
            <SearchForm query={query}/>
            <Table hover bordered>
                <tbody>
                    {documents.map(local => 
                        <tr key={local.id}>
                            <td>{local.id}</td>
                            <td>{local.place_name}</td>
                            <td>{local.address_name}</td>
                            <td>{local.phone}</td>
                        </tr>
                    )}
                </tbody>
            </Table>
            <PagingButton page={page} last={last} query={query}/>
        </div>
    )
}

export default LocalPage