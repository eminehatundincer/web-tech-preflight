import { useRef, useState } from "react";
import type { FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getErrorMessage, getStatus } from "../api/client";

// Alan kontrolleri vizedeki gibi; geçerse API'ye giriş isteği gider
function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const locked = useRef(false); // anında kilit: hızlı ikinci tıklama da geçmesin
  const { login } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (locked.current) return; // çift gönderim yok
    const found: { email?: string; password?: string } = {};
    if (!email.includes("@")) found.email = "Geçerli bir e-posta girin.";
    if (password.length < 6) found.password = "Şifre en az 6 karakter olmalı.";
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    locked.current = true;
    setSubmitting(true); // düğme kilitlenir
    setFormError("");
    try {
      await login(email, password);
      navigate("/admin");
    } catch (err) {
      // 401: hangisinin yanlış olduğu söylenmez
      setFormError(getStatus(err) === 401 ? "E-posta ya da şifre hatalı." : getErrorMessage(err));
      locked.current = false;
      setSubmitting(false);
    }
  }

  return (
    <>
      {formError && <p className="hata-kutusu" role="alert">{formError}</p>}

      <form className="form" noValidate onSubmit={handleSubmit}>
        <p>
          <label htmlFor="email">E-posta</label>
          <input type="email" id="email" name="email"
            value={email} onChange={(e) => setEmail(e.target.value)}
            aria-invalid={errors.email ? true : undefined} />
          <span className="hata-metni">{errors.email}</span>
        </p>

        <p>
          <label htmlFor="password">Şifre</label>
          <input type="password" id="password" name="password"
            value={password} onChange={(e) => setPassword(e.target.value)}
            aria-invalid={errors.password ? true : undefined} />
          <span className="hata-metni">{errors.password}</span>
        </p>

        <p>
          <button type="submit" disabled={submitting}>{submitting ? "Giriş yapılıyor…" : "Giriş yap"}</button>
        </p>
      </form>

      <p>
        <Link to="/forgot-password">Şifremi unuttum</Link>{" "}
        <Link to="/register">Hesabın yok mu? Kayıt ol</Link>
      </p>
    </>
  );
}

export default LoginPage;
