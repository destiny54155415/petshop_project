import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useRouter } from 'next/router';
import { LOAD_USER_REQUEST, LOG_OUT_REQUEST } from '../reducers/user';

export default function UsersPage() {
  const dispatch = useDispatch();
  const router = useRouter();
  const { me, meChecked, users, logOutDone, error } = useSelector((state) => state.user);

  useEffect(() => {
    if (!meChecked) return;
    if (!me) {
      router.replace('/login');
      return;
    }
    dispatch({ type: LOAD_USER_REQUEST });
  }, [me, meChecked, dispatch, router]);

  useEffect(() => {
    if (logOutDone) router.push('/login');
  }, [logOutDone, router]);

  const onLogout = () => {
    dispatch({ type: LOG_OUT_REQUEST });
  };

  if (!me) return null;

  return (
    <div className="content-card">
      <h3 className="page-title">사용자 목록</h3>
      {error && <div className="alert alert-danger">{error}</div>}
      <table className="table table-bordered user-table">
        <thead>
          <tr>
            <th>이름</th>
            <th>이메일</th>
            <th>나이</th>
            <th>액션</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{user.age}</td>
              <td className="action-cell">
                <button type="button" className="btn btn-primary btn-sm">수정</button>
                <button type="button" className="btn btn-danger btn-sm">삭제</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <button type="button" className="btn btn-outline-secondary btn-sm logout-btn" onClick={onLogout}>
        로그아웃
      </button>
    </div>
  );
}
