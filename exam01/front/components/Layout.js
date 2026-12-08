import Link from 'next/link';

export default function Layout({ children }) {
  return (
    <div>
      <header className="common-header">공통 레이아웃 헤더</header>
      <nav className="navbar navbar-expand-sm navbar-dark common-nav">
        <div className="container-fluid">
          <ul className="navbar-nav">
            <li className="nav-item">
              <Link href="/users" className="nav-link">HOME</Link>
            </li>
            <li className="nav-item">
              <Link href="/login" className="nav-link">로그인</Link>
            </li>
            <li className="nav-item">
              <Link href="/users" className="nav-link">사용자관리</Link>
            </li>
          </ul>
        </div>
      </nav>
      <main className="page-body">{children}</main>
      <footer className="common-footer">Footer</footer>
    </div>
  );
}
