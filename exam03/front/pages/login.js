export default function LoginPage() {
  return (
    <div className="content-card login-card">
      <h3 className="page-title">로그인</h3>
      <form onSubmit={(e) => e.preventDefault()}>
        <input className="form-control mb-3" placeholder="아이디" />
        <input className="form-control mb-3" type="password" placeholder="비밀번호" />
        <button type="submit" className="btn btn-primary w-100">로그인</button>
      </form>
    </div>
  );
}
