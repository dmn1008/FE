import React, { Fragment } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { routes } from './routes';
import HeaderComponent from './components/HeaderComponent/HeaderComponent';
import DefaultComponent from './components/DefaultComponent/DefaultComponent';
import Footer from './components/Footer/Footer';


function App() {
  return (
    <Router>
      <Routes>
        {routes.map((route,) => {
          const Page = route.page;
          const Layout = route.ishowHeader ? DefaultComponent : Fragment;
          return (
            <Route
              key={route.path}
              path={route.path}
              element={
                <Layout>
                  <Page />
                </Layout>

              }
            />
          );
        })}
      </Routes>
    </Router>

  );
}

export default App;   