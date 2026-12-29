import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
//useLocation 명시된 경로로 보냄
import { loginMember } from "../../api/communityApi";
import { useAuth } from "../../context/AuthContext";
import "./Auth.css";

const Login: React.FC = () => {
  const [userId, setUserId] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const { checkAuth } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from =
    (location.state as { from?: { pathname: string } })?.from?.pathname ||
    "/board";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); //브라우저의 우선권한을 못쓰게함
    if (!userId.trim() || !password.trim()) {
      setError("아이디와 비밀번호를 입력해주세요.");
      return;
    }

    setError("");
    setSubmitting(true);

    try {
      await loginMember(userId.trim(), password);
      await checkAuth(); //로그인 후 인증 상태를 확인
      navigate(from, { replace: true }); //이전으로 못가게
    } catch (err: any) {
      setError(
        err.response?.data?.message ||
          "아이디 또는 비밀번호가 올바르지 않습니다.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="auth-container">
      <h2 className="auth-title">로그인</h2>
      <form onSubmit={handleSubmit} className="auth-form">
        <div className="auth-field">
          <label htmlFor="userId" className="auth-label">아이디</label>
          <input
            type="text"
            id="userId"
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
            className="auth-input"
            autoFocus
            placeholder="아이디를 입력하세요"
          />
        </div>
        <div className="auth-field">
          <label htmlFor="password" className="auth-label">비밀번호</label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="auth-input"
            placeholder="비밀번호를 입력하세요"
          />
        </div>

        {error && <p className="auth-error">{error}</p>}
        <button type="submit" className="auth-submit-btn" disabled={submitting}>
          {submitting ? "로그인 중..." : "로그인"}
        </button>
      </form>

      <div className="auth-footer-text">
        <p>
          아직 회원이 아니신가요?{" "}
          <Link to={"/join"} className="auth-link">
            회원가입
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
