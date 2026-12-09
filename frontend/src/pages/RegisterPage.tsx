import { useRef, useState } from "react";
import type { FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { register } from "../api/auth-service";
import { getErrorMessage, getStatus } from "../api/client";

interface RegisterErrors {
  name?: string;
  email?: string;
  password?: string;
  password2?: string;
}

// Alan kontrolleri vizedeki gibi; geçerse API'de kullanıcı oluşturulur
function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [password2, setPassword2] = useState("");
  const [errors, setErrors] = useState<RegisterErrors>({});
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const locked = useRef(false); // anında kilit: hızlı ikinci tıklama da geçmesin
  const { login } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (locked.current) return; // çift gönderim yok
    const found: RegisterErrors = {};
    if (name.trim().length < 3) found.name = "Ad soyad en az 3 karakter olmalı.";
    if (!email.includes("@")) found.email = "Geçerli bir e-posta girin.";
    if (password.length < 6) found.password = "Şifre en az 6 karakter olmalı.";
    if (password2 !== password) found.password2 = "Şifreler aynı değil.";
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    locked.current = true;
    setSubmitting(true); // düğme kilitlenir
    setFormError("");
    try {
      await register(name.trim(), email, password);
      await login(email, password); // aynı bilgilerle giriş
      navigate("/admin");
    } catch (err) {
      setFormError(getStatus(err) === 409 ? "Bu e-posta zaten kayıtlı." : getErrorMessage(err));
      locked.current = false;
      setSubmitting(false);
    }
  }

  return (
    <>
      {formError && <p className="hata-kutusu" role="alert">{formError}</p>}

      <form className="form" noValidate onSubmit={handleSubmit}>
        <p>
          <label htmlFor="name">Ad Soyad</label>
          <input type="text" id="name" name="name"
            value={name} onChange={(e) => setName(e.target.value)}
            aria-invalid={errors.name ? true : undefined} />
          <span className="hata-metni">{errors.name}</span>
        </p>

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
          <label htmlFor="password2">Şifre (tekrar)</label>
          <input type="password" id="password2" name="password2"
            value={password2} onChange={(e) => setPassword2(e.target.value)}
            aria-invalid={errors.password2 ? true : undefined} />
          <span className="hata-metni">{errors.password2}</span>
        </p>

        <p>
          <button type="submit" disabled={submitting}>{submitting ? "Kayıt yapılıyor…" : "Kayıt ol"}</button>
        </p>
      </form>

      <p>
        <Link to="/login">Zaten hesabın var mı? Giriş yap</Link>
      </p>
    </>
  );
}

export default RegisterPage;
