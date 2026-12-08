import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { CHECK_EMAIL_REQUEST } from '../reducers/user';

export default function JoinPage() {
  const dispatch = useDispatch();
  const { isChecking, checkedNickname, available, message, error } = useSelector((state) => state.user);
  const [nickname, setNickname] = useState('');
  const [password, setPassword] = useState('');

  const onCheck = () => {
    const value = nickname.trim();
    if (!value) return;
    dispatch({ type: CHECK_EMAIL_REQUEST, data: value });
  };

  const showMessage = message && checkedNickname === nickname.trim();

  return (
    <div className="content-card join-card">
      <h3 className="join-title">회원가입</h3>
      <form onSubmit={(e) => e.preventDefault()}>
        <label className="field-label" htmlFor="nickname">이름</label>
        <div className="nickname-row">
          <input
            id="nickname"
            type="text"
            className="form-control"
            placeholder="변경할 닉네임"
            value={nickname}
            onChange={(e) => setNickname(e.target.value)}
          />
          <button
            type="button"
            className="btn btn-outline-secondary check-btn"
            onClick={onCheck}
            disabled={isChecking}
          >
            중복 확인
          </button>
        </div>
        {showMessage && (
          <p className={`check-message ${available ? 'is-ok' : 'is-taken'}`}>{message}</p>
        )}
        {!showMessage && <p className="check-message is-empty"> </p>}
        {error && <p className="check-message is-taken">{error}</p>}
        <div className="mb-3">
          <input
            type="password"
            className="form-control"
            placeholder="비밀번호"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <button type="submit" className="btn btn-primary w-100">회원가입</button>
      </form>
    </div>
  );
}
