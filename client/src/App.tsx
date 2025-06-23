import ModifiedChessBoard from "./chessboard";
const App = () => {
  return (
    <div className="h-screen bg-gray-200 flex">
      <div className="outline outline-black grow-1 ">Game modes</div>
      <div className="grow-4 flex justify-center items-center h-screen">
        <div>
          <h1>Chess Game</h1>
          <ModifiedChessBoard boardWidth={500} />
        </div>
      </div>
    </div>
  );
};

export default App;
