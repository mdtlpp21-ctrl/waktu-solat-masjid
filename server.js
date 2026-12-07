
const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = process.env.PORT || 3000;

const server = http.createServer(async (req, res) => {

  // Sambungan API waktu solat
  if (req.url === "/api/waktu") {
    try {
      const response = await fetch(
        "https://solat.my/api/daily/PNG01"
      );

      if (!response.ok) {
        throw new Error("API gagal: " + response.status);
      }

      const data = await response.json();

      res.writeHead(200, {
        "Content-Type": "application/json; charset=utf-8",
        "Access-Control-Allow-Origin": "*"
      });

      res.end(JSON.stringify(data));

    } catch (error) {
      res.writeHead(500, {
        "Content-Type": "application/json"
      });

      res.end(JSON.stringify({
        error: error.message
      }));
    }

    return;
  }

  // Paparkan aplikasi waktu solat
  if (req.url === "/" || req.url === "/index.html") {
    fs.readFile(path.join(__dirname, "index.html"), (err, content) => {
      if (err) {
        res.writeHead(500);
        res.end("Gagal membuka aplikasi");
        return;
      }

      res.writeHead(200, {
        "Content-Type": "text/html; charset=utf-8"
      });

      res.end(content);
    });

    return;
  }

const namaFail = decodeURIComponent(req.url.slice(1));

const jenisFail = {
  "logo mssah.png": "image/png",
  "gambar terapung.jpg": "image/jpeg"
};

if (jenisFail[namaFail]) {
  fs.readFile(path.join(__dirname, namaFail), (err, data) => {
    if (err) {
      res.writeHead(404);
      res.end("Gambar tidak dijumpai");
      return;
    }

    res.writeHead(200, {
      "Content-Type": jenisFail[namaFail]
    });
    res.end(data);
  });
} else {
  res.writeHead(404);
  res.end("Not Found");
}
});

server.listen(PORT, "0.0.0.0", () => {
  console.log("Aplikasi Waktu Solat Masjid sedang berjalan!");
  console.log("Port: " + PORT);
});
