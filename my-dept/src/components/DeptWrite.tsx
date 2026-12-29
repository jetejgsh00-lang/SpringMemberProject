import { useActionState } from "react";
import { useNavigate } from "react-router-dom";
import { DeptApi } from "../api/axiosInstance";
import "./DeptWrite.css";

export default function DeptWrite() {
  const navigate = useNavigate();

  const [state, formAction, isPending] = useActionState(
    async (_prev: any, formData: FormData) => {
      try {
        const data = {
          // 폼에 입력된 값을 가져와 서버에 보낼 데이터로 정리
          deptno: Number(formData.get("deptno")), // 부서번호를 숫자로 변환
          dname: (formData.get("dname") as string).trim(), // 양끝 공백 제거
          loc: (formData.get("loc") as string).trim(),
        };
        // 서버에 부서 등록 요청을 보내고 완료될 때까지 기다림
        await DeptApi.insert(data);
        // 등록 성공 시 목록 화면으로 이동
        navigate("/");
        return { success: true, error: null };
      } catch (err) {
        console.error(err);
        return {
          success: false,
          error: "등록 중 오류가 발생 (부서번호 중복확인)",
        };
      }
    },
    { success: true, error: null },
  );
  return (
    <div className="write-container">
      <h2 className="write-title">부서 등록</h2>

      <form action={formAction}>
        <div className="form-group">
          <label>부서번호</label>
          <input
            name="deptno"
            type="number"
            className="form-control"
            required
            placeholder="부서 번호를 입력하세요.(EX:50)"
            min={1}
          />
        </div>

        <div className="form-group">
          <label>부서이름</label>
          <input
            name="dname"
            type="text"
            className="form-control"
            required
            placeholder="부서명을 입력하세요. (EX: DEVELOPMENT)"
            autoComplete="off"
          />
        </div>

        <div className="form-group">
          <label>지역(위치)</label>
          <input
            name="loc"
            type="text"
            className="form-control"
            required
            placeholder="지역을 입력하세요. (EX: BUSAN)"
            autoComplete="off"
          />
        </div>

        {state?.error && <p className="error">{state.error}</p>}

        <div className="btn-area">
          <button type="submit" className="btn-submit" disabled={isPending}>
            {isPending ? "등록중..." : "부서 등록 완료"}
          </button>
          <button
            type="button"
            className="btn-cancel"
            onClick={() => navigate("/")}
          >
            취소 및 돌아가기
          </button>
        </div>
      </form>
    </div>
  ); //? 옵셔널 체이닝
}

//(_prev: unknown, formData: FormData)
//_prev -> 이전변수 라는의미 타입지정 안한다고 unknown
//any 하면 아무거나 지정
// 부서명 입력 → 등록 버튼 클릭 → 입력값 가져오기 → 서버로 전송하는 흐름
// - _prev: 이전 처리 결과. 여기서는 사용하지 않음
// - formData: 제출한 입력값들
// - async: 서버 응답을 await로 기다릴 수 있게 함
{
  /* <button
      type="submit"
     className="btn-submit"
     disabled={isPending}
   ></button> */
}
//이거 등록중에 버튼이 안나오게하려고
