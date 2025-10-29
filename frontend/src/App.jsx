import {
  Home,
  Blogs,
  BlogPage,
  Profile,
  Admin,
  About,
  BlogWrite,
  Contact,
  Login,
  Register,
  Verify,
  NotFound,
} from "./pages";

import { Header, Footer, PrivateRoute, AdminRoute } from "./components";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";

function App() {
  return (
    <>
      <Router>
        <Header />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/verify" element={<Verify />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/about" element={<About />} />
          <Route path="/profile/me" element={<PrivateRoute />}>
            <Route path="/profile/me" element={<Profile />} />
          </Route>
          <Route path="/blogs" element={<Blogs />} />
          <Route path="/blogs/write" element={<PrivateRoute />}>
            <Route path="/blogs/write" element={<BlogWrite />} />
          </Route>
          <Route path="/blogs/:blogId" element={<BlogPage />} />
          <Route path="/admin" element={<AdminRoute />}>
            <Route path="/admin" element={<Admin />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>

        <Footer />
      </Router>
      <ToastContainer />
    </>
  );
}

export default App;
