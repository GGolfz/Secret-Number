import { useState } from "react";
import "./App.css";
import { HomePage } from "./pages/HomePage";
import { GuessNumberPage } from "./pages/GuessNumberPage";

function App() {
  const [page, setPage] = useState<number>(0);
  const [numberLength, setNumberLength] = useState<number>(4);
  const [allowDuplicate, setAllowDuplicate] = useState<boolean>(false);

  const handleSelectMode = (length: number, allowDuplicate: boolean) => {
    setNumberLength(length);
    setAllowDuplicate(allowDuplicate);
    setPage(1);
  };
  const renderPage = () => {
    switch (page) {
      case 0:
        return <HomePage selectMode={handleSelectMode} />;
      case 1:
        return <GuessNumberPage numberLength={numberLength} allowDuplicate={allowDuplicate} />;
    }
  };
  return (
    <div className="container">
      <h1 className="title">Secret Number</h1>
      <div className="page">{renderPage()}</div>
    </div>
  );
}

export default App;
