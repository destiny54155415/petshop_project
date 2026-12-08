export default function JoinPage() {
  return (
    <div className="content-card login-card">
      <h3 className="page-title">회원가입</h3>
      <form onSubmit={(e) => e.preventDefault()}>
        <input className="form-control mb-3" placeholder="닉네임" />
        <input className="form-control mb-3" type="password" placeholder="비밀번호" />
        <button type="submit" className="btn btn-primary w-100">회원가입</button>
      </form>
    </div>
  );
}
