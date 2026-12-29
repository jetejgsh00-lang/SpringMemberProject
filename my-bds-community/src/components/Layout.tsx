import React from "react";
import { Link, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext"; //AuthContext.tsx 에서 만든 커스텀훅
import "./Layout.css";

const Layout: React.FC = () => {
  const { isAuthenticated, userId, loading, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      alert("로그아웃 되었습니다.");
      navigate("/board");
    } catch {
      alert("로그아웃 처리 중 오류가 발생했습니다.");
    }
  };

  return (
    <div className="layout-wrapper">
      <header className="layout-header">
        <div className="layout-header-inner">
          <Link to={"/board"} className="layout-logo">
            Cloud Community
          </Link>

          <nav className="layout-nav">
            <Link to={"/board"} className="layout-nav-link">
              게시판
            </Link>

            {!loading && (
              <>
                {isAuthenticated ? (
                  <>
                    <span className="layout-user-badge">{userId}님</span>
                    <Link to={"/board/write"} className="layout-write-btn">
                      글쓰기
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="layout-logout-btn"
                    >
                      로그아웃
                    </button>
                  </>
                ) : (
                  <>
                    <Link to={"/login"} className="layout-nav-link">
                      로그인
                    </Link>
                    <Link to={"/join"} className="layout-join-btn">
                      회원가입
                    </Link>
                  </>
                )}
              </>
            )}
          </nav>
        </div>
      </header>

      <main className="layout-main">
        <Outlet />
      </main>

      <footer className="layout-footer">
        <p>© 2026 Cloud Board Community. All rights reserved</p>
      </footer>
    </div>
  );
};

export default Layout;
