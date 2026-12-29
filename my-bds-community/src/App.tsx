import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import Layout from "./components/Layout";
import PrivateRoute from "./components/common/PrivateRoute";
import Login from "./page/member/Login";
import Join from "./page/member/Join";
import BoardList from "./page/board/BoardList";
import BoardDetail from "./page/board/BoardDetail";
import BoardForm from "./page/board/BoardForm";

const App = () => {
  //싸는이유: 로그인 정보를 확인하려고 안에넣어 인증환경을 적용
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Layout공통이여서 */}
          <Route path="/" element={<Layout />}>
            <Route index element={<Navigate to="/board" replace />} />

            <Route path="login" element={<Login />} />
            {/* 레이아웃이 싸고 있어서 url을 알아서 생성시켜줌 login이거 써도 ㄱㅊ*/}
            <Route path="join" element={<Join />} />
            <Route path="board" element={<BoardList />} />
            <Route path="board/:boardId" element={<BoardDetail />} />
            <Route element={<PrivateRoute />}>
              <Route path="board/write" element={<BoardForm />} />
              <Route path="board/edit/:boardId" element={<BoardForm />} />
            </Route>
            {/* 아웃렛이라는 태그: 중첩함*/}
          </Route>
        </Routes>
      </Router>
    </AuthProvider>
  );
};

export default App;
