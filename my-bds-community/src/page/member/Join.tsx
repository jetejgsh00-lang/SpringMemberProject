import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { joinMember } from "../../api/communityApi";
import "./Auth.css";

const Join: React.FC = () => {
  //React.FC를 붙이는 이유는 이 함수가 React 컴포넌트라는 걸 명확히 하고, TypeScript가 타입을 검사
  const [userId, setUserId] = useState("");
  const [password, setPassword] = useState("");
  const [PasswordConfirm, setPasswordConfirm] = useState("");
  const [userName, setUsername] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userId.trim() || !password.trim() || !userName.trim()) {
      setError("모든 항목을 입력해주세요.");
      return;
    }

    if (password !== PasswordConfirm) {
      setError("비밀번호가 일치하지 않습니다.");
      return;
    }
    setSubmitting(true);

    try {
      await joinMember({
        userId: userId.trim(),
        password,
        userName: userName.trim(),
      });
      alert("회원가입이 완료되었습니다. 로그인 페이지로 이동합니다.");

      navigate("/login");
    } catch (err: any) {
      setError(
        err.response?.data?.message ||
          "회원가입에 실패했습니다. 다시 시도해주세요.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="auth-container">
      <h2 className="auth-title">회원가입</h2>
      <form onSubmit={handleSubmit} className="auth-form">
        <div className="auth-field">
          <label className="auth-label">아이디</label>
          <input
            className="auth-input"
            type="text"
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
            required
            placeholder="아이디를 입력하세요"
          />
        </div>

        <div className="auth-field">
          <label className="auth-label">비밀번호</label>
          <input
            className="auth-input"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            placeholder="비밀번호를 입력하세요"
          />
        </div>

        <div className="auth-field">
          <label className="auth-label">비밀번호 확인</label>
          <input
            className="auth-input"
            type="password"
            value={PasswordConfirm}
            onChange={(e) => setPasswordConfirm(e.target.value)}
            required
            placeholder="비밀번호를 다시 입력하세요"
          />
        </div>

        <div className="auth-field">
          <label className="auth-label">이름</label>
          <input
            className="auth-input"
            type="text"
            value={userName}
            onChange={(e) => setUsername(e.target.value)}
            required
            placeholder="이름(닉네임)을 입력하세요"
          />
        </div>

        {error && <p className="auth-error">{error}</p>}
        <button type="submit" className="auth-submit-btn" disabled={submitting}>
          {submitting ? "가입처리 중..." : "회원가입"}
        </button>

        <div className="auth-footer-text">
          <p>
            이미 회원이신가요?{" "}
            <Link to={"/login"} className="auth-link">
              로그인
            </Link>
          </p>
        </div>
      </form>
    </div>
  );
};

export default Join;
