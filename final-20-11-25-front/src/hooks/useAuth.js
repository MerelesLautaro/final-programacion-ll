import { useSelector, useDispatch } from "react-redux";
import { loginUser, registerUser } from "../store/auth/authThunks";
import { clearAuthError } from "../store/auth/authSlice";

export const useAuth = () => {
  const dispatch = useDispatch();
  const { user, token, loading, error } = useSelector((state) => state.auth);

  const login = (credentials) => dispatch(loginUser(credentials));
  const register = (data) => dispatch(registerUser(data));
  const clearError = () => dispatch(clearAuthError());

  return {
    user,
    token,
    loading,
    error,
    isAuthenticated: !!token,
    login,
    register,
    clearError,
  };
};
