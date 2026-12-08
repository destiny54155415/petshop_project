export default function LoginPage() {
  return (
    <div className="content-card join-card">
      <h3 className="page-title">로그인</h3>
      <form onSubmit={(e) => e.preventDefault()}>
        <div className="mb-3">
          <input type="text" className="form-control" placeholder="아이디" />
        </div>
        <div className="mb-3">
          <input type="password" className="form-control" placeholder="비밀번호" />
        </div>
        <button type="submit" className="btn btn-primary w-100">로그인</button>
      </form>
    </div>
  );
}
