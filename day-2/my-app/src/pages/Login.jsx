import { useNavigate } from 'react-router-dom';

function Login() {
    const navigate = useNavigate();
    function handleLogin() {
        void navigate("/attendance");
    }

    return (
        <div>
            <h1>Student Login Page</h1>
            <button onClick={handleLogin}>Login</button>
        </div>
    );
}

export default Login;