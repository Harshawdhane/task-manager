import { Link, useNavigate } from "react-router-dom";
import "../Style/Auth.css";
import { useState } from "react";

console.log("SignupForm Loaded");

function SignupForm() {
    const navigate = useNavigate();
    const [userData, setUserData] = useState({
        username: "",
        email: "",
        password: ""
    })

    const handleSignup = async (e) => {
        console.log("Signup button clicked");
        e.preventDefault();

        if (!userData.username || !userData.email || !userData.password) {
            alert("Please fill all fields");
            return;
        }

        let response = await fetch("http://localhost:3200/signup", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(userData)
        });

        response = await response.json();

        console.log(response);

        if (response.success) {
            navigate("/login");
        } else {
            alert(response.msg);
        }
    };

    return (




        <form className="auth-form" onSubmit={handleSignup}>

            <h2>Create Account</h2>

            <label>Username</label>
            <input
                type="text"
                placeholder="Enter username"
                value={userData.username}
                onChange={(e) => setUserData({
                    ...userData, username: e.target.value
                })}
            />

            <label>Email</label>
            <input
                type="email"
                placeholder="Enter email"
                value={userData.email}
                onChange={(e) =>
                    setUserData({
                        ...userData,
                        email: e.target.value
                    })
                }
            />

            <label>Password</label>
            <input
                type="password"
                placeholder="Enter password"
                value={userData.password}
                onChange={(e) =>
                    setUserData({
                        ...userData,
                        password: e.target.value
                    })
                }
            />

            <button type="submit">
                Sign Up
            </button>

            <p>
                Already have an account?
                <Link to="/login"> Login</Link>
            </p>

        </form>
    );
}

export default SignupForm;