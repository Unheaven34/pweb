import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Input from './pages/Input';
import Tampilkan from './pages/Tampilkan';

function App() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<Input />} />
                <Route path="/tampilkan" element={<Tampilkan />} />
            </Routes>
        </Router>
    );
}

export default App;