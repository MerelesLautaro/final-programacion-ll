import { useState } from "react";
import { useAuth } from "../hooks/useAuth";
import { Input } from "../components/common/Input";
import { Button } from "../components/common/Button";
import { Link, useNavigate } from "react-router-dom";

const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await login({ email, password });
      navigate("/notes");
    } catch (err) {
      console.log(err);
      alert("Credenciales inválidas");
    }
  };

  return (
    <div className="max-w-md mx-auto mt-20 p-6 border rounded-md shadow">
      <h2 className="text-xl font-bold mb-4">Iniciar Sesión</h2>

      <form onSubmit={handleSubmit}>
        <Input label="Email" value={email} onChange={setEmail} type="email" />
        <Input
          label="Contraseña"
          value={password}
          onChange={setPassword}
          type="password"
        />

        <Button type="submit" className="w-full mt-2">Ingresar</Button>

        <p className="mt-4 text-sm">
          ¿No tienes cuenta?{" "}
          <Link className="text-blue-600" to="/register">
            Registrarse
          </Link>
        </p>
      </form>
    </div>
  );
};

export default LoginPage;
