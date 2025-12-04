import { useState } from "react";
import { useAuth } from "../hooks/useAuth";
import { Input } from "../components/common/Input";
import { Button } from "../components/common/Button";
import { Link, useNavigate } from "react-router-dom";

const RegisterPage = () => {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await register({ email, password });
      navigate("/notes");
    } catch (err) {
      console.log(err);
      alert("Error al registrarse");
    }
  };

  return (
    <div className="max-w-md mx-auto mt-20 p-6 border rounded-md shadow">
      <h2 className="text-xl font-bold mb-4">Crear Cuenta</h2>

      <form onSubmit={handleSubmit}>
        <Input label="Email" value={email} onChange={setEmail} type="email" />
        <Input
          label="Contraseña"
          value={password}
          onChange={setPassword}
          type="password"
        />

        <Button type="submit" className="w-full mt-2">Registrarse</Button>

        <p className="mt-4 text-sm">
          ¿Ya tienes cuenta?{" "}
          <Link className="text-blue-600" to="/login">
            Iniciar Sesión
          </Link>
        </p>
      </form>
    </div>
  );
};

export default RegisterPage;
