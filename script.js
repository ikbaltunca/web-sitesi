document.addEventListener("DOMContentLoaded", function () {

  
  const mevcutSayfa = window.location.pathname.split("/").pop();
  const menuLinkleri = document.querySelectorAll("nav a");

  menuLinkleri.forEach(function (link) {
    const linkHedefi = link.getAttribute("href");

    if (linkHedefi === mevcutSayfa || (mevcutSayfa === "" && linkHedefi === "index.html")) {
      link.style.color = "#f5c400";
      link.style.fontWeight = "bold";
      link.style.borderBottom = "2px solid #f5c400";
    }
  });

  
  const durumKutusu = document.getElementById("durum-bilgisi");

  if (durumKutusu) {
    const simdi = new Date();
    const gun = simdi.getDay();
    const saat = simdi.getHours();
    const dakika = simdi.getMinutes();
    const toplamZaman = saat * 100 + dakika;

    let acikMi = false;

    if (gun >= 1 && gun <= 5) {
      if (toplamZaman >= 830 && toplamZaman < 1800) {
        acikMi = true;
      }
    } else if (gun === 6) {
      if (toplamZaman >= 900 && toplamZaman < 1400) {
        acikMi = true;
      }
    }

    if (acikMi) {
      durumKutusu.textContent = "🟢 Şu an açığız (Mesai saatleri içindeyiz)";
      durumKutusu.style.color = "green";
    } else {
      durumKutusu.textContent = "🔴 Şu an kapalıyız";
      durumKutusu.style.color = "red";
    }
  }

  
  const kopyalaButonlari = document.querySelectorAll(".kopyala-btn");

  kopyalaButonlari.forEach(function (buton) {
    buton.addEventListener("click", function () {
      const kopyalanacakMetin = buton.getAttribute("data-kopyala");
      navigator.clipboard.writeText(kopyalanacakMetin);

      const eskiYazi = buton.textContent;
      buton.textContent = "Kopyalandı! ✓";
      buton.style.backgroundColor = "#28a745";
      buton.style.color = "#ffffff";

      setTimeout(function () {
        buton.textContent = eskiYazi;
        buton.style.backgroundColor = "";
        buton.style.color = "";
      }, 2000);
    });
  });

  
  const pencere = document.getElementById("detay-penceresi");

  if (pencere) {
    const kartlar = document.querySelectorAll(".kart");
    const pencereBaslik = document.getElementById("pencere-baslik");
    const pencereMetin = document.getElementById("pencere-metin");
    const kapatButonu = document.getElementById("pencere-kapat");

    kartlar.forEach(function (kart) {
      kart.addEventListener("click", function () {
        const baslik = kart.querySelector("h3").textContent;
        const detay = kart.getAttribute("data-detay");

        pencereBaslik.textContent = baslik;
        pencereMetin.textContent = detay;
        pencere.style.display = "flex";
      });
    });

    kapatButonu.addEventListener("click", function () {
      pencere.style.display = "none";
    });

    pencere.addEventListener("click", function (olay) {
      if (olay.target === pencere) {
        pencere.style.display = "none";
      }
    });
  }

}); 


  const teklifFormu = document.getElementById("teklif-formu");

  if (teklifFormu) {
    teklifFormu.addEventListener("submit", function (olay) {
      
      olay.preventDefault();

      const ad = document.getElementById("ad-soyad").value.trim();
      const eposta = document.getElementById("eposta").value.trim();
      const mesaj = document.getElementById("mesaj").value.trim();
      const sonucYazisi = document.getElementById("form-sonuc");

      
      if (ad === "" || eposta === "" || mesaj === "") {
        sonucYazisi.textContent = "⚠️ Lütfen tüm alanları doldurun!";
        sonucYazisi.style.color = "red";
      } 
     
      else if (!eposta.includes("@")) {
        sonucYazisi.textContent = "⚠️ Lütfen geçerli bir e-posta adresi girin!";
        sonucYazisi.style.color = "red";
      } 
     
      else {
        sonucYazisi.textContent = "✅ Talebiniz alındı, en kısa sürede dönüş yapacağız.";
        sonucYazisi.style.color = "green";
        teklifFormu.reset();
      }
    });
  }