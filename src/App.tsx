// import React, { useEffect, useState } from "react";
// import "./App.css";
// import Todo from "./component/todo";
// import Register from "./component/Register";
// import Login from "./component/Login";

// function App() {
//   const [isRegistered, setIsRegistered] = useState(false);
//   const [token, setToken] = useState<string | null>(localStorage.getItem("token"));

//   useEffect(() => {
//     const checkExpiry = () => {
//       const expiry = localStorage.getItem("expiry");
//       if (expiry && Date.now() > parseInt(expiry)) {
//         handleLogout(); // auto logout if expired
//       }
//     };

//     const interval = setInterval(checkExpiry, 1000 * 60); // check every minute
//     return () => clearInterval(interval);
//   }, []);

//   const handleLogout = () => {
//     localStorage.removeItem("token");
//     localStorage.removeItem("expiry");
//     setToken(null);
//     setIsRegistered(true); // After logout, show login page
//   };

//   return (
//     <div className="App">
//       {/* Header */}
//       <header style={{ padding: "10px", backgroundColor: "#0077b6", color: "white", textAlign: "center" }}>
//         <h1>My Todo App</h1>
//       </header>

//       {/* Main Content */}
//       <main style={{ minHeight: "80vh", padding: "20px" }}>
//         {!token ? (
//           !isRegistered ? (
//             <Register onRegisterSuccess={() => setIsRegistered(true)} />
//           ) : (
//             <Login onLoginSuccess={(tok) => setToken(tok)} />
//           )
//         ) : (
//           <>
//             <button style={{ float: "right" }} onClick={handleLogout}>
//               Logout
//             </button>
//             <Todo />
//           </>
//         )}
//       </main>

//       {/* Footer */}
//       <footer style={{ padding: "10px", backgroundColor: "#0077b6", color: "white", textAlign: "center" }}>
//         <p>&copy; {new Date().getFullYear()} My Todo App. All rights reserved.</p>
//       </footer>
//     </div>
//   );
// }

// export default App;
//@ts-nocheck

import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate, Link, useNavigate } from "react-router-dom";
import "./App.css";
import Todo from "./component/todo";
import Register from "./component/Register";
import Login from "./component/Login";

function App() {
  const [token, setToken] = useState<string | null>(localStorage.getItem("token"));

  useEffect(() => {
    const checkExpiry = () => {
      const expiry = localStorage.getItem("expiry");
      if (expiry && Date.now() > parseInt(expiry)) {
        handleLogout(); // auto logout if expired
      }
    };

    const interval = setInterval(checkExpiry, 1000 * 60); // check every minute
    return () => clearInterval(interval);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("expiry");
    setToken(null);
  };

  return (
    <Router>
      <div className="App">
        {/* Header */}
        <header
          style={{
            padding: "10px",
            backgroundColor: "#0077b6",
            color: "white",
            textAlign: "center",
          }}
        >
          <h1>My Todo App</h1>
          {!token && (
            <nav style={{ marginTop: "10px" }}>
              <Link to="/register" style={{ margin: "0 10px", color: "white" }}>
                Register
              </Link>
              <Link to="/login" style={{ margin: "0 10px", color: "white" }}>
                Login
              </Link>
            </nav>
          )}
        </header>

        {/* Main Content */}
        <main style={{ minHeight: "80vh", padding: "20px" }}>
          <Routes>
            {/* Default route → Register page */}
            <Route
              path="/"
              element={<Navigate to="/register" replace />}
            />

            {/* Register */}
            <Route
              path="/register"
              element={<Register onRegisterSuccess={() => (window.location.href = "/login")} />}
            />

            {/* Login */}
            <Route
              path="/login"
              element={
                token ? (
                  <Navigate to="/todo" replace />
                ) : (
                  <Login onLoginSuccess={(tok) => setToken(tok)} />
                )
              }
            />

            {/* Todo (Protected Route) */}
            <Route
              path="/todo"
              element={
                token ? (
                  <>
                    <button
                      style={{ float: "right" }}
                      onClick={handleLogout}
                    >
                      Logout
                    </button>
                    <Todo />
                  </>
                ) : (
                  <Navigate to="/login" replace />
                )
              }
            />

            {/* Catch-all → redirect to register */}
            <Route path="*" element={<Navigate to="/register" replace />} />
          </Routes>
        </main>

        {/* Footer */}
        <footer
          style={{
            padding: "10px",
            backgroundColor: "#0077b6",
            color: "white",
            textAlign: "center",
          }}
        >
          <p>&copy; {new Date().getFullYear()} My Todo App. All rights reserved.</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
