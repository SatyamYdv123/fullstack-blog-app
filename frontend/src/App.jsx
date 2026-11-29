import { Route, Routes } from 'react-router-dom';
import AuthForm from './pages/AuthForm';
import Navbar from './components/Navbar';
import HomePage from './components/HomePage';
import AddBlog from './pages/AddBlog';
import BlogPage from './pages/BlogPage';

function App() {
  return (
    <div className="min-h-screen">
      <Routes>
        <Route path="/" element={<Navbar />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/signup" element={<AuthForm type={"signup"} />} />
          <Route path="/signin" element={<AuthForm type={"signin"} />} />
          <Route path="/add-blog" element={<AddBlog />} />
          <Route path="/blog/:id" element={<BlogPage />} />
          <Route path="/edit/:id" element={<AddBlog />} />
        </Route>

      </Routes>
    </div>
  );
}

export default App;