import ApiForm from "./components/ApiForm";
import ApiResult from "./components/ApiResult";

function App() {
  return (
    <div className="container py-5">
      <h1 className="text-center text-primary mb-5">
         API Hunter
      </h1>

      <div className="row">
        <div className="col-md-6">
          <ApiForm />
        </div>

        <div className="col-md-6">
          <ApiResult />
        </div>
      </div>
    </div>
  );
}

export default App;