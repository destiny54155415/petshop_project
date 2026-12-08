import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useRouter } from 'next/router';
import {
  DELETE_USER_REQUEST,
  SEARCH_USERS_REQUEST,
  UPDATE_USER_REQUEST,
} from '../reducers/user';

export default function UsersPage() {
  const dispatch = useDispatch();
  const router = useRouter();
  const { users, error } = useSelector((state) => state.user);
  const [keyword, setKeyword] = useState('');
  const [editId, setEditId] = useState(null);
  const [editNickname, setEditNickname] = useState('');
  const [editAge, setEditAge] = useState('');

  useEffect(() => {
    dispatch({ type: SEARCH_USERS_REQUEST, data: '' });
  }, [dispatch]);

  const onSearch = () => {
    dispatch({ type: SEARCH_USERS_REQUEST, data: keyword.trim() });
  };

  const onReset = () => {
    setKeyword('');
    dispatch({ type: SEARCH_USERS_REQUEST, data: '' });
  };

  const onEdit = (user) => {
    setEditId(user.id);
    setEditNickname(user.nickname);
    setEditAge(String(user.age));
  };

  const onEditDone = (id) => {
    dispatch({
      type: UPDATE_USER_REQUEST,
      data: { id, nickname: editNickname.trim(), age: Number(editAge) },
    });
    setEditId(null);
  };

  const onDelete = (id) => {
    dispatch({ type: DELETE_USER_REQUEST, data: id });
    if (editId === id) setEditId(null);
  };

  return (
    <div className="content-card">
      <div className="list-head">
        <h3 className="page-title">사용자 목록</h3>
        <div className="search-row">
          <input
            className="form-control"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter') onSearch(); }}
          />
          <button type="button" className="btn btn-outline-secondary btn-sm" onClick={onSearch}>검색</button>
          <button type="button" className="btn btn-outline-secondary btn-sm" onClick={onReset}>초기화</button>
        </div>
      </div>
      {error && <div className="alert alert-danger">{error}</div>}
      <table className="table table-bordered user-table">
        <thead>
          <tr>
            <th>닉네임</th>
            <th>나이</th>
            <th>액션</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>
                {editId === user.id ? (
                  <input className="form-control" value={editNickname} onChange={(e) => setEditNickname(e.target.value)} />
                ) : user.nickname}
              </td>
              <td>
                {editId === user.id ? (
                  <input className="form-control" value={editAge} onChange={(e) => setEditAge(e.target.value)} />
                ) : user.age}
              </td>
              <td className="action-cell">
                {editId === user.id ? (
                  <button type="button" className="btn btn-primary btn-sm" onClick={() => onEditDone(user.id)}>수정 완료</button>
                ) : (
                  <button type="button" className="btn btn-primary btn-sm" onClick={() => onEdit(user)}>수정</button>
                )}
                <button type="button" className="btn btn-danger btn-sm" onClick={() => onDelete(user.id)}>삭제</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <button type="button" className="btn btn-outline-secondary btn-sm" onClick={() => router.push('/login')}>
        로그아웃
      </button>
    </div>
  );
}
