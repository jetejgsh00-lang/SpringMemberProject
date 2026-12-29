export interface FileDto {
  fileIdx: number;
  boardId: number;
  originalFileName: string;
  storedFilePath: string;
  fileSize: number;
  creatorId: string;
}

export interface BoardDto {
  boardId: number;
  title: string;
  contents: string;
  hitCnt: number;
  createdDatetime: string;
  creatorId: string;
  updatedDatetime?: string;
  updaterId?: string;
  fileList?: FileDto[];
}

export interface MemberDto {
  userId: string;
  password: string;
  userName: string;
  role?: string;
}

export interface Criteria {
  pageNum: number;
  amount: number;
}

export interface PageResponse {
  startPage: number;
  endPage: number;
  total: number;
  prev: boolean;
  next: boolean;
  cri: Criteria;
}

//페이지정보
export interface BoardListResponse {
  //백엔드에서 가져옴
  list: BoardDto[];
  pageMaker: PageResponse;
}

//인증 확인용
export interface AuthStatusResponse {
  //is로 시작하면 블리언
  isAuthenticated: boolean;
  userId: string | null;
  role: string | null;
}
