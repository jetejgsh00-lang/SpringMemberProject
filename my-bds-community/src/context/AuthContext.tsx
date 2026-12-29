import React, { createContext, useContext, useEffect, useState } from "react";
//컨테스트 api를 사용해서 공유
import { fetchAuthStatus, logoutMember } from "../api/communityApi";

interface AuthContextType {
  //로그인 확인 여부
  isAuthenticated: boolean;
  userId: string | null;
  role: string | null; //사용자 권한
  //제약
  loading: boolean; //서버의 로그인중의 상태 여부
  checkAuth: () => Promise<void>; //로그인 상태 체크
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);
//AuthProvider 파일의 여부
export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  //비로그인일때 로딩중(준비중임) 만약 로그인 안된상태에서 서비스를 이용하려하면 실행됨
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userId, setUserId] = useState<string | null>(null);
  const [role, setRole] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const checkAuth = async () => {
    try {
      const data = await fetchAuthStatus();
      setIsAuthenticated(data.isAuthenticated);
      setUserId(data.userId);
      setRole(data.role); //로그인된 정보
    } catch {
      setIsAuthenticated(false); //에러 발생시 비로그인 상태로 만듬
      setUserId(null);
      setRole(null);
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    await logoutMember();
    setIsAuthenticated(false);
    setUserId(null);
    setRole(null);
  };

  useEffect(() => {
    checkAuth();
  }, []); //처음 인증할때 자동으로 인증 할수있게 체크해줌(세션이 살아있는지만 체크)

  return (
    <AuthContext.Provider
      value={{ isAuthenticated, userId, role, loading, checkAuth, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  //useAuth 커스텀 훅 -> 인증 함수 만드려고(따로 만듬)
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  } //인증을 사용하려하면 인증을 제공해줘야한다

  return context; //메세지 하나 띄워줌
};
