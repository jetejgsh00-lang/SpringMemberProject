import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import DeptList from "./components/DeptList";
import DeptWrite from "./components/DeptWrite";
import DeptDetail from "./components/DeptDetail";
//
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<DeptList />} />
        <Route path="/dept/write" element={<DeptWrite />} />
        <Route path="/dept/:deptno" element={<DeptDetail />} />
      </Routes>
    </Router>
  );
}

// Router: 주소에 따라 화면을 바꿀 수 있도록 해주는 바깥 틀. 위에서는 BrowserRouter를 사용.
// Routes: 여러 Route 중 현재 주소에 맞는 경로를 찾아주는 역할.
// Route: 주소와 화면을 연결하는 설정. path는 주소, element는 보여줄 컴포넌트

export default App;
