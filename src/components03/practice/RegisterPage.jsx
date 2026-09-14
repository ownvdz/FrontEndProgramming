//상품목록을 출력하고 form의 입력상자 내용이 변경 될때마다 form state 값 변경 
//onSubmit 핸들러에 상품등록 함수, onReset 핸들러에 입력상자 초기화 함수등록
//상품 등록시 useRef를 이용해 id 증가시키고 이름 입력상자에 포커스 지정
//상품목록 특정행에서 마우스 오른쪽 버튼 클릭시 해당상품 삭제
//----------------------------------------------------------------------
import React, { useRef, useState } from 'react'
import '../Style03.css'

const data = [
    { id: 1, name: '삼성 세탁기', price: 2500000},
    { id: 2, name: '엘지 냉장고', price: 3500000},
    { id: 3, name: '삼성 스타일러', price: 150000},
]

const initForm = {name:'엘지 TV', price:2000000};

const RegisterPage = () => {
    const [products, setProdects] = useState(data);
    const [form, setForm] = useState(initForm);
    const {name, price} = form;
    const idRef = useRef(4);
    
    const onChangeForm = (e) => { 
        setForm({
            ...form,
            [e.target.name]:e.target.value
        })
    }
    //등록 버튼을 눌렀을 때
    const onClickRegister = (e) => {
        e.preventDefault();
        setProdects([...products, {...form, id:idRef.current++}]);
    }

    return (
        <div className='box'>
            <h1>상품등록</h1>
            <form onSubmit={onClickRegister}
                onReset={() => setForm(initForm)}>
                <input onChange={onChangeForm}
                    value={name}
                    placeholder='상품이름' name='name'/>
                <input onChange={onChangeForm}
                    value={price} 
                    placeholder='상품가격' name='price' type='number' step={1000}/>
                <div>
                    <button type='submit'>등록</button>
                    <button type='reset'>취소</button>
                </div>
            </form>
            <h1 style={{margin:'30px'}}>상품목록</h1>
            <table>
                <tbody>
                    {products.map(p => 
                        <tr key={p.id}>
                            <td>{p.id}</td>
                            <td>{p.name}</td>
                            <td>{p.price}</td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    )
}
export default RegisterPage