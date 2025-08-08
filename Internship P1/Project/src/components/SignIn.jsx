import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import styled from "styled-components";

const Bg = styled.div`
  height: 100vh;
  width: 100%;
  background: transparent;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const Box = styled.div`
  background: rgba(30, 30, 30, 0.85);
  backdrop-filter: blur(10px);
  padding: 32px;
  border-radius: 12px;
  width: 320px;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.3);
`;

const Input = styled.input`
  width: 100%;
  padding: 12px;
  margin: 8px 0;
  background: #222;
  border: none;
  border-radius: 6px;
  color: #fff;
  outline: none;
`;

const Btn = styled.button`
  width: 100%;
  padding: 12px;
  background: #4caf50;
  color: #fff;
  border: none;
  border-radius: 6px;
  margin-top: 12px;
  cursor: pointer;
  font-weight: bold;
`;

const H2 = styled.h2`
  text-align: center;
  color: #fff;
`;

const SignIn = () => {
  const [e, setE] = useState("");
  const [p, setP] = useState("");
  const nav = useNavigate();

  const s = async () => {
    const r = await axios.post("http://localhost:4000/signin", {
      email: e,
      password: p,
    });
    if (r.data.msg === "notfound") {
      alert("User not found. Please register.");
      nav("/register");
    } else if (r.data.msg === "invalid") {
      alert("Invalid credentials.");
    } else if (r.data.msg === "success") {
      alert("Signed in!");
      localStorage.setItem("token", r.data.token);
      nav("/home");
    }
  };

  return (
    <Bg>
      <Box>
        <H2>Sign In</H2>
        <Input placeholder="Email" onChange={(e) => setE(e.target.value)} />
        <Input
          placeholder="Password"
          type="password"
          onChange={(e) => setP(e.target.value)}
        />
        <Btn onClick={s}>Sign In</Btn>
      </Box>
    </Bg>
  );
};

export default SignIn;
