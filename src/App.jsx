import {
  BrowserRouter,
  Routes,
  Route,
  Link,
} from "react-router-dom";

import {
  lazy,
  Suspense,
} from "react";

import Home from "./pages/Home";
import Loading from "./components/Loading";


/*
  Lazy loaded pages
*/

const Dashboard = lazy(
  () => import("./pages/Dashboard")
);

const Reports = lazy(
  () => import("./pages/Reports")
);

const Analytics = lazy(
  () => import("./pages/Analytics")
);

const Settings = lazy(
  () => import("./pages/Settings")
);


function App() {

  return (
    <BrowserRouter>

      <nav className="navbar">

        <h2>Lazy Loading App</h2>

        <div className="nav-links">

          <Link to="/">
            Home
          </Link>

          <Link to="/dashboard">
            Dashboard
          </Link>

          <Link to="/reports">
            Reports
          </Link>

          <Link to="/analytics">
            Analytics
          </Link>

          <Link to="/settings">
            Settings
          </Link>

        </div>

      </nav>


      <main>

        <Routes>

          {/* Normal route */}

          <Route
            path="/"
            element={<Home />}
          />


          {/* Lazy routes */}

          <Route
            path="/dashboard"
            element={
              <Suspense fallback={<Loading />}>

                <Dashboard />

              </Suspense>
            }
          />


          <Route
            path="/reports"
            element={
              <Suspense fallback={<Loading />}>

                <Reports />

              </Suspense>
            }
          />


          <Route
            path="/analytics"
            element={
              <Suspense fallback={<Loading />}>

                <Analytics />

              </Suspense>
            }
          />


          <Route
            path="/settings"
            element={
              <Suspense fallback={<Loading />}>

                <Settings />

              </Suspense>
            }
          />


          {/* 404 */}

          <Route
            path="*"
            element={
              <div className="page">

                <h1>
                  404
                </h1>

                <p>
                  Page Not Found
                </p>

                <Link to="/">
                  Go Home
                </Link>

              </div>
            }
          />

        </Routes>

      </main>

    </BrowserRouter>
  );
}

export default App;