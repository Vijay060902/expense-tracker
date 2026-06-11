import { useState } from "react";
import { login, register } from "./api";

function Login({ onLogin }) {
  const [isRegister, setIsRegister] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      await register(form);

      alert("Registration Successful");

      setIsRegister(false);

      setForm({
        name: "",
        email: "",
        password: "",
      });
    } catch (error) {
      alert("Registration Failed");
      console.error(error);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await login({
        email: form.email,
        password: form.password,
      });

      localStorage.setItem(
        "userId",
        response.userId
      );

      localStorage.setItem(
        "userName",
        response.name
      );

      onLogin();
    } catch (error) {
      alert("Invalid Credentials");
      console.error(error);
    }
  };

  return (
    <div className="login-container">

      <div className="login-card">

        <h1>
          Expense Tracker
        </h1>

        <h3>
          {isRegister
            ? "Create Account"
            : "Login"}
        </h3>

        <form
          onSubmit={
            isRegister
              ? handleRegister
              : handleLogin
          }
        >

          {isRegister && (
            <input
              type="text"
              placeholder="Full Name"
              value={form.name}
              onChange={(e) =>
                setForm({
                  ...form,
                  name: e.target.value,
                })
              }
            />
          )}

          <input
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={(e) =>
              setForm({
                ...form,
                email: e.target.value,
              })
            }
          />

          <input
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={(e) =>
              setForm({
                ...form,
                password: e.target.value,
              })
            }
          />

          <button
            className="auth-btn"
            type="submit"
          >
            {isRegister
              ? "Register"
              : "Login"}
          </button>

        </form>

        <p className="switch-auth">

          {isRegister
            ? "Already have an account?"
            : "Don't have an account?"}

          <span
            onClick={() =>
              setIsRegister(!isRegister)
            }
          >
            {isRegister
              ? " Login"
              : " Register"}
          </span>

        </p>

      </div>

    </div>
  );
}

export default Login;