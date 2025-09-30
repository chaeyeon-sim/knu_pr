import Header from "./components/Header";
import {Routes, Route} from "react-router-dom";
import "./App.css";
import {CounterContext} from "./CounterContext";
import {useState} from "react";
import HomePage from "./components/HomePage";

const Page =({title})=> <h2 style={{padding: "20px"}}>{title} 입니당</h2>

function App() {
  const [count, setCount] = useState(0);

  return (
    <CounterContext.Provider value={{count, setCount}}>
      <Header />
      <Routes>
        <Route path = "/" element={<HomePage />}/>
        <Route path = "/notice" element={<Page title="공지사항"></Page>}/>
        <Route path = "/manual" element={<Page title="매뉴얼"></Page>}/>
        <Route path = "/qna" element={<Page title="Q&A"></Page>}/>
        <Route path = "/program" element={<Page title="비교과과정"></Page>}/>
        <Route path = "/mypage" element={<Page title="마이페이지"></Page>}/>
      </Routes>
    </CounterContext.Provider>
  );
}

export default App;
