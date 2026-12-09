import { startTransition } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

// Menü öğeleri: map ile çizilir; giriş durumuna göre değişir
const common = [
  { to: "/", label: "Ana Sayfa" },
  { to: "/events", label: "Etkinlikler" },
];
const guestMenu = [
  { to: "/login", label: "Giriş" },
  { to: "/register", label: "Kayıt" },
];
const userMenu = [{ to: "/admin", label: "Yönetim" }];

function Navigation() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const menu = [...common, ...(user ? userMenu : guestMenu)];

  // Çıkış: token silinir, ana sayfaya dönülür
  // İkisi aynı anda işlensin; yoksa korumalı sayfa önce giriş sayfasına atar
  function handleLogout() {
    startTransition(() => {
      navigate("/");
      logout();
    });
  }

  return (
    <nav>
      {menu.map((item) => (
        // NavLink açık sayfaya kendisi aria-current="page" ekler
        <NavLink key={item.to} to={item.to} end={item.to === "/"}>
          {item.label}
        </NavLink>
      ))}
      {user && (
        <span className="oturum">
          <span className="kullanici-adi">{user.name}</span>
          <button type="button" className="cikis" onClick={handleLogout}>Çıkış</button>
        </span>
      )}
    </nav>
  );
}

export default Navigation;
