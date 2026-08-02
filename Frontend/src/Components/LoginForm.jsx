import { Link, useNavigate } from "react-router-dom";
import "../Style/Auth.css";
import { useState } from "react";

function LoginForm() {
    const navigate = useNavigate();
    const [loginData, setLoginData] = useState({
        username: "",
        password: ""
    })

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            if (!loginData.username || !loginData.password) {
                alert("Please fill all fields");
                return;
            }

            let response = await fetch("http://localhost:3200/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(loginData)
            });

            response = await response.json();

            if (response.success) {
                localStorage.setItem("token", response.token);
                navigate("/");
            } else {
                alert(response.msg);
            }

        } catch (error) {
            console.log(error);
            alert("Something went wrong");
        }
    };


    return (
        <form className="auth-form" onSubmit={handleLogin}>

            <h2>Login</h2>

            <label>Username</label>
            <input
                type="text"
                placeholder="Enter username"
                value={loginData.username}
                onChange={(e) =>
                    setLoginData({
                        ...loginData,
                        username: e.target.value
                    })
                }
            />

            <label>Password</label>
            <input
                type="password"
                placeholder="Enter password"
                value={loginData.password}
                onChange={(e) =>
                    setLoginData({
                        ...loginData,
                        password: e.target.value
                    })
                }
            />

            <button type="submit">
                Login
            </button>

            <p>
                Don't have an account?
                <Link to="/signup"> Sign Up</Link>
            </p>

        </form>
    );
}

export default LoginForm;