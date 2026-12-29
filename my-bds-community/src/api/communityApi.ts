import api from "./axios";
import type {
  AuthStatusResponse,
  BoardDto,
  BoardListResponse,
  MemberDto,
} from "../types/Community"; //BoardListResponse 에서 크리테리아랑 페이지 처리함

//로그인할때 아이디 비번필요------회원인증 API-------
export const loginMember = async (userId: string, password: string) => {
  const params = new URLSearchParams(); //백엔드에서 파라미터로 넘겨주기때문
  params.append("userId", userId);
  params.append("password", password);
  const response = await api.post("/api/member/login", params); //백엔드에서 경로 넘길때 파라미터도 같이 넘어감
  return response.data; //그리고 파라미터값을 담은 값을 반환한다.
};

export const logoutMember = async () => {
  //로그아웃을 post로 하는이유: 강제 로그아웃 당하지않게 하려고(폼전송을 했을때만 실행될수있게함)
  const response = await api.post("/api/member/logout");
  return response.data;
};

//회원가입
export const joinMember = async (member: MemberDto) => {
  const response = await api.post("/api/member/join", member);
  return response.data;
};

//Promise: 매게변수가 없어서 -> 로그인 했을 때 브라우저 헤더에 담겨있는 세션 쿠키값을 (미래에 있는 인증 상태) 가져옴
//(나중에)인증 상태에 대한 여부를 알려줌
export const fetchAuthStatus = async (): Promise<AuthStatusResponse> => {
  const response = await api.get<AuthStatusResponse>("/api/member/status");
  return response.data;
};

//---------게시판API----------

export const fetchBoardList = async (
  //크리테리아에있음
  pageNum = 1, //한페이지에
  amount = 10, //10개식
): Promise<BoardListResponse> => {
  const response = await api.get<BoardListResponse>("/api/board", {
    params: { pageNum, amount },
  });
  return response.data;
};

export const createBoard = async (formData: FormData) => {
  const response = await api.post("/api/board", formData);
  return response.data;
};
//-----------상세 페이지--------
export const fetchBoardDetail = async (boardId: number): Promise<BoardDto> => {
  const response = await api.get<BoardDto>(`/api/board/${boardId}`);
  return response.data;
};
//---------업데이트
export const updateBoard = async (boardId: number, formData: FormData) => {
  const response = await api.post(`/api/board/${boardId}`, formData);
  return response.data; //post -> 파일 업로드 때문에
};
//-------게시글 삭제
export const deleteBoard = async (boardId: number) => {
  const response = await api.delete(`/api/board/${boardId}`);
  return response.data;
};
//----------파일 삭제
export const deleteBoardFile = async (fileIdx: number) => {
  const response = await api.delete(`/api/board/file/${fileIdx}`);
  return response.data;
};
