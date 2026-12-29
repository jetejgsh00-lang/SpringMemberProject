import axios from "axios";
//세션쿠키
export const BASE_URL = "http://localhost:8080";

const api = axios.create({
  baseURL: BASE_URL,
  withCredentials: true, // 다른 출처의 서버 요청에도 쿠키 포함
  // 쿠키: 브라우저에 저장되며, 조건에 맞는 요청에 함께 전송
  // 세션: 서버에서 로그인 상태 등을 보관
  // JSESSIONID 쿠키: 서버가 해당 사용자의 세션을 찾는 데 사용
  //세션 자체를 전달하는 게 아니라, 세션을 찾을 ID를 쿠키로 전달
  //로그인할 때 받은 세션 ID를 브라우저가 이후 요청에 함께 보내는 것
});

export default api;
