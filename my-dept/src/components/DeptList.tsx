import React, { useEffect, useState } from "react";
//useEffect 컴포넌트가 화면에 나타나거나 특정 값이 바뀔 때 실행할 작업을 지정하는 훅
import { Link, useNavigate } from "react-router-dom"; //연결경로
import { DeptApi } from "../api/axiosInstance"; //통신경로
import type { DeptDto } from "../types/Dept"; //주고받은데이터
import "./DeptList.css";

const DeptList: React.FC = () => {
  //나를 의미하는 객체이름 정의 -> 리액트 함수 컴포넌트
  const [list, setList] = useState<DeptDto[]>([]);
  //set메서드
  const navigate = useNavigate(); //연결

  useEffect(() => {
    DeptApi.getList()
      .then((res) => setList(res.data))
      .catch((err) => console.error("부서 목록 조회실패", err));
  }, []);

  return (
    <div className="list-container">
      <h2 className="list-title">부서정보</h2>
      <table className="board-table">
        <thead className="dept-table">
          <tr>
            <td style={{ width: "20%" }}>부서번호</td>
            <td style={{ width: "40%" }}>부서이름</td>
            <td style={{ width: "40%" }}>지역</td>
          </tr>
        </thead>

        <tbody>
          {list.length > 0 ? (
            list.map((dept) => (
              <tr
                key={dept.deptno}
                onClick={() => navigate(`/dept/${dept.deptno}`)}
              >
                <td>{dept.deptno}</td>
                <td>
                  <Link className="title-link" to={`/dept/${dept.deptno}`}>
                    {dept.dname}
                  </Link>
                </td>
                <td>{dept.loc}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={3}>등록된 부서가 없습니다.</td>
            </tr>
          )}
        </tbody>
      </table>
      <div className="btn-area">
        <Link to={"/dept/write"}>
          <button className="btn-write">부서등록</button>
        </Link>
      </div>
    </div>
  );
};

export default DeptList;
// const 함수이름 = (매개변수) => {
//   실행할 코드;
// };

//key 속성 : 어떤 항목이 추가·수정·삭제됐는지 구별(게시글 번호처럼 고유하고 바뀌지 않는 값을 사용)
