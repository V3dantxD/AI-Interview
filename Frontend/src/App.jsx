import { Routes, Route } from "react-router-dom";
import Navbar from "./features/auth/components/Navbar";
import Login from "./features/auth/pages/Login";
import Register from "./features/auth/pages/Register";
import { AuthProvider } from "./features/auth/auth.contex";
import Home from "./features/interview/pages/Home";
import Protected from "./features/auth/components/Protected";
import Interview from "./features/interview/pages/Interview";
import { InterviewProvider } from "./features/interview/interview.contex";

const App = () => {
  return (
    <AuthProvider>
      <InterviewProvider>
        <div className="h-screen bg-gray-950 text-white">
          <Navbar />
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route
              path="/"
              element={
                <Protected>
                  <Home />
                </Protected>
              }
            />
            {/* <Route
              path="/interview/:interviewId"
              element={
                <Protected>
                  <Interview />
                </Protected>
              }
            /> */}
            <Route path="/interview/:interviewId" element={<Interview />} />
          </Routes>
        </div>
      </InterviewProvider>
    </AuthProvider>
  );
};

export default App;
