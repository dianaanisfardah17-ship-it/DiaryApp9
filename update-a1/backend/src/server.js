import "dotenv/config";
import express from "express";
import cors from "cors";
import mysql from "mysql2/promise";

const app = express();
app.use(cors());
app.use(express.json());

// Koneksi MySQL
const db = mysql.createPool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  dateStrings: true,
  charset: "utf8mb4",
});

// Validasi judul: minimal 3 karakter (spasi di awal/akhir tidak dihitung)
const MIN_TITLE = 3;
const titleValid = (title) => String(title ?? "").trim().length >= MIN_TITLE;

// Test server
app.get("/", (req, res) => {
  res.json({ message: "Diary API aktif" });
});

// READ semua diary, atau cari: GET /api/diaries?search=kata
app.get("/api/diaries", async (req, res) => {
  try {
    const search = String(req.query.search ?? "").trim();
    let rows;
    if (search) {
      const like = `%${search}%`;
      [rows] = await db.execute(
        `SELECT * FROM diaries
         WHERE title LIKE ? OR body LIKE ?
         ORDER BY id DESC`,
        [like, like]
      );
    } else {
      [rows] = await db.query("SELECT * FROM diaries ORDER BY id DESC");
    }
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Gagal mengambil data" });
  }
});

// READ satu diary
app.get("/api/diaries/:id", async (req, res) => {
  try {
    const [rows] = await db.execute("SELECT * FROM diaries WHERE id = ?", [
      req.params.id,
    ]);
    if (rows.length === 0) {
      return res.status(404).json({ message: "Diary tidak ditemukan" });
    }
    res.json(rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Gagal mengambil detail" });
  }
});

// CREATE
app.post("/api/diaries", async (req, res) => {
  try {
    const { title, diary_date, body, mood } = req.body;
    if (!title || !diary_date || !body) {
      return res.status(400).json({ message: "Data belum lengkap" });
    }
    if (!titleValid(title)) {
      return res
        .status(400)
        .json({ message: `Judul minimal ${MIN_TITLE} karakter` });
    }
    const [result] = await db.execute(
      `INSERT INTO diaries (title, diary_date, body, mood)
       VALUES (?, ?, ?, ?)`,
      [String(title).trim(), diary_date, body, mood || "😊"]
    );
    const [rows] = await db.execute("SELECT * FROM diaries WHERE id = ?", [
      result.insertId,
    ]);
    res.status(201).json(rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Gagal menambah diary" });
  }
});

// UPDATE (termasuk nilai liked untuk fitur Favorite)
app.put("/api/diaries/:id", async (req, res) => {
  try {
    const { title, diary_date, body, mood, liked } = req.body;
    if (!title || !diary_date || !body) {
      return res.status(400).json({ message: "Data belum lengkap" });
    }
    if (!titleValid(title)) {
      return res
        .status(400)
        .json({ message: `Judul minimal ${MIN_TITLE} karakter` });
    }

    // liked boleh dikirim true/false atau 1/0; jika tidak dikirim, nilai lama dipertahankan
    const likedValue =
      liked === undefined || liked === null
        ? null
        : liked === true || liked === 1 || liked === "1"
        ? 1
        : 0;

    await db.execute(
      `UPDATE diaries
       SET title = ?, diary_date = ?, body = ?, mood = ?,
           liked = COALESCE(?, liked)
       WHERE id = ?`,
      [
        String(title).trim(),
        diary_date,
        body,
        mood || "😊",
        likedValue,
        req.params.id,
      ]
    );
    const [rows] = await db.execute("SELECT * FROM diaries WHERE id = ?", [
      req.params.id,
    ]);
    if (rows.length === 0) {
      return res.status(404).json({ message: "Diary tidak ditemukan" });
    }
    res.json(rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Gagal mengubah diary" });
  }
});

// DELETE
app.delete("/api/diaries/:id", async (req, res) => {
  try {
    const [result] = await db.execute("DELETE FROM diaries WHERE id = ?", [
      req.params.id,
    ]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Diary tidak ditemukan" });
    }
    res.json({ message: "Diary berhasil dihapus" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Gagal menghapus diary" });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, "0.0.0.0", () => {
  console.log(`API berjalan di port ${PORT}`);
});
