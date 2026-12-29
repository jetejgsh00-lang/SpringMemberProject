import axios from "axios";
import type { DeptDto } from "../types/Dept";
//#통신#
const instance = axios.create({
  //vite.config.ts 에서 정한 url
  baseURL: "/api",
  headers: { "Content-Type": "application/json" },
});

export const DeptApi = {
  //spring 컨트롤러보고하면 쉬움
  getList: () => instance.get<DeptDto[]>("/dept"),
  //통신방식 get(목록이 첫화면이니까) list니까 DeptDto[]
  insert: (data: DeptDto) => instance.post<string>("/dept", data),
  //값을 넣음 post 방식
  getDetail: (deptno: number) => instance.get<DeptDto>(`/dept/${deptno}`),
  //하나의 번호에 대한 deptdto정보를 넘겨줌 //디테일에서 들어갈때 한개의 부서만 빼야하니까 배열은 안씀
  update: (deptno: number, data: DeptDto) =>
    instance.put<string>(`/dept/${deptno}`, data),
  //컨트롤러 에서 넘기는 매개변수를 보고함
  delete: (deptno: number) => instance.delete<string>(`/dept/${deptno}`),
};

export default instance;
