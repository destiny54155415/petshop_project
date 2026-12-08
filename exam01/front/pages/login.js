import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useRouter } from 'next/router';
import { LOG_IN_REQUEST } from '../reducers/user';

export default function LoginPage() {
  const dispatch = useDispatch();
  const router = useRouter();
  const { me, isLoading, error } = useSelector((state) => state.user);
  const [userId, setUserId] = useState('');
  const [password, setPassword] = useState('');

  const onSubmit = (e) => {
    e.preventDefault();
    if (!userId.trim() || !password.trim()) return;
    dispatch({ type: LOG_IN_REQUEST, data: { userId, password } });
  };

  useEffect(() => {
    if (me) router.push('/users');
  }, [me, router]);

  return (
    <div className="content-card login-card">
      <h3 className="page-title">로그인</h3>
      <form onSubmit={onSubmit}>
        <div className="mb-3">
          <input
            type="text"
            className="form-control"
            placeholder="아이디"
            title="아이디"
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
          />
        </div>
        <div className="mb-3">
          <input
            type="password"
            className="form-control"
            placeholder="비밀번호"
            title="비밀번호"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <button type="submit" className="btn btn-primary w-100" disabled={isLoading}>
          로그인
        </button>
      </form>
      {error && <div className="alert alert-danger mt-3 mb-0">{error}</div>}
    </div>
  );
}
