import React, { useEffect, useState } from "react";
import {
  Link,
  useNavigate,
  useParams,
  useSearchParams,
} from "react-router-dom";
import { deleteBoard, fetchBoardDetail } from "../../api/communityApi";
import { useAuth } from "../../context/AuthContext";
import type { BoardDto } from "../../types/Community";
import "./Board.css";

const BoardDetail: React.FC = () => {
  const { boardId } = useParams<{ boardId: string }>();
  const [searchParams] = useSearchParams(); //페이지에 관한 정보를 읽어옴
  const [board, setBoard] = useState<BoardDto | null>(null);
  const [loading, setLoading] = useState(true); //불러오기

  const { userId } = useAuth(); //사용자의 인증
  const navigate = useNavigate();

  const pageNum = searchParams.get("pageNum") || "1";
  const amount = searchParams.get("amount") || "10";

  useEffect(() => {
    if (!boardId) return;

    fetchBoardDetail(Number(boardId))
      .then((data) => setBoard(data)) //then 은 정상일때(트라이 케치)
      .catch(() => {
        alert("존재하지 않거나 삭제된 게시글입니다.");
        navigate("/board", { replace: true }); //replace : 되돌아가기 못하게함
      })
      .finally(() => setLoading(false)); //정상 실행됨
  }, [boardId, navigate]); //상세 게시글이니까 (의존성배열값)기준 초깃값이 계속바뀜[boardId, navigate]

  const handleDelete = async () => {
    if (!board) return; //값이 없을경우
    //동기는 약속된거//약속되지않는것 비동기(서버한테 보내기전에 처리한다는 뜻)
    if (!window.confirm("정말 이 게시글을 삭제 하시겠습니까?")) return; //(취소 처리할때)

    try {
      //통신할때 기다려야하니까
      await deleteBoard(board.boardId);
      alert("게시글이 삭제되었습니다.");
      navigate(`/board?pageNum=${pageNum}&amount=${amount}`); //어떤 페이지에서 삭제되었는지
    } catch (err: any) {
      alert(
        err.response?.data?.message ||
          "삭제 권한이 없거나 처리 중 오류가 발생했습니다.",
      );
    }
  };

  if (loading) {
    return <div className="loading-box">로딩중...</div>;
  }

  if (!board) return null; //

  const isAuthor = Boolean(userId && userId === board.creatorId); //로그인사용자와 글쓴이가 같은지 비교

  const resolveFileUrl = (storedPath: string) => {
    if (storedPath.startsWith("http")) return storedPath;
    const normalized = storedPath.replace(/\\/g, "/"); //(//)를 /로바꿔주는
    //(\\: 웹경로)(\:폴더 경로 )
    return normalized.replace(/^C:\/upload/i, "/upload");
  }; //서버에 지정된 파일경로(storedPath)-> 경로가 http 이면 이데로 반환해라

  return (
    <div>
      <div className="detail-header">
        <h2 className="detail-title">{board.title}</h2>
        <div className="detail-meta">
          <span>
            작성자: <strong>{board.creatorId}</strong>
          </span>
          <span>
            작성일: {board.createdDatetime} &nbsp;|&nbsp; 조회수: {board.hitCnt}
          </span>
        </div>
      </div>

      <div className="detail-content">{board.contents}</div>

      {board.fileList && board.fileList.length > 0 && (
        <div className="detail-file-box">
          <strong className="detail-file-title">
            첨부 파일 ({board.fileList.length})
          </strong>
          <ul className="detail-file-list">
            {board.fileList.map((file) => (
              <li key={file.fileIdx} className="detail-file-item">
                <a
                  href={resolveFileUrl(file.storedFilePath)}
                  download={file.originalFileName}
                  target="_blank"
                  rel="noreferrer"
                  className="detail-file-link"
                >
                  {file.originalFileName}{" "}
                  <span className="detail-file-size">
                    ({file.fileSize} KB)
                  </span>{" "}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
      <div className="detail-footer">
        <Link
          to={`/board?pageNum=${pageNum}&amount=${amount}`}
          className="btn-secondary"
        >
          목록으로
        </Link>
        {isAuthor && (
          <div className="btn-group">
            <Link
              to={`/board/edit/${board.boardId}?pageNum=${pageNum}&amount=${amount}`}
              className="btn-edit"
            >
              수정
            </Link>
            <button onClick={handleDelete} className="btn-delete">
              삭제
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default BoardDetail;
