import React, { useEffect, useRef } from "react";
//useEffect함수를 그데로사용하기위한구조, useRef 문법이나 동작 사용
import { Navigate, Outlet, useLocation } from "react-router-dom";
//useLocation 사용자가 가려는 경로를 저장 해놓았다가 이동
import { useAuth } from "../../context/AuthContext";

const PrivateRoute: React.FC = () => {
  const { isAuthenticated, loading } = useAuth(); //우리가 인증한 사람만 들어올수있게금 확인
  const location = useLocation(); //사용자가 가려는 경로를 저장 해놓았다가 이동
  const alertedRef = useRef(false); //alert가 여러번 뜨는걸 방지하기위해 useRef사용

  useEffect(() => {
    if (loading || isAuthenticated || alertedRef.current) {
      //로그인 상태 확인 조건문
      alertedRef.current = true; //alert가 여러번 뜨는걸 방지
      alert("로그인이 필요한 페이지입니다.");
    }
  }, [loading, isAuthenticated]);

  if (loading) {
    return <div className="loading-box">인증 상태를 확인 하는 중입니다...</div>;
  }

  if (!isAuthenticated) {
    return <Navigate to={"/login"} state={{ from: location }} replace />;
    //로그인하면 원래 가려던 페이지로 이동 replace: 못가게함
  }
  return <Outlet />;
};

export default PrivateRoute;
