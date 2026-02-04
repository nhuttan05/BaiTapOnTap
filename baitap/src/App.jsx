import HookReview from "./component/hooks/HookReview";
import ApiReview from "./component/workingapi/ApiReview";

function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>BÀI TẬP REVIEW</h1>
      <HookReview />
      <ApiReview />
    </div>
  );
}

export default App;