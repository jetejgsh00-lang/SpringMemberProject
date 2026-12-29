import React, { useEffect, useState } from "react";
//useState화면변환 , useEffect 기존에만들었던거 쓰려고(함수사용)
import { useNavigate, useParams, useSearchParams } from "react-router-dom"; //경로, 파라미터, 번호에대한 데이터
import {
  createBoard,
  deleteBoardFile,
  fetchBoardDetail,
  updateBoard,
} from "../../api/communityApi";
//개별적기능제공(게시글의 기능들의 API를 가져오려고)
import { useAuth } from "../../context/AuthContext";
//로그인상태일때 아이디가맞는지, 상태가 어떤지 확인
import type { FileDto } from "../../types/Community";
//파일첨부 (업로드 등)
import "./Board.css";

const BoardForm: React.FC = () => {
  //리액터 함수: BoardForm이라는 함수 컴포넌트만듬
  const { boardId } = useParams<{ boardId: string }>(); //{}는 값넣기
  //값처리하려고
  const isEditMode = Boolean(boardId);
  //아이디가있으면 수정, 없으면 새글만들기
  const [searchParams] = useSearchParams();
  //게시글별 url
  const navigate = useNavigate();
  //경로
  const { userId, loading: authLoading } = useAuth();
  //로그인한 사용자가 인증을 확인

  const [title, setTitle] = useState("");
  const [contents, setContents] = useState(""); //파일 존재여부
  const [existingFiles, setExistingFiles] = useState<FileDto[]>([]); //여러개값//파일 존재여부(수정일때)
  const [newFiles, setNewFiles] = useState<FileList | null>(null); //새로운 파일을 추가할때
  const [pageLoading, setPageLoading] = useState(isEditMode); //
  const [submitting, setSubmitting] = useState(false); //중복클릭못하게

  const pageNum = searchParams.get("pageNum") || "1";
  const amount = searchParams.get("amount") || "10";

  useEffect(() => {
    if (!isEditMode || !boardId || authLoading) return;
    //새글작성isEditMode 글번호boardId 로딩중일때 못돌아가게authLoading

    fetchBoardDetail(Number(boardId))
      .then((data) => {
        if (data.creatorId !== userId) {
          alert("본인이 작성한 게시글만 수정할수있습니다.");
          navigate(`/board/${boardId}`, { replace: true }); //가져오는중
          return;
        }

        setTitle(data.title);
        setContents(data.contents);
        setExistingFiles(data.fileList || []);
        setPageLoading(false); //다가져옴
      })
      .catch(() => {
        alert("게시글 정보를 불러올 수 없습니다.");
        navigate("/board", { replace: true });
      });
  }, [isEditMode, boardId, userId, authLoading, navigate]);

  const handleDeleteExistingFile = async (fileIdx: number) => {
    if (!window.confirm("이 첨부파일을 삭제하시겠습니까?")) return;

    try {
      await deleteBoardFile(fileIdx);
      setExistingFiles((prev) =>
        prev.filter((file) => file.fileIdx !== fileIdx),
      ); //다른파일일때
    } catch {
      alert("첨부파일 삭제에 실패 했습니다.");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim() || !contents.trim()) {
      alert("제목과 내용을 모두 입력 해주세요.");
      return;
    }

    const formData = new FormData();
    formData.append("title", title.trim());
    formData.append("contents", contents);

    if (newFiles) {
      for (let i = 0; i < newFiles.length; i++) {
        formData.append("files", newFiles[i]); //파일 을 몇개추가할지몰라서
      }
    }

    setSubmitting(true); //(전송누르고)전송버튼을 비활성화

    try {
      if (isEditMode && boardId) {
        await updateBoard(Number(boardId), formData);
        alert("게시글이 수정되었습니다.");
        navigate(`/board/${boardId}?pageNum=${pageNum}&amount=${amount}`);
      } else {
        await createBoard(formData);
        alert("게시글이 등록되었습니다.");
        navigate("/board");
      }
    } catch (err: any) {
      alert(err.response?.data?.message || "게시글 저장에 실패했습니다.");
    } finally {
      setSubmitting(false);
    }
  };

  if (pageLoading) {
    return <div className="loading-box">권한 및 게시글 확인중...</div>;
  }

  return (
    <div>
      {/* 제목이 상황에 따라바뀜 */}
      <h2>{isEditMode ? "게시글 수정" : "새 게시글 작성"}</h2>
      <form className="board-form" onSubmit={handleSubmit}>
        <div className="board-form-field">
          <label className="board-form-label">제목</label>
          <input
            className="board-form-input"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            placeholder="제목을 입력해주세요"
          />
        </div>

        <div className="board-form-field">
          <label className="board-form-label">내용</label>
          <textarea
            className="board-form-textarea"
            value={contents}
            onChange={(e) => setContents(e.target.value)}
            required
            placeholder="내용을 입력해 주세요."
            rows={12}
          />
        </div>

        {isEditMode && existingFiles.length > 0 && (
          <div className="detail-file-box">
            <strong className="detail-file-title">기존 첨부 파일</strong>
            <ul className="detail-file-list">
              {existingFiles.map((file) => (
                <li key={file.fileIdx} className="form-file-item">
                  <span>{file.originalFileName}</span>
                  <button
                    className="form-file-delete-btn"
                    type="button"
                    onClick={() => handleDeleteExistingFile(file.fileIdx)}
                  >
                    삭제
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="board-form-field">
          <label>
            {isEditMode
              ? "첨부파일 추가(다중 선택 가능)"
              : "첨부파일 (다중 선택가능)"}
          </label>
          <input
            type="file"
            multiple
            onChange={(e) => setNewFiles(e.target.files)}
          />
        </div>

        <div className="btn-group">
          <button
            className="btn-primary"
            type="button"
            onClick={() => navigate(-1)}
          >
            취소
          </button>

          <button>
            {submitting ? "저장중..." : isEditMode ? "수정완료" : "등록하기"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default BoardForm;
