/* TamanIlmu — pemuat data.
   Membaca data/manifest.json, menggabungkan semua file data per kategori
   (urutan di manifest = urutan tampil), lalu memuat js/app.js.
   Untuk menambah materi: buat file JSON baru di folder data/, daftarkan di manifest.json. */
(function () {
  "use strict";

  var KEYS = {
    kajian: "KAJIAN",
    doa: "DOA",
    dzikir: "DZIKIR",
    asma: "ASMA",
    renungan: "RENUNGAN",
    motivasi: "MOTIVASI",
    kuis: "KUIS",
    kisah: "KISAH"
  };

  /* Kolom wajib per kategori. Item yang kolomnya kurang dilewati dan dicatat di console. */
  var REQUIRED = {
    kajian: ["title", "cat", "p", "q", "a", "ref"],
    doa: ["cat", "title", "ar", "lat", "arti", "src"],
    dzikir: ["grp", "title", "ar", "arti", "target"],
    asma: ["ar", "lat", "arti"],
    renungan: ["t", "body", "ar", "arti", "ref"],
    motivasi: ["q", "tag"],
    kuis: ["k", "q", "o", "a"],
    kisah: ["id", "tipe", "nama", "ringkas", "bab"]
  };

  /* PWA: daftarkan service worker (hanya di https atau localhost) dan tangkap tombol "Pasang". */
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("sw.js").catch(function (e) { console.warn("[TamanIlmu] service worker gagal:", e); });
    });
  }
  window.addEventListener("beforeinstallprompt", function (e) {
    e.preventDefault();
    window.__installEvt = e;
    if (window.__onInstallReady) window.__onInstallReady();
  });
  window.addEventListener("appinstalled", function () {
    window.__installEvt = null;
    if (window.__onInstallReady) window.__onInstallReady();
  });

  function showError(msg) {
    var el = document.getElementById("p-home");
    if (!el) return;
    el.innerHTML =
      '<div class="card" style="border-color:var(--gold)"><h4>Data belum bisa dimuat</h4>' +
      '<p class="d" style="margin-top:8px">' + msg + "</p>" +
      '<p class="muted" style="margin-top:10px">Biasanya penyebabnya salah ketik di file JSON (koma, kutip, atau kurung) ' +
      "atau nama file di manifest.json tidak cocok. Buka console peramban untuk detailnya.</p></div>";
  }

  function getJSON(url) {
    return fetch(url, { cache: "no-store" }).then(function (r) {
      if (!r.ok) throw new Error(url + " tidak ditemukan (" + r.status + ")");
      return r.json().catch(function (e) {
        throw new Error("Isi " + url + " bukan JSON yang valid: " + e.message);
      });
    });
  }

  function clean(list, key, file) {
    if (!Array.isArray(list)) throw new Error(file + " harus berupa daftar [ ... ]");
    return list.filter(function (it, i) {
      var miss = REQUIRED[key].filter(function (f) {
        return it == null || it[f] === undefined || it[f] === null;
      });
      if (!miss.length && key === "kuis" && (!Array.isArray(it.o) || it.o.length < 2 || typeof it.a !== "number" || it.a >= it.o.length)) miss = ["o/a tidak valid"];
      if (!miss.length && key === "kisah" && (!Array.isArray(it.bab) || !it.bab.length)) miss = ["bab kosong"];
      if (miss.length) {
        console.warn("[TamanIlmu] " + file + " item #" + (i + 1) + " dilewati, kolom kurang: " + miss.join(", "));
        return false;
      }
      return true;
    });
  }

  getJSON("data/manifest.json")
    .then(function (m) {
      var v = encodeURIComponent(m.version || Date.now());
      var jobs = Object.keys(KEYS).map(function (k) {
        var files = m[k] || [];
        return Promise.all(
          files.map(function (f) {
            return getJSON(f + "?v=" + v).then(function (list) {
              return clean(list, k, f);
            });
          })
        ).then(function (parts) {
          return [].concat.apply([], parts);
        });
      });
      return Promise.all(jobs).then(function (res) {
        return { v: v, res: res };
      });
    })
    .then(function (o) {
      var names = Object.keys(KEYS);
      names.forEach(function (k, i) {
        window[KEYS[k]] = o.res[i];
      });
      /* kolom turunan */
      window.KAJIAN = window.KAJIAN.map(function (a) {
        var words = a.p.join(" ").split(" ").length;
        a.min = Math.max(2, Math.round(words / 110) + 1);
        return a;
      });
      window.ASMA = window.ASMA.map(function (a, i) {
        a.n = i + 1;
        return a;
      });
      /* kuis dikelompokkan per judul kajian */
      window.KUISMAP = {};
      (window.KUIS || []).forEach(function (q) {
        (window.KUISMAP[q.k] = window.KUISMAP[q.k] || []).push(q);
      });
      /* urutan penting: modul tambahan dulu, app.js terakhir */
      ["js/ibadah.js", "js/gambar.js", "js/kuis.js", "js/kisah.js", "js/app.js"].forEach(function (f) {
        var s = document.createElement("script");
        s.async = false;
        s.src = f + "?v=" + o.v;
        s.onerror = function () {
          if (f === "js/app.js") showError("File js/app.js tidak bisa dimuat.");
          else console.warn("[TamanIlmu] " + f + " tidak bisa dimuat");
        };
        document.body.appendChild(s);
      });
    })
    .catch(function (e) {
      console.error(e);
      showError(e.message);
    });
})();
