import "dotenv/config";
import app from "./app.js";
import { connectDatabase }
  from "./config/database.js";

// Secret yoksa sunucu açılmasın (yedek değer yok)
if (!process.env.JWT_SECRET) {
  console.error("JWT_SECRET tanımlı değil");
  process.exit(1);
}

// CORS adresi yoksa cors her siteye izin verir; sunucu açılmasın
if (!process.env.CORS_ORIGIN) {
  console.error("CORS_ORIGIN tanımlı değil");
  process.exit(1);
}

const PORT = process.env.PORT || 3000;
try {
  await connectDatabase();
  app.listen(PORT, () =>
    console.log(`API: http://localhost:${PORT}`));
} catch (err) {
  console.error(`Bağlanılamadı: ${err.message}`);
  process.exit(1);
}
