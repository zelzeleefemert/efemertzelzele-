document.addEventListener("DOMContentLoaded", function() {
    if (document.getElementById("sepet-listesi")) {
        sepetiListele();
    }
});

function sepeteEkle(ad, fiyat) {
    let sepet = JSON.parse(localStorage.getItem("ybs_sepet")) || [];
    sepet.push({ urunAd: ad, urunFiyat: fiyat });
    localStorage.setItem("ybs_sepet", JSON.stringify(sepet));
    alert(ad + " başarıyla sepetinize eklendi!");
}

function sepetiListele() {
    let sepet = JSON.parse(localStorage.getItem("ybs_sepet")) || [];
    let listeAlani = document.getElementById("sepet-listesi");
    let adetAlani = document.getElementById("toplam-adet");
    let fiyatAlani = document.getElementById("toplam-fiyat");
    
    listeAlani.innerHTML = "";
    let toplamTutar = 0;
    
    if (sepet.length === 0) {
        listeAlani.innerHTML = "<p>Sepetinizde henüz bir araç bulunmamaktadır.</p>";
    } else {
        sepet.forEach((item, index) => {
            toplamTutar += item.urunFiyat;
            listeAlani.innerHTML += `
                <div class="cart-item">
                    <div>
                        <h4>${item.urunAd}</h4>
                        <p>${item.urunFiyat.toLocaleString('tr-TR')} TL</p>
                    </div>
                    <button class="btn-remove" onclick="sepettenSil(${index})">Kaldır</button>
                </div>
            `;
        });
    }
    
    adetAlani.innerText = sepet.length;
    fiyatAlani.innerText = toplamTutar.toLocaleString('tr-TR') + " TL";
}

function sepettenSil(index) {
    let sepet = JSON.parse(localStorage.getItem("ybs_sepet")) || [];
    sepet.splice(index, 1);
    localStorage.setItem("ybs_sepet", JSON.stringify(sepet));
    sepetiListele();
}

function sepetiTemizle() {
    localStorage.removeItem("ybs_sepet");
    sepetiListele();
}

function sepetiOnayla() {
    let sepet = JSON.parse(localStorage.getItem("ybs_sepet")) || [];
    if(sepet.length === 0) {
        alert("Sepetiniz boş!");
    } else {
        alert("Satın alma/Teklif talebiniz başarıyla iletildi. Satış danışmanlarımız en kısa sürede sizi arayacaktır.");
        sepetiTemizle();
    }
}

function formKontrol(event) {
    event.preventDefault();
    let adSoyad = document.getElementById("adsoyad").value;
    alert("Teşekkürler Sayın " + adSoyad + ", mesajınız başarıyla sisteme düşmüştür.");
    document.getElementById("contact-form").reset();
}