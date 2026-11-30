import React, { act, useContext, useEffect, useReducer, useState } from 'react'
import { app } from '../../../initFirebase'
import { getFirestore, collection, query, orderBy, where, onSnapshot, deleteDoc, doc, setDoc } from 'firebase/firestore'
import { Row, Col, Button} from 'react-bootstrap'
import TextareaAutosize from 'react-textarea-autosize'
import { ModalContext } from '../../../context/ModalContext'
import { data } from 'react-router-dom'
import { getDatabase } from 'firebase/database'

const reducer = (comments, action) => {
    switch(action.type){
        case 'call':
            return action.rows.map(row => row && {...row, idEdit:false, text:row.content});
        case 'ellipsis':
        case 'edit':
            return comments.map(c => c.id === action.comment.id ? {...c, isEdit:true}: c);
        case 'change':
            return comments.map(c => c.id === action.comment.id ? {...c, content:action.value}: c);
        case 'cancel':
            return comments.map(c => c.id === action.comment.id ? {...c, isEdit:false, content:c.text}: c);
        default:
            return comments;
    }
}

const CommentList = ( {postId} ) => {
    const [loading, setLoading] = useState(false);
    const { setConfirm } = useContext(ModalContext);
    const [comments, dispatch] = useReducer(reducer, []);
    const db = getFirestore(app);

    const getData = () => {
        const q = query(collection(db, 'comments'), where('postId', '==', postId), orderBy('date', 'desc'));
        onSnapshot(q, snapshot=>{
            const rows=[];
            snapshot.docs.forEach(row=>{
                rows.push({id:row.id, ...row.data()});
            });
            console.log(rows);
            dispatch({type: 'call', rows});
        })
    }

    useEffect(() => {
        getData();
    }, [])

    const onDelete = async(comment) => {
        if(window.confirm('정말로 삭제하시겠어요?'));
        await deleteDoc(doc(db, 'comments', comment.id));
        alert('success');
    }

    const onSave = (comment) => {
        if(window.confirm('업데이트 하시겠어요?')) {
            setDoc(doc(db, 'comments', comment.id), comment);
            alert('success');
        }
    }

    return (
        <div>
            {comments.map(comment => 
                <div className='comment' key={comment.id}>
                    <Row>
                        <Col>{comment.email} | {comment.date}</Col>
                        {comment.email === sessionStorage.getItem('email') && !comment.isEdit &&
                        <Col className='text-end'>
                            <Button onClick={() => dispatch({type:'edit', comment})} 
                                variant='link'>수정</Button>
                            <Button onClick={() => onDelete(comment)} 
                                variant='link'>삭제</Button>
                        </Col>
                        }
                    </Row>
                    {!comment.isEdit ?
                    <div style={{whiteSpace:'pre-wrap'}}>{comment.content}</div>
                    :
                    <div>
                        <TextareaAutosize onChange={(e) => dispatch({type:'change', value:e.target.value, comment})} 
                            value={comment.content} className='textarea' mainRows={3}/>
                        <div className='text-end'>
                            <Button onClick={() => onSave(comment)} 
                                size='sm' className='me-2'>저장</Button>
                            <Button onClick={() => dispatch({type:'cancel', comment})} 
                                size='sm'>취소</Button>
                        </div>
                    </div>
                    }
                </div>
            )}
        </div>
    )
}
export default CommentList