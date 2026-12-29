import React, { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { fetchBoardList } from "../../api/communityApi";
import { useAuth } from "../../context/AuthContext";
import type { BoardDto, PageResponse } from "../../types/Community";
import "./Board.css";

const BoardList: React.FC = () => {
  const [list, setList] = useState<BoardDto[]>([]);
  const [pageMaker, setPageMaker] = useState<PageResponse | null>(null);
  const [loading, setLoading] = useState(true);

  const [searchParams, setSearchParams] = useSearchParams();
  const { isAuthenticated } = useAuth();

  const pageNum = Number(searchParams.get("pageNum")) || 1; //파라미터 2개
  const amount = Number(searchParams.get("amount")) || 10;

  useEffect(() => {
    let isMounted = true; //컴포넌트가 마운트되어 있는지 확인하는 플래그
    setLoading(true);

    fetchBoardList(pageNum, amount)
      .then((data) => {
        if (!isMounted) {
          //isMounted -> 표시 : 응답이오기전에 다른페이지로 이동할경우, 이미처리된페이지에 갈경우 체크하는것
          return; //컴포넌트가 언마운트된 경우, 상태 업데이트를 방지(false)
        }
        setList(data.list || []); //응답이 없으면 빈배열
        setPageMaker(data.pageMaker || null);
      })
      .catch((err) => {
        console.error("게시판 목록을 가져오는 중 오류가 발생했습니다.", err);
      })
      .finally(() => {
        if (isMounted) {
          setLoading(false); //로딩 상태 해제
        }
      });

    return () => {
      isMounted = false; //컴포넌트가 언마운트될 때 플래그를 false로 설정하여 상태 업데이트 방지
    };
  }, [pageNum, amount]);

  const handlePageChange = (targetPage: number) => {
    setSearchParams({
      pageNum: String(targetPage), //url에 파라미터가 변경될때 같이 변경되도록
      amount: String(amount),
    });
  };

  const pageNumbers: number[] = []; //페이지 번호를 담을 배열
  if (pageMaker && pageMaker.endPage > 0) {
    for (let i = pageMaker.startPage; i <= pageMaker.endPage; i++) {
      pageNumbers.push(i);
    }
  }

  return (
    <div>
      <div className="board-top-bar">
        <div>
          <h2 className="board-page-title">자유게시판</h2>
          {pageMaker && (
            <span className="board-total-count">
              총 {pageMaker.total}개의 게시물
            </span>
          )}
        </div>
        {isAuthenticated && (
          <Link to={"/board/write"} className="btn-primary">
            글쓰기
          </Link>
        )}
      </div>

      <table className="board-table">
        <thead>
          <tr>
            <th style={{ width: "10%" }}>번호</th>
            <th style={{ width: "40%" }}>제목</th>
            <th style={{ width: "15%" }}>작성자</th>
            <th style={{ width: "20%" }}>작성일</th>
            <th style={{ width: "15%" }}>조회수</th>
          </tr>
        </thead>
        <tbody>
          {loading ? (
            <tr>
              <td colSpan={5} className="board-empty-cell">
                게시판 목록을 불러오는 중입니다...
              </td>
            </tr>
          ) : list.length === 0 ? (
              <tr>
                <td colSpan={5} className="board-empty-cell">
                  등록된 게시글이 없습니다
                </td>
              </tr>
          ) : (
            list.map((board) => (
              <tr key={board.boardId}>
                <td>{board.boardId}</td>
                <td className="col-title">
                  <Link
                    to={`/board/${board.boardId}?pageNum=${pageNum}&amount=${amount}`}
                    className="board-title-link"
                  >
                    {board.title}
                  </Link>
                </td>
                <td>{board.creatorId}</td>
                <td className="col-date">{board.createdDatetime}</td>
                <td>{board.hitCnt}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      {pageMaker && pageMaker.total > 0 && (
        <div className="board-pagination">
          {pageMaker.prev && (
            <button
              onClick={() => handlePageChange(pageMaker.startPage - 1)}
              className="board-page-btn"
            >
              이전
            </button>
          )}

          {pageNumbers.map((num) => (
            <button
              key={num}
              onClick={() => handlePageChange(num)}
              className={`board-page-btn ${num === pageNum ? "active" : ""}`}
            >
              {num}
            </button>
          ))}

          {pageMaker.next && (
            <button
              onClick={() => handlePageChange(pageMaker.endPage + 1)}
              className="board-page-btn"
            >
              다음
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default BoardList;
