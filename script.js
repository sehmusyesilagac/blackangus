
let authToken = null;        // Yeni ekle
let currentLanguage = 'tr';
let selectedTable = null;
let currentZone = 'indoor';
let basket = [];
let currentUser = null;
let userEmail = "";
let userName = "";
let mode = "login";
let currentCategory = "all";
let currentComboFilter = "all";
let currentSpecial = null;
let selectedRating = 0;
let editSelectedRating = 0;
let isAdmin = false;
let favorites = JSON.parse(localStorage.getItem('favorites')) || [];
let popularOrders = JSON.parse(localStorage.getItem('popularOrders')) || [];

// ===== TABLES =====
let tables = [
    { id: 1, number: 1, zone: 'indoor', status: 'free' },
    { id: 2, number: 2, zone: 'indoor', status: 'free' },
    { id: 3, number: 3, zone: 'indoor', status: 'free' },
    { id: 4, number: 4, zone: 'indoor', status: 'free' },
    { id: 5, number: 5, zone: 'indoor', status: 'free' },
    { id: 6, number: 6, zone: 'indoor', status: 'free' },
    { id: 7, number: 7, zone: 'indoor', status: 'free' },
    { id: 8, number: 8, zone: 'indoor', status: 'free' },
    { id: 9, number: 9, zone: 'indoor', status: 'free' },
    { id: 10, number: 10, zone: 'indoor', status: 'free' },
    { id: 11, number: 11, zone: 'indoor', status: 'free' },
    { id: 12, number: 12, zone: 'indoor', status: 'free' },
    { id: 13, number: 13, zone: 'outdoor', status: 'free' },
    { id: 14, number: 14, zone: 'outdoor', status: 'free' },
    { id: 15, number: 15, zone: 'outdoor', status: 'free' },
    { id: 16, number: 16, zone: 'outdoor', status: 'free' },
    { id: 17, number: 17, zone: 'outdoor', status: 'free' },
    { id: 18, number: 18, zone: 'outdoor', status: 'free' },
    { id: 19, number: 19, zone: 'outdoor', status: 'free' },
    { id: 20, number: 20, zone: 'private', status: 'free' },
    { id: 21, number: 21, zone: 'private', status: 'free' },
    { id: 22, number: 22, zone: 'private', status: 'free' },
    { id: 23, number: 23, zone: 'private', status: 'free' }
];

// ===== FOODS =====
const foods = [
    { name: 'Antrikot Izgara', price: 1450, category: 'izgara', categoryName: 'Izgara', categoryColor: '#8B0000', desc: '300g özel antrikot, sebzeler ile servis', img: 'resimler/antrikotizgara.jpg' },
    { name: 'Bonfile Izgara', price: 1650, category: 'izgara', categoryName: 'Izgara', categoryColor: '#8B0000', desc: '250g dana bonfile, trüf mantar soslu', img: 'resimler/bonfileizgara.jpg' },
    { name: 'New York Steak', price: 1950, category: 'izgara', categoryName: 'Izgara', categoryColor: '#8B0000', desc: '350g New York usulü biftek', img: 'resimler/newyorksteak.jpg' },
    { name: 'T-Bone Steak', price: 2200, category: 'izgara', categoryName: 'Izgara', categoryColor: '#8B0000', desc: '500g T-Bone steak, özel baharatlar', img: 'resimler/tbone.jpg' },
    { name: 'Rosto Izgara', price: 1850, category: 'izgara', categoryName: 'Izgara', categoryColor: '#8B0000', desc: '200g dana rosto, kekik soslu', img: 'resimler/rostoizgara1.jpg' },
    { name: 'Kuzu Pirzola', price: 1790, category: 'izgara', categoryName: 'Izgara', categoryColor: '#8B0000', desc: '6 adet kuzu pirzola, nane soslu', img: 'resimler/kuzupirzola.jpg' },
    { name: 'Dana Şinitzel', price: 1550, category: 'izgara', categoryName: 'Izgara', categoryColor: '#8B0000', desc: 'Pane dana eti, patates kızartması ile', img: 'resimler/danasinitzel.jpg' },
    { name: 'Dana Kürek', price: 1600, category: 'izgara', categoryName: 'Izgara', categoryColor: '#8B0000', desc: 'Özel marine edilmiş dana steak', img: 'resimler/danakürek.jpg' },
    { name: 'Çizik Izgara Köfte', price: 1000, category: 'izgara', categoryName: 'Izgara', categoryColor: '#8B0000', desc: '8 adet özel baharatlı köfte', img: 'resimler/köfte.jpg' },
    { name: 'Dana Kaburga', price: 2000, category: 'izgara', categoryName: 'Izgara', categoryColor: '#8B0000', desc: '600g dana kaburga, BBQ soslu', img: 'resimler/danakaburga.jpg' },
    { name: 'Adana Kebap', price: 590, category: 'kebap', categoryName: 'Kebap', categoryColor: '#CD5C5C', desc: 'El kıyması, közlenmiş biberli', img: 'resimler/akebap.jpg' },
    { name: 'Urfa Kebap', price: 590, category: 'kebap', categoryName: 'Kebap', categoryColor: '#CD5C5C', desc: 'Sade kebap, tereyağlı', img: 'resimler/ukebap.jpg' },
    { name: 'Beyti Kebap', price: 590, category: 'kebap', categoryName: 'Kebap', categoryColor: '#CD5C5C', desc: 'Yufkaya sarılı kıyma, yoğurtlu', img: 'resimler/beyti.jpg' },
    { name: 'Patlıcan Kebap', price: 450, category: 'kebap', categoryName: 'Kebap', categoryColor: '#CD5C5C', desc: 'Patlıcanlı, domates soslu', img: 'resimler/patlıcan.jpg' },
    { name: 'Testi Kebap', price: 890, category: 'kebap', categoryName: 'Kebap', categoryColor: '#CD5C5C', desc: 'Testide pişmiş sebzeli et', img: 'resimler/testi.jpg' },
    { name: 'İskender Kebap', price: 590, category: 'kebap', categoryName: 'Kebap', categoryColor: '#CD5C5C', desc: 'Döner üzeri yoğurt ve salçalı', img: 'resimler/isken.jpg' },
    { name: 'Tandır Kebap', price: 1000, category: 'kebap', categoryName: 'Kebap', categoryColor: '#CD5C5C', desc: 'Özel tandırda pişmiş kuzu eti', img: 'resimler/Tandir.jpg' },
    { name: 'Çökertme Kebap', price: 900, category: 'kebap', categoryName: 'Kebap', categoryColor: '#CD5C5C', desc: 'Patates kızartması üzerinde et', img: 'resimler/cökertme.jpg' },
    { name: 'Ali Nazik Kebap', price: 750, category: 'kebap', categoryName: 'Kebap', categoryColor: '#CD5C5C', desc: 'Köz patlıcanlı, yoğurtlu kebap', img: 'resimler/ali.jpg' },
    { name: 'Fıstıklı Kebap', price: 1200, category: 'kebap', categoryName: 'Kebap', categoryColor: '#CD5C5C', desc: 'Antep fıstıklı özel kebap', img: 'resimler/fıstık.jpg' },
    { name: 'Steak Burger', price: 720, category: 'burger', categoryName: 'Burger', categoryColor: '#8B4513', desc: '200g dana eti, cheddar peynirli', img: 'resimler/steak.jpg' },
    { name: 'Cheese Burger', price: 700, category: 'burger', categoryName: 'Burger', categoryColor: '#8B4513', desc: 'Izgara köfte, kaşar peynirli', img: 'resimler/cheese.jpg' },
    { name: 'BBQ Burger', price: 755, category: 'burger', categoryName: 'Burger', categoryColor: '#8B4513', desc: 'BBQ soslu, halka soğanlı', img: 'resimler/bbq1.jpg' },
    { name: 'Mushroom Burger', price: 650, category: 'burger', categoryName: 'Burger', categoryColor: '#8B4513', desc: 'Mantar sote, trüf yağlı', img: 'resimler/mushroom.jpg' },
    { name: 'Double Meat Burger', price: 950, category: 'burger', categoryName: 'Burger', categoryColor: '#8B4513', desc: 'Çift köfte, çift peynir', img: 'resimler/double.jpg' },
    { name: 'Kelle Paça Çorbası', price: 470, category: 'corba', categoryName: 'Çorba', categoryColor: '#DAA520', desc: 'Özel baharatlı, sarımsaklı', img: 'resimler/kelle.jpg' },
    { name: 'İşkembe Çorbası', price: 430, category: 'corba', categoryName: 'Çorba', categoryColor: '#DAA520', desc: 'Sirke ve sarımsak ile', img: 'resimler/işkembe.jpg' },
    { name: 'Et Suyu Çorba', price: 90, category: 'corba', categoryName: 'Çorba', categoryColor: '#DAA520', desc: 'Kemik suyu, arpa şehriyeli', img: 'resimler/et.jpg' },
    { name: 'Çoban Salata', price: 380, category: 'salata', categoryName: 'Salata', categoryColor: '#2E8B57', desc: 'Domates, salatalık, biber, soğan', img: 'resimler/çoban.jpg' },
    { name: 'Sezar Salata', price: 450, category: 'salata', categoryName: 'Salata', categoryColor: '#2E8B57', desc: 'Tavuk parçaları, kruton, parmesan', img: 'resimler/sezar.jpg' },
    { name: 'Roka Salatası', price: 350, category: 'salata', categoryName: 'Salata', categoryColor: '#2E8B57', desc: 'Roka, parmesan, limon soslu', img: 'resimler/roka.jpg' },
    { name: 'Künefe', price: 450, category: 'tatli', categoryName: 'Tatlı', categoryColor: '#C71585', desc: 'Antep fıstıklı, dondurma ile', img: 'resimler/Kunefe.jpg' },
    { name: 'Fırın Sütlaç', price: 285, category: 'tatli', categoryName: 'Tatlı', categoryColor: '#C71585', desc: 'Fırında kızarmış sütlaç', img: 'resimler/süt.jpg' },
    { name: 'Antep Baklavası', price: 385, category: 'tatli', categoryName: 'Tatlı', categoryColor: '#C71585', desc: 'Antep fıstıklı, kaymaklı', img: 'resimler/antep.jpg' },
    { name: 'Profiterol', price: 320, category: 'tatli', categoryName: 'Tatlı', categoryColor: '#C71585', desc: 'Çikolata soslu, fındıklı', img: 'resimler/pro.jpg' },
    { name: 'Trileçe', price: 290, category: 'tatli', categoryName: 'Tatlı', categoryColor: '#C71585', desc: 'Karamel soslu, özel tarif', img: 'resimler/tri.jpg' },
    { name: 'Yayık Ayran', price: 90, category: 'icecek', categoryName: 'İçecek', categoryColor: '#4682B4', desc: 'Soğuk ayran, köpüklü', img: 'resimler/yayık.jpg' },
    { name: 'Coca Cola', price: 100, category: 'icecek', categoryName: 'İçecek', categoryColor: '#4682B4', desc: '330ml kutu', img: 'resimler/kola.jpg' },
    { name: 'Şalgam Suyu', price: 80, category: 'icecek', categoryName: 'İçecek', categoryColor: '#4682B4', desc: 'Acısız, 300ml', img: 'resimler/salgam.jpg' },
    { name: 'Maden Suyu', price: 50, category: 'icecek', categoryName: 'İçecek', categoryColor: '#4682B4', desc: '200ml, limon aromalı', img: 'resimler/maden.jpg' },
    { name: 'Kırmızı Şarap (Şişe)', price: 1200, category: 'alkol', categoryName: 'Alkollü', categoryColor: '#4B0082', desc: 'Özel rezerv, 750ml', img: 'resimler/ksarap.jpg' },
    { name: 'Beyaz Şarap (Şişe)', price: 1000, category: 'alkol', categoryName: 'Alkollü', categoryColor: '#4B0082', desc: 'Chardonnay, 750ml', img: 'resimler/bsarap.jpg' },
    { name: 'Rakı (Şişe)', price: 1500, category: 'alkol', categoryName: 'Alkollü', categoryColor: '#4B0082', desc: 'Yeni seri, 700ml', img: 'resimler/raki.jpg' },
    { name: 'Votka (Şişe)', price: 1400, category: 'alkol', categoryName: 'Alkollü', categoryColor: '#4B0082', desc: 'Premium, 700ml', img: 'resimler/votka.jpg' },
    { name: 'Viski (Şişe)', price: 1800, category: 'alkol', categoryName: 'Alkollü', categoryColor: '#4B0082', desc: 'Tek malt, 700ml', img: 'resimler/viski.jpg' },
    { name: 'Bira (Şişe)', price: 150, category: 'alkol', categoryName: 'Alkollü', categoryColor: '#4B0082', desc: 'Premium, 500ml', img: 'resimler/bira.jpg' }
];

// ===== COMBOS =====
const combos = [
    { name: 'Klasik Lezzet', items: ['Kelle Paça Çorbası', 'Antrikot Izgara', 'Çoban Salata', 'Yayık Ayran'], total: 2390, comboPrice: 1990, save: 400, category: 'standart' },
    { name: 'Kebap Şöleni', items: ['Et Suyu Çorba', 'Adana Kebap', 'Roka Salatası', 'Şalgam Suyu'], total: 1110, comboPrice: 890, save: 220, category: 'standart' },
    { name: 'Et Severler', items: ['İşkembe Çorbası', 'Bonfile Izgara', 'Sezar Salata', 'Coca Cola'], total: 2570, comboPrice: 2190, save: 380, category: 'standart' },
    { name: 'Burger Keyfi', items: ['Kelle Paça Çorbası', 'Steak Burger', 'Çoban Salata', 'Maden Suyu'], total: 1620, comboPrice: 1390, save: 230, category: 'standart' },
    { name: 'Romantik Akşam', items: ['Et Suyu Çorba', 'Kuzu Pirzola', 'Roka Salatası', 'Kırmızı Şarap (Şişe)'], total: 3460, comboPrice: 2890, save: 570, category: 'alkollu' },
    { name: 'Özel Gece', items: ['Kelle Paça Çorbası', 'T-Bone Steak', 'Sezar Salata', 'Rakı (Şişe)'], total: 4300, comboPrice: 3590, save: 710, category: 'alkollu' },
    { name: 'Şarap Keyfi', items: ['İşkembe Çorbası', 'New York Steak', 'Çoban Salata', 'Beyaz Şarap (Şişe)'], total: 3830, comboPrice: 3290, save: 540, category: 'alkollu' },
    { name: 'Viski & Steak', items: ['Et Suyu Çorba', 'Bonfile Izgara', 'Roka Salatası', 'Viski (Şişe)'], total: 3570, comboPrice: 2990, save: 580, category: 'alkollu' },
    { name: 'Tatlı Final', items: ['Kelle Paça Çorbası', 'Testi Kebap', 'Çoban Salata', 'Künefe'], total: 2210, comboPrice: 1890, save: 320, category: 'ozel' },
    { name: 'Hafif Akşam', items: ['Et Suyu Çorba', 'Çizik Izgara Köfte', 'Roka Salatası', 'Profiterol'], total: 1720, comboPrice: 1490, save: 230, category: 'ozel' },
    { name: 'Doğum Günü Özel', items: ['Kelle Paça Çorbası', 'T-Bone Steak', 'Sezar Salata', 'Baklava', 'Kırmızı Şarap (Şişe)'], total: 4890, comboPrice: 3990, save: 900, category: 'ozel' },
    { name: 'Aile Paketi', items: ['İşkembe Çorbası (2)', 'Antrikot Izgara', 'Kuzu Pirzola', 'Çoban Salata (2)', 'Ayran (4)', 'Baklava (2)'], total: 6590, comboPrice: 5290, save: 1300, category: 'ozel' }
];

// ===== NUTRITION =====
const nutritionInfo = {
    'Antrikot Izgara': { calories: 650, protein: 45, carbs: 2, fat: 52, allergies: [] },
    'Bonfile Izgara': { calories: 580, protein: 48, carbs: 1, fat: 42, allergies: [] },
    'New York Steak': { calories: 720, protein: 50, carbs: 2, fat: 58, allergies: [] },
    'T-Bone Steak': { calories: 850, protein: 65, carbs: 3, fat: 65, allergies: [] },
    'Rosto Izgara': { calories: 620, protein: 46, carbs: 2, fat: 48, allergies: [] },
    'Kuzu Pirzola': { calories: 780, protein: 52, carbs: 1, fat: 62, allergies: [] },
    'Dana Şinitzel': { calories: 540, protein: 38, carbs: 15, fat: 35, allergies: ['gluten', 'yumurta'] },
    'Dana Kürek': { calories: 590, protein: 44, carbs: 2, fat: 45, allergies: [] },
    'Çizik Izgara Köfte': { calories: 480, protein: 35, carbs: 8, fat: 32, allergies: ['gluten'] },
    'Dana Kaburga': { calories: 820, protein: 55, carbs: 3, fat: 68, allergies: [] },
    'Adana Kebap': { calories: 520, protein: 38, carbs: 6, fat: 38, allergies: ['gluten'] },
    'Urfa Kebap': { calories: 500, protein: 37, carbs: 5, fat: 36, allergies: ['gluten'] },
    'Beyti Kebap': { calories: 540, protein: 36, carbs: 12, fat: 35, allergies: ['gluten', 'süt'] },
    'Patlıcan Kebap': { calories: 480, protein: 32, carbs: 14, fat: 32, allergies: [] },
    'Testi Kebap': { calories: 560, protein: 40, carbs: 10, fat: 38, allergies: [] },
    'İskender Kebap': { calories: 620, protein: 42, carbs: 18, fat: 42, allergies: ['gluten', 'süt'] },
    'Tandır Kebap': { calories: 580, protein: 44, carbs: 4, fat: 42, allergies: [] },
    'Çökertme Kebap': { calories: 590, protein: 38, carbs: 22, fat: 38, allergies: ['gluten'] },
    'Ali Nazik Kebap': { calories: 510, protein: 35, carbs: 12, fat: 34, allergies: ['süt'] },
    'Fıstıklı Kebap': { calories: 650, protein: 42, carbs: 15, fat: 48, allergies: ['fıstık'] },
    'Steak Burger': { calories: 780, protein: 42, carbs: 45, fat: 48, allergies: ['gluten', 'süt', 'yumurta'] },
    'Cheese Burger': { calories: 720, protein: 38, carbs: 42, fat: 44, allergies: ['gluten', 'süt', 'yumurta'] },
    'BBQ Burger': { calories: 810, protein: 44, carbs: 52, fat: 46, allergies: ['gluten', 'süt', 'yumurta'] },
    'Mushroom Burger': { calories: 680, protein: 36, carbs: 40, fat: 42, allergies: ['gluten', 'süt', 'yumurta'] },
    'Double Meat Burger': { calories: 950, protein: 58, carbs: 48, fat: 62, allergies: ['gluten', 'süt', 'yumurta'] },
    'Kelle Paça Çorbası': { calories: 320, protein: 28, carbs: 5, fat: 22, allergies: [] },
    'İşkembe Çorbası': { calories: 280, protein: 24, carbs: 4, fat: 18, allergies: [] },
    'Et Suyu Çorba': { calories: 120, protein: 12, carbs: 3, fat: 6, allergies: [] },
    'Çoban Salata': { calories: 180, protein: 5, carbs: 12, fat: 14, allergies: [] },
    'Sezar Salata': { calories: 350, protein: 12, carbs: 15, fat: 28, allergies: ['yumurta', 'süt'] },
    'Roka Salatası': { calories: 160, protein: 4, carbs: 8, fat: 14, allergies: [] },
    'Künefe': { calories: 520, protein: 8, carbs: 65, fat: 28, allergies: ['süt', 'gluten'] },
    'Fırın Sütlaç': { calories: 280, protein: 6, carbs: 48, fat: 8, allergies: ['süt'] },
    'Antep Baklavası': { calories: 620, protein: 8, carbs: 72, fat: 38, allergies: ['gluten', 'fıstık'] },
    'Profiterol': { calories: 480, protein: 7, carbs: 52, fat: 28, allergies: ['süt', 'yumurta', 'gluten'] },
    'Trileçe': { calories: 420, protein: 8, carbs: 58, fat: 18, allergies: ['süt', 'yumurta'] },
    'Yayık Ayran': { calories: 80, protein: 4, carbs: 6, fat: 4, allergies: ['süt'] },
    'Coca Cola': { calories: 140, protein: 0, carbs: 39, fat: 0, allergies: [] },
    'Şalgam Suyu': { calories: 25, protein: 0, carbs: 6, fat: 0, allergies: [] },
    'Maden Suyu': { calories: 0, protein: 0, carbs: 0, fat: 0, allergies: [] },
    'Kırmızı Şarap (Şişe)': { calories: 620, protein: 0, carbs: 18, fat: 0, allergies: ['sülfit'] },
    'Beyaz Şarap (Şişe)': { calories: 580, protein: 0, carbs: 14, fat: 0, allergies: ['sülfit'] },
    'Rakı (Şişe)': { calories: 650, protein: 0, carbs: 0, fat: 0, allergies: [] },
    'Votka (Şişe)': { calories: 640, protein: 0, carbs: 0, fat: 0, allergies: [] },
    'Viski (Şişe)': { calories: 680, protein: 0, carbs: 0, fat: 0, allergies: [] },
    'Bira (Şişe)': { calories: 210, protein: 2, carbs: 18, fat: 0, allergies: ['gluten'] }
};

const allergyTranslations = { 'gluten': '🌾 Gluten', 'süt': '🥛 Süt', 'yumurta': '🥚 Yumurta', 'fıstık': '🥜 Fıstık', 'sülfit': '🍷 Sülfit' };

// ===== TRANSLATIONS =====
const translations = {
    tr: { 
        welcome:"Hoş geldin", 
        login:"Giriş Yap", 
        register:"Kayıt Ol", 
        logout:"Çıkış Yap", 
        admin:"Admin", 
        search:"Yemek ara... (steak, kebap, çorba, içecek...)", 
        all:"Tümü", 
        cart:"Sipariş Sepeti", 
        clear:"Temizle", 
        total:"Toplam Tutar", 
        confirm:"Siparişi Onayla", 
        emptyCart:"Sepetiniz şu an boş", 
        discover:"Lezzetli etlerimizi keşfedin!", 
        izgara:"Izgaralar", 
        kebap:"Kebaplar", 
        burger:"Burgerler", 
        corba:"Çorbalar", 
        salata:"Salatalar", 
        tatli:"Tatlılar", 
        icecek:"İçecekler", 
        alkol:"Alkollü İçecekler", 
        favorites:"Favori Ürünlerim", 
        tableMap:"Masa Haritası", 
        indoor:"İç Mekan", 
        outdoor:"Dış Mekan", 
        private:"Özel Oda", 
        free:"Boş", 
        occupied:"Dolu", 
        selected:"Seçili", 
        noTableSelected:"Henüz masa seçilmedi", 
        table:"Masa", 
        reservation:"Masa Rezervasyonu", 
        name:"Adınız Soyadınız", 
        phone:"Telefon Numaranız", 
        email:"E-posta Adresiniz", 
        guests:"Kişi Sayısı", 
        notes:"Özel Notlar (isteğe bağlı)", 
        reserve:"Rezervasyon Yap", 
        hours:"Rezervasyon Saatleri: 07:00 - 03:00", 
        combos:"Özel Kombinasyonlar", 
        allCombos:"Tümü", 
        standard:"Standart", 
        alcoholic:"Alkollü", 
        special:"Özel", 
        save:"TL Tasarruf", 
        reviews_title:"Müşteri Yorumları", 
        review:"yorum", 
        stars:"yıldız", 
        selectProduct:"Ürün seçin...", 
        yourComment:"Yorumunuz... (en az 10 karakter)", 
        submitReview:"Yorumu Gönder", 
        noReviews:"Henüz yorum yapılmamış. İlk yorumu siz yapın!", 
        reply:"Cevap Ver", 
        edit:"Düzenle", 
        delete:"Sil", 
        loginTitle:"Giriş Yap", 
        registerTitle:"Kayıt Ol", 
        close:"Kapat", 
        about:"Hakkımızda", 
        contact:"İletişim", 
        menu_footer:"Menü", 
        chef:"Şefin Tavsiyesi", 
        copyright:"© 2026 BlackAngus Steakhouse. Tüm Hakları Saklıdır. | Premium Et Lezzetleri", 
        ai_title:"Yapay Zeka Asistanı", 
        ai_question:"Size nasıl yardımcı olabilirim?", 
        ai_budget:"Bütçeme göre öner", 
        ai_popular:"En popüler yemekler", 
        ai_light:"Hafif yemekler", 
        ai_heavy:"Doyurucu yemekler", 
        ai_romantic:"Romantik akşam önerisi", 
        ai_surprise:"Beni şaşırt 🤯", 
        calories:"Kalori", 
        protein:"Protein", 
        carbs:"Karbonhidrat", 
        fat:"Yağ", 
        allergies:"Alerjen uyarıları", 
        dailySpecial:"GÜNÜN SPESİYALİ", 
        discount:"İndirim", 
        orders:"Siparişler", 
        reservations:"Rezervasyonlar", 
        users:"Kullanıcılar", 
        tables:"Masalar", 
        addToCart:"Sepete Ekle", 
        menuItems:"Menü Yönetimi", 
        addNew:"Yeni Ekle", 
        edit:"Düzenle", 
        delete:"Sil", 
        save:"Kaydet", 
        cancel:"İptal", 
        confirmDelete:"Silmek istediğinize emin misiniz?", 
        stats:"İstatistikler", 
        totalOrders:"Toplam Sipariş", 
        totalRevenue:"Toplam Ciro", 
        avgOrder:"Ortalama Sipariş", 
        activeReservations:"Aktif Rezervasyon", 
        popularProducts:"Popüler Ürünler"
    },
    en: { 
        welcome:"Welcome", 
        login:"Login", 
        register:"Register", 
        logout:"Logout", 
        admin:"Admin", 
        search:"Search food... (steak, kebab, soup, drink...)", 
        all:"All", 
        cart:"Shopping Cart", 
        clear:"Clear", 
        total:"Total", 
        confirm:"Confirm Order", 
        emptyCart:"Your cart is empty", 
        discover:"Discover our delicious meats!", 
        izgara:"Grills", 
        kebap:"Kebabs", 
        burger:"Burgers", 
        corba:"Soups", 
        salata:"Salads", 
        tatli:"Desserts", 
        icecek:"Drinks", 
        alkol:"Alcoholic Drinks", 
        favorites:"My Favorites", 
        tableMap:"Table Map", 
        indoor:"Indoor", 
        outdoor:"Outdoor", 
        private:"Private Room", 
        free:"Free", 
        occupied:"Occupied", 
        selected:"Selected", 
        noTableSelected:"No table selected", 
        table:"Table", 
        reservation:"Table Reservation", 
        name:"Your Full Name", 
        phone:"Your Phone Number", 
        email:"Your Email Address", 
        guests:"Number of Guests", 
        notes:"Special Notes (optional)", 
        reserve:"Make Reservation", 
        hours:"Reservation Hours: 07:00 - 03:00", 
        combos:"Special Combos", 
        allCombos:"All", 
        standard:"Standard", 
        alcoholic:"Alcoholic", 
        special:"Special", 
        save:"TL Save", 
        reviews_title:"Customer Reviews", 
        review:"review", 
        stars:"stars", 
        selectProduct:"Select product...", 
        yourComment:"Your comment... (minimum 10 characters)", 
        submitReview:"Submit Review", 
        noReviews:"No reviews yet. Be the first!", 
        reply:"Reply", 
        edit:"Edit", 
        delete:"Delete", 
        loginTitle:"Login", 
        registerTitle:"Register", 
        close:"Close", 
        about:"About Us", 
        contact:"Contact", 
        menu_footer:"Menu", 
        chef:"Chef's Recommendation", 
        copyright:"© 2026 BlackAngus Steakhouse. All Rights Reserved.", 
        ai_title:"AI Assistant", 
        ai_question:"How can I help you?", 
        ai_budget:"Suggest by budget", 
        ai_popular:"Most popular", 
        ai_light:"Light meals", 
        ai_heavy:"Hearty meals", 
        ai_romantic:"Romantic dinner", 
        ai_surprise:"Surprise me 🤯", 
        calories:"Calories", 
        protein:"Protein", 
        carbs:"Carbs", 
        fat:"Fat", 
        allergies:"Allergy warnings", 
        dailySpecial:"DAILY SPECIAL", 
        discount:"Discount", 
        orders:"Orders", 
        reservations:"Reservations", 
        users:"Users", 
        tables:"Tables", 
        addToCart:"Add to Cart", 
        menuItems:"Menu Management", 
        addNew:"Add New", 
        edit:"Edit", 
        delete:"Delete", 
        save:"Save", 
        cancel:"Cancel", 
        confirmDelete:"Are you sure you want to delete?", 
        stats:"Statistics", 
        totalOrders:"Total Orders", 
        totalRevenue:"Total Revenue", 
        avgOrder:"Average Order", 
        activeReservations:"Active Reservations", 
        popularProducts:"Popular Products"
    },
    de: { 
        welcome:"Willkommen", 
        login:"Anmelden", 
        register:"Registrieren", 
        logout:"Abmelden", 
        admin:"Admin", 
        search:"Essen suchen...", 
        all:"Alle", 
        cart:"Warenkorb", 
        clear:"Leeren", 
        total:"Gesamt", 
        confirm:"Bestellung bestätigen", 
        emptyCart:"Ihr Warenkorb ist leer", 
        discover:"Entdecken Sie unsere köstlichen Fleischsorten!", 
        izgara:"Grills", 
        kebap:"Kebabs", 
        burger:"Burger", 
        corba:"Suppen", 
        salata:"Salate", 
        tatli:"Desserts", 
        icecek:"Getränke", 
        alkol:"Alkoholische Getränke", 
        favorites:"Meine Favoriten", 
        tableMap:"Tischkarte", 
        indoor:"Innenbereich", 
        outdoor:"Außenbereich", 
        private:"Privatraum", 
        free:"Frei", 
        occupied:"Besetzt", 
        selected:"Ausgewählt", 
        noTableSelected:"Kein Tisch ausgewählt", 
        table:"Tisch", 
        reservation:"Tischreservierung", 
        name:"Ihr Name", 
        phone:"Ihre Telefonnummer", 
        email:"Ihre E-Mail", 
        guests:"Anzahl der Gäste", 
        notes:"Besondere Notizen (optional)", 
        reserve:"Reservierung vornehmen", 
        hours:"Reservierungszeiten: 07:00 - 03:00", 
        combos:"Spezielle Kombos", 
        allCombos:"Alle", 
        standard:"Standard", 
        alcoholic:"Alkoholisch", 
        special:"Spezial", 
        save:"TL sparen", 
        reviews_title:"Kundenbewertungen", 
        review:"Bewertung", 
        stars:"Sterne", 
        selectProduct:"Produkt auswählen...", 
        yourComment:"Ihr Kommentar... (mindestens 10 Zeichen)", 
        submitReview:"Bewertung absenden", 
        noReviews:"Noch keine Bewertungen.", 
        reply:"Antworten", 
        edit:"Bearbeiten", 
        delete:"Löschen", 
        loginTitle:"Anmelden", 
        registerTitle:"Registrieren", 
        close:"Schließen", 
        about:"Über uns", 
        contact:"Kontakt", 
        menu_footer:"Speisekarte", 
        chef:"Empfehlung des Küchenchefs", 
        copyright:"© 2026 BlackAngus Steakhouse. Alle Rechte vorbehalten.", 
        ai_title:"KI-Assistent", 
        ai_question:"Wie kann ich Ihnen helfen?", 
        ai_budget:"Nach Budget vorschlagen", 
        ai_popular:"Am beliebtesten", 
        ai_light:"Leichte Mahlzeiten", 
        ai_heavy:"Herzhafte Mahlzeiten", 
        ai_romantic:"Romantisches Abendessen", 
        ai_surprise:"Überraschen Sie mich 🤯", 
        calories:"Kalorien", 
        protein:"Eiweiß", 
        carbs:"Kohlenhydrate", 
        fat:"Fett", 
        allergies:"Allergiewarnungen", 
        dailySpecial:"TAGESANGEBOT", 
        discount:"Rabatt", 
        orders:"Bestellungen", 
        reservations:"Reservierungen", 
        users:"Benutzer", 
        tables:"Tische", 
        addToCart:"In den Warenkorb", 
        menuItems:"Menüverwaltung", 
        addNew:"Neu hinzufügen", 
        edit:"Bearbeiten", 
        delete:"Löschen", 
        save:"Speichern", 
        cancel:"Abbrechen", 
        confirmDelete:"Sind Sie sicher, dass Sie löschen möchten?", 
        stats:"Statistiken", 
        totalOrders:"Gesamtbestellungen", 
        totalRevenue:"Gesamtumsatz", 
        avgOrder:"Durchschnittliche Bestellung", 
        activeReservations:"Aktive Reservierungen", 
        popularProducts:"Beliebte Produkte"
    },
    fr: { 
        welcome:"Bienvenue", 
        login:"Connexion", 
        register:"S'inscrire", 
        logout:"Déconnexion", 
        admin:"Admin", 
        search:"Rechercher...", 
        all:"Tous", 
        cart:"Panier", 
        clear:"Vider", 
        total:"Total", 
        confirm:"Confirmer", 
        emptyCart:"Votre panier est vide", 
        discover:"Découvrez nos délicieuses viandes!", 
        izgara:"Grillades", 
        kebap:"Kebabs", 
        burger:"Burgers", 
        corba:"Soupes", 
        salata:"Salades", 
        tatli:"Desserts", 
        icecek:"Boissons", 
        alkol:"Boissons alcoolisées", 
        favorites:"Mes favoris", 
        tableMap:"Plan de table", 
        indoor:"Intérieur", 
        outdoor:"Extérieur", 
        private:"Salle privée", 
        free:"Libre", 
        occupied:"Occupé", 
        selected:"Sélectionné", 
        noTableSelected:"Aucune table sélectionnée", 
        table:"Table", 
        reservation:"Réservation", 
        name:"Votre nom", 
        phone:"Votre téléphone", 
        email:"Votre email", 
        guests:"Nombre de convives", 
        notes:"Notes spéciales (optionnel)", 
        reserve:"Réserver", 
        hours:"Horaires: 07:00 - 03:00", 
        combos:"Combos spéciaux", 
        allCombos:"Tous", 
        standard:"Standard", 
        alcoholic:"Alcoolisé", 
        special:"Spécial", 
        save:"TL économisés", 
        reviews_title:"Avis clients", 
        review:"avis", 
        stars:"étoiles", 
        selectProduct:"Sélectionner un produit...", 
        yourComment:"Votre commentaire... (minimum 10 caractères)", 
        submitReview:"Soumettre", 
        noReviews:"Pas encore d'avis.", 
        reply:"Répondre", 
        edit:"Modifier", 
        delete:"Supprimer", 
        loginTitle:"Connexion", 
        registerTitle:"Inscription", 
        close:"Fermer", 
        about:"À propos", 
        contact:"Contact", 
        menu_footer:"Menu", 
        chef:"Recommandation du chef", 
        copyright:"© 2026 BlackAngus Steakhouse. Tous droits réservés.", 
        ai_title:"Assistant IA", 
        ai_question:"Comment puis-je vous aider?", 
        ai_budget:"Suggérer par budget", 
        ai_popular:"Les plus populaires", 
        ai_light:"Repas légers", 
        ai_heavy:"Repas copieux", 
        ai_romantic:"Dîner romantique", 
        ai_surprise:"Surprenez-moi 🤯", 
        calories:"Calories", 
        protein:"Protéines", 
        carbs:"Glucides", 
        fat:"Lipides", 
        allergies:"Avertissements d'allergie", 
        dailySpecial:"SPÉCIAL DU JOUR", 
        discount:"Remise", 
        orders:"Commandes", 
        reservations:"Réservations", 
        users:"Utilisateurs", 
        tables:"Tables", 
        addToCart:"Ajouter au panier", 
        menuItems:"Gestion du menu", 
        addNew:"Ajouter", 
        edit:"Modifier", 
        delete:"Supprimer", 
        save:"Sauvegarder", 
        cancel:"Annuler", 
        confirmDelete:"Êtes-vous sûr de vouloir supprimer?", 
        stats:"Statistiques", 
        totalOrders:"Total des commandes", 
        totalRevenue:"Chiffre d'affaires total", 
        avgOrder:"Commande moyenne", 
        activeReservations:"Réservations actives", 
        popularProducts:"Produits populaires"
    },
    ru: { 
        welcome:"Добро пожаловать", 
        login:"Войти", 
        register:"Регистрация", 
        logout:"Выйти", 
        admin:"Админ", 
        search:"Поиск еды...", 
        all:"Все", 
        cart:"Корзина", 
        clear:"Очистить", 
        total:"Итого", 
        confirm:"Подтвердить", 
        emptyCart:"Ваша корзина пуста", 
        discover:"Откройте для себя наши блюда!", 
        izgara:"Гриль", 
        kebap:"Кебабы", 
        burger:"Бургеры", 
        corba:"Супы", 
        salata:"Салаты", 
        tatli:"Десерты", 
        icecek:"Напитки", 
        alkol:"Алкогольные напитки", 
        favorites:"Мои избранные", 
        tableMap:"Карта столов", 
        indoor:"Внутри", 
        outdoor:"Снаружи", 
        private:"Отдельная комната", 
        free:"Свободно", 
        occupied:"Занято", 
        selected:"Выбрано", 
        noTableSelected:"Стол не выбран", 
        table:"Стол", 
        reservation:"Бронирование", 
        name:"Ваше имя", 
        phone:"Ваш телефон", 
        email:"Ваш email", 
        guests:"Количество гостей", 
        notes:"Особые заметки (необязательно)", 
        reserve:"Забронировать", 
        hours:"Часы: 07:00 - 03:00", 
        combos:"Специальные комбо", 
        allCombos:"Все", 
        standard:"Стандарт", 
        alcoholic:"Алкогольные", 
        special:"Специальные", 
        save:"TL экономия", 
        reviews_title:"Отзывы клиентов", 
        review:"отзыв", 
        stars:"звезды", 
        selectProduct:"Выберите продукт...", 
        yourComment:"Ваш комментарий... (минимум 10 символов)", 
        submitReview:"Отправить", 
        noReviews:"Пока нет отзывов.", 
        reply:"Ответить", 
        edit:"Редактировать", 
        delete:"Удалить", 
        loginTitle:"Вход", 
        registerTitle:"Регистрация", 
        close:"Закрыть", 
        about:"О нас", 
        contact:"Контакты", 
        menu_footer:"Меню", 
        chef:"Рекомендация шеф-повара", 
        copyright:"© 2026 BlackAngus Steakhouse. Все права защищены.", 
        ai_title:"ИИ-ассистент", 
        ai_question:"Как я могу вам помочь?", 
        ai_budget:"Предложить по бюджету", 
        ai_popular:"Самые популярные", 
        ai_light:"Легкие блюда", 
        ai_heavy:"Сытные блюда", 
        ai_romantic:"Романтический ужин", 
        ai_surprise:"Удиви меня 🤯", 
        calories:"Калории", 
        protein:"Белки", 
        carbs:"Углеводы", 
        fat:"Жиры", 
        allergies:"Предупреждения об аллергии", 
        dailySpecial:"СПЕЦИАЛЬНОЕ ПРЕДЛОЖЕНИЕ ДНЯ", 
        discount:"Скидка", 
        orders:"Заказы", 
        reservations:"Бронирования", 
        users:"Пользователи", 
        tables:"Столы", 
        addToCart:"В корзину", 
        menuItems:"Управление меню", 
        addNew:"Добавить", 
        edit:"Редактировать", 
        delete:"Удалить", 
        save:"Сохранить", 
        cancel:"Отмена", 
        confirmDelete:"Вы уверены, что хотите удалить?", 
        stats:"Статистика", 
        totalOrders:"Всего заказов", 
        totalRevenue:"Общий доход", 
        avgOrder:"Средний заказ", 
        activeReservations:"Активные бронирования", 
        popularProducts:"Популярные продукты"
    }
};

// ===== STORED DATA =====
let reviews = JSON.parse(localStorage.getItem('reviews')) || [
    { id: 1, userName: 'Ahmet Yılmaz', rating: 5, productName: 'Antrikot Izgara', comment: 'Hayatımda yediğim en iyi antrikot! Etin pişirme ayarı mükemmel.', date: '2026-02-15 19:30', replies: [] },
    { id: 2, userName: 'Ayşe Demir', rating: 4, productName: 'Kuzu Pirzola', comment: 'Çok lezzetliydi, et çok yumuşaktı. Ortam çok şık, servis mükemmel.', date: '2026-02-14 20:15', replies: [] },
    { id: 3, userName: 'Mehmet Kaya', rating: 5, productName: 'Testi Kebap', comment: 'Testi kebap enfesti! Sunumu çok güzel, etler ağzımda dağıldı.', date: '2026-02-13 18:45', replies: [] }
];
let reservations = JSON.parse(localStorage.getItem('reservations')) || [];
let orders = JSON.parse(localStorage.getItem('orders')) || [];
let users = JSON.parse(localStorage.getItem('users')) || [
    { id: 1, full_name: 'Admin User', email: 'admin@blackangus.com', password: 'admin123', balance: 10000, isAdmin: true },
    { id: 2, full_name: 'Test Kullanıcı', email: 'test@test.com', password: '123456', balance: 5000, isAdmin: false }
];

// ===== ŞİFRE GÜVENLİK FONKSİYONU =====
function validatePassword(password) {
    let errors = [];
    
    if (password.length < 8) {
        errors.push('• En az 8 karakter olmalı');
    }
    
    if (!/[A-Z]/.test(password)) {
        errors.push('• En az bir BÜYÜK harf içermeli (A-Z)');
    }
    
    if (!/[a-z]/.test(password)) {
        errors.push('• En az bir küçük harf içermeli (a-z)');
    }
    
    if (!/[0-9]/.test(password)) {
        errors.push('• En az bir rakam içermeli (0-9)');
    }
    
    if (!/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) {
        errors.push('• En az bir özel karakter içermeli (!@#$%^&* vb.)');
    }
    
    if (errors.length > 0) {
        return { 
            valid: false, 
            message: '❌ Şifre yeterince güçlü değil:\n' + errors.join('\n') 
        };
    }
    
    return { valid: true, message: '✅ Şifre güçlü' };
}

// ===== NAVBAR SCROLL =====
let lastScrollTop = 0;
const scrollThreshold = 50;

window.addEventListener('scroll', function() {
    const navbar = document.getElementById('navbar');
    let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    if (scrollTop > lastScrollTop && scrollTop > scrollThreshold) {
        navbar.classList.add('nav-hidden');
    } else if (scrollTop < lastScrollTop) {
        navbar.classList.remove('nav-hidden');
    }
    if (scrollTop === 0) navbar.classList.remove('nav-hidden');
    lastScrollTop = scrollTop;

    const scrollTopBtn = document.getElementById('scrollTop');
    if (scrollTop > 300) { scrollTopBtn.classList.add('show'); }
    else { scrollTopBtn.classList.remove('show'); }
});

function scrollToTop() { window.scrollTo({ top: 0, behavior: 'smooth' }); }

// ===== LANGUAGE =====
function toggleLanguageDropdown() {
    const dropdown = document.getElementById('langDropdown');
    dropdown.classList.toggle('show');
}

function changeLanguage(lang) {
    currentLanguage = lang;
    const langNames = { tr: '🇹🇷 Türkçe', en: '🇬🇧 English', de: '🇩🇪 Deutsch', fr: '🇫🇷 Français', ru: '🇷🇺 Русский' };
    document.getElementById('selectedLang').innerText = langNames[lang];
    document.querySelectorAll('.lang-dropdown button').forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('data-lang') === lang) btn.classList.add('active');
    });
    document.getElementById('langDropdown').classList.remove('show');
    updateUILanguage();
    renderTableMap();
    loadMenu();
    updateReviewsDisplay();
    if (isAdmin) updateAdminPanel();
}

function updateUILanguage() {
    const t = translations[currentLanguage];
    
    document.getElementById('loginBtn').innerText = t.login;
    document.getElementById('regBtn').innerText = t.register;
    if (document.getElementById('logoutBtn').style.display !== 'none') document.getElementById('logoutBtn').innerText = t.logout;
    if (document.getElementById('adminBtn').style.display !== 'none') document.getElementById('adminBtn').innerText = t.admin;
    document.getElementById('searchFood').placeholder = t.search;
    document.querySelector('.cart-box h3').innerHTML = '🛒 ' + t.cart + ' <button onclick="clearCart()" class="clear-cart-btn" id="clearCartBtn" style="' + (basket.length > 0 ? '' : 'display:none;') + '">🗑️ ' + t.clear + '</button>';
    document.querySelector('.cart-total span:first-child').innerText = t.total + ':';
    document.getElementById('confirmOrderBtn').innerText = t.confirm;
    if (basket.length === 0) {
        document.getElementById('cart-list').innerHTML = '<div class="empty-cart"><div class="empty-cart-icon">🥩</div><div>' + t.emptyCart + '</div><div style="font-size:12px;margin-top:5px;">' + t.discover + '</div></div>';
    }
    document.querySelector('.map-title span').innerText = '🗺️ ' + t.tableMap;
    const zoneTabs = document.querySelectorAll('.zone-tab');
    if (zoneTabs.length >= 3) { 
        zoneTabs[0].innerHTML = '🏠 ' + t.indoor; 
        zoneTabs[1].innerHTML = '🌳 ' + t.outdoor; 
        zoneTabs[2].innerHTML = '🚪 ' + t.private; 
    }
    const legendItems = document.querySelectorAll('.legend-item span');
    if (legendItems.length >= 5) { 
        legendItems[0].innerText = t.indoor; 
        legendItems[1].innerText = t.outdoor; 
        legendItems[2].innerText = t.private; 
        legendItems[3].innerText = t.occupied; 
        legendItems[4].innerText = t.selected; 
    }
    document.querySelector('.reservation-title span').innerText = '📅 ' + t.reservation;
    document.getElementById('resName').placeholder = t.name;
    document.getElementById('resPhone').placeholder = t.phone;
    document.getElementById('resEmail').placeholder = t.email;
    document.getElementById('resGuests').options[0].innerText = t.guests;
    document.getElementById('resNotes').placeholder = t.notes;
    document.querySelector('.reservation-btn').innerHTML = '📅 ' + t.reserve;
    document.querySelector('.reservation-section p').innerHTML = '🕒 ' + t.hours;
    document.querySelector('.combo-title span').innerText = '🎁 ' + t.combos;
    const comboTabs = document.querySelectorAll('.combo-menu-tab');
    if (comboTabs.length >= 4) { 
        comboTabs[0].innerText = t.allCombos; 
        comboTabs[1].innerText = t.standard; 
        comboTabs[2].innerText = t.alcoholic; 
        comboTabs[3].innerText = t.special; 
    }
    document.querySelector('.reviews-title span').innerText = '⭐ ' + t.reviews_title;
    document.getElementById('footerAbout').innerText = t.about;
    document.getElementById('footerContact').innerText = t.contact;
    document.getElementById('footerReservation').innerText = t.reservation;
    document.getElementById('footerMenu').innerText = t.menu_footer;
    document.getElementById('footerChef').innerText = t.chef;
    document.querySelector('.copyright').innerHTML = t.copyright;
    document.querySelector('.ai-title span').innerText = '🤖 ' + t.ai_title;
    document.getElementById('aiQuestion').innerText = t.ai_question;
    const aiOptions = document.querySelectorAll('.ai-option');
    if (aiOptions.length >= 6) { 
        aiOptions[0].innerText = t.ai_budget; 
        aiOptions[1].innerText = t.ai_popular; 
        aiOptions[2].innerText = t.ai_light; 
        aiOptions[3].innerText = t.ai_heavy; 
        aiOptions[4].innerText = t.ai_romantic; 
        aiOptions[5].innerText = t.ai_surprise; 
    }
    if (currentUser) document.getElementById('welcome-msg').innerText = '👋 ' + t.welcome + ', ' + currentUser.split(' ')[0];
}

// ===== THEME =====
function toggleTheme() {
    document.body.classList.toggle('dark-mode');
    const themeToggle = document.getElementById('themeToggle');
    const moonLogo = document.querySelector('.moon-logo');
    if (document.body.classList.contains('dark-mode')) {
        themeToggle.innerHTML = '☀️';
        if (moonLogo) moonLogo.innerHTML = '☀️';
        localStorage.setItem('theme', 'dark');
    } else {
        themeToggle.innerHTML = '🌙';
        if (moonLogo) moonLogo.innerHTML = '🌙';
        localStorage.setItem('theme', 'light');
    }
}

function renderTableMap() {
    const grid = document.getElementById('tablesGrid');
    const t = translations[currentLanguage];
    const filteredTables = tables.filter(table => table.zone === currentZone);
    grid.innerHTML = filteredTables.map(table => {
        // Seçili masa veya boş masa ise tıklanabilir, dolu masa ise tıklanamaz
        const isSelectable = (table.status === 'free') || (selectedTable === table.id);
        return '<div class="table-item ' + table.zone + 
            (table.status === 'occupied' ? ' occupied' : '') + 
            (selectedTable === table.id ? ' selected' : '') + 
            '" onclick="' + (isSelectable ? 'selectTable(' + table.id + ')' : '') + '">' + 
            t.table + ' ' + table.number + 
            (selectedTable === table.id ? ' ✓' : '') +
            '</div>';
    }).join('');
    updateSelectedTableInfo();
}
function selectTable(tableId) {
    const table = tables.find(t => t.id === tableId);
    
    // Eğer masa doluysa seçilemez
    if (table.status === 'occupied') {
        showToast(`❌ Masa ${table.number} dolu, seçilemez!`, 'error');
        return;
    }
    
    // Aynı masaya tekrar tıklanırsa seçimi kaldır
    if (selectedTable === tableId) {
        selectedTable = null;
        document.getElementById('selectedTableNumber').value = '';
        document.getElementById('selectedTableZone').value = '';
        showToast(`✅ Masa ${table.number} seçimi kaldırıldı`, 'info');
    } else {
        // Yeni masa seç
        selectedTable = tableId;
        document.getElementById('selectedTableNumber').value = tableId;
        document.getElementById('selectedTableZone').value = table.zone;
        showToast(`✅ Masa ${table.number} seçildi!`, 'success');
    }
    renderTableMap();
}

function updateSelectedTableInfo() {
    const t = translations[currentLanguage];
    const info = document.getElementById('selectedTableInfo');
    if (selectedTable) {
        const table = tables.find(tbl => tbl.id === selectedTable);
        let zoneText = table.zone === 'indoor' ? t.indoor : table.zone === 'outdoor' ? t.outdoor : t.private;
        info.innerHTML = t.table + ' ' + table.number + ' - ' + zoneText + ' (' + t.selected + ')';
    } else {
        info.innerHTML = t.noTableSelected;
    }
}

function filterTables(zone) {
    currentZone = zone;
    document.querySelectorAll('.zone-tab').forEach(tab => tab.classList.remove('active'));
    event.target.classList.add('active');
    renderTableMap();
}

// ===== MENU =====
function renderFilteredMenu(filteredFoods) {
    const t = translations[currentLanguage];
    document.getElementById('menu').innerHTML = filteredFoods.map(f => {
        const nutrition = nutritionInfo[f.name];
        const allergies = nutrition ? nutrition.allergies.map(a => allergyTranslations[a]).join(', ') : '';
        return '<div class="food-card">' +
            '<img src="' + f.img + '" class="food-img" alt="' + f.name + '" loading="lazy" onerror="this.src=\'https://images.pexels.com/photos/1251208/pexels-photo-1251208.jpeg?auto=compress&cs=tinysrgb&w=400\'">' +
            '<div class="food-info">' +
                '<span class="food-category-badge" style="background-color:' + f.categoryColor + '">' + f.categoryName + '</span>' +
                '<div style="display:flex;justify-content:space-between;align-items:start;">' +
                    '<b>' + f.name + '</b>' +
                    '<button class="favorite-btn ' + (favorites.includes(f.name) ? 'active' : '') + '" onclick="event.stopPropagation();toggleFavorite(\'' + f.name.replace(/'/g, "\\'") + '\')">' + (favorites.includes(f.name) ? '❤️' : '🤍') + '</button>' +
                '</div>' +
                '<span class="food-price">' + f.price + ' TL</span>' +
                '<div class="food-desc">' + f.desc + '</div>' +
                (nutrition ? '<div class="nutrition-info"><strong>' + t.calories + ':</strong> ' + nutrition.calories + ' kcal | <strong>' + t.protein + ':</strong> ' + nutrition.protein + 'g | <strong>' + t.carbs + ':</strong> ' + nutrition.carbs + 'g | <strong>' + t.fat + ':</strong> ' + nutrition.fat + 'g</div>' : '') +
                (allergies ? '<div class="allergy-info">⚠️ ' + t.allergies + ': ' + allergies + '</div>' : '') +
                '<div style="margin-top:10px;">' +
                    '<input type="text" class="note-input" id="note-' + f.name.replace(/[^a-zA-Z0-9]/g, '_') + '" placeholder="' + t.yourComment + '" onclick="event.stopPropagation()">' +
                    '<button class="add-to-cart-btn" onclick="event.stopPropagation();addToCartWithNote(\'' + f.name.replace(/'/g, "\\'") + '\',' + f.price + ')">' + (t.addToCart || t.cart) + '</button>' +
                '</div>' +
            '</div></div>';
    }).join('');
}

function filterByCategory(category) {
    currentCategory = category;
    document.querySelectorAll('.category-tab').forEach(tab => {
        tab.classList.toggle('active', tab.dataset.category === category);
    });
    const filteredFoods = category === 'all' ? foods : foods.filter(f => f.category === category);
    renderFilteredMenu(filteredFoods);
    document.getElementById('item-count').innerText = filteredFoods.length + ' çeşit';
}

function createCategoryTabs() {
    const t = translations[currentLanguage];
    const categories = [
        { id: 'all', name: t.all }, { id: 'izgara', name: t.izgara }, { id: 'kebap', name: t.kebap },
        { id: 'burger', name: t.burger }, { id: 'corba', name: t.corba }, { id: 'salata', name: t.salata },
        { id: 'tatli', name: t.tatli }, { id: 'icecek', name: t.icecek }, { id: 'alkol', name: t.alkol }
    ];
    document.getElementById('categoryTabs').innerHTML = categories.map(cat =>
        '<button class="category-tab ' + (currentCategory === cat.id ? 'active' : '') + '" data-category="' + cat.id + '" onclick="filterByCategory(\'' + cat.id + '\')">' + cat.name + '</button>'
    ).join('');
}

function loadMenu() {
    const t = translations[currentLanguage];
    document.getElementById('m-title').innerText = "🥩 " + t.all + " " + t.izgara;
    createCategoryTabs();
    filterByCategory(currentCategory);
    showDailySpecial();
    showCombos();
    showPopularItems();
    showFavorites();
    initStarRating();
    checkAndShowReviewForm();
    updateProductSelect();
    updateEditProductSelect();
}

// ===== DAILY SPECIAL =====
function getDailySpecial() {
    const specials = [
        { name: 'T-Bone Steak', orijinalFiyat: 2200, desc: '500g T-Bone steak, özel baharatlar', indirim: '%20 İndirim', indirimliFiyat: 1760 },
        { name: 'Kuzu Pirzola', orijinalFiyat: 1790, desc: '6 adet kuzu pirzola, nane soslu', indirim: '%15 İndirim', indirimliFiyat: 1521 },
        { name: 'Testi Kebap', orijinalFiyat: 890, desc: 'Testide pişmiş sebzeli et', indirim: '%10 İndirim', indirimliFiyat: 801 },
        { name: 'Antrikot Izgara', orijinalFiyat: 1450, desc: '300g özel antrikot, sebzeler ile servis', indirim: '%25 İndirim', indirimliFiyat: 1087 }
    ];
    return specials[Math.floor(Math.random() * specials.length)];
}

function showDailySpecial() {
    currentSpecial = getDailySpecial();
    const specialDiv = document.getElementById('dailySpecial');
    const specialContent = document.getElementById('specialContent');
    const t = translations[currentLanguage];
    specialContent.innerHTML = '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;"><div><h4 style="font-size:20px;margin-bottom:5px;">' + currentSpecial.name + '</h4><p style="margin-bottom:5px;">' + currentSpecial.desc + '</p><p style="font-size:18px;font-weight:bold;"><span style="text-decoration:line-through;color:rgba(0,0,0,0.5);">' + currentSpecial.orijinalFiyat + ' TL</span> <span style="color:#e74c3c;margin-left:10px;">' + currentSpecial.indirimliFiyat + ' TL</span></p></div><div><span class="discount">' + t.discount + ' ' + currentSpecial.indirim + '</span></div></div>';
    specialDiv.style.display = 'block';
}

function addSpecialToCart() {
    if (!currentUser) { alert('Sipariş vermek için önce giriş yapmalısınız!'); openModal('login'); return; }
    if (currentSpecial) {
        const item = basket.find(b => b.name === currentSpecial.name + ' (İndirimli)');
        if (item) { item.qty++; } else { basket.push({ name: currentSpecial.name + ' (İndirimli)', price: currentSpecial.indirimliFiyat, qty: 1, note: 'Günün spesiyali' }); }
        showNotification('✅ ' + currentSpecial.name + ' sepete eklendi!', 'success');
        renderCart();
    }
}

// ===== COMBOS =====
function showCombos() {
    const comboGrid = document.getElementById('comboGrid');
    const filteredCombos = currentComboFilter === 'all' ? combos : combos.filter(c => c.category === currentComboFilter);
    const t = translations[currentLanguage];
    comboGrid.innerHTML = filteredCombos.map(combo =>
        '<div class="combo-card" onclick="addComboToCart(\'' + combo.name.replace(/'/g, "\\'") + '\')">' +
        '<h4>' + combo.name + '</h4>' +
        '<div class="combo-items">' + combo.items.map(item => '• ' + item).join('<br>') + '</div>' +
        '<div class="combo-price-row"><div><span style="text-decoration:line-through;color:var(--text-secondary);font-size:11px;">' + combo.total + ' TL</span> <span class="combo-price">' + combo.comboPrice + ' TL</span></div><span class="combo-save">🔥 ' + combo.save + ' ' + t.save + '</span></div></div>'
    ).join('');
}

function filterCombos(category) {
    currentComboFilter = category;
    document.querySelectorAll('.combo-menu-tab').forEach(tab => tab.classList.remove('active'));
    event.target.classList.add('active');
    showCombos();
}

function addComboToCart(comboName) {
    if (!currentUser) { alert('Sipariş vermek için önce giriş yapmalısınız!'); openModal('login'); return; }
    const combo = combos.find(c => c.name === comboName);
    if (combo) {
        basket.push({ name: combo.name + ' (Kombinasyon)', price: combo.comboPrice, qty: 1, note: combo.items.join(', ') });
        showNotification('✅ ' + combo.name + ' kombinasyonu sepete eklendi!', 'success');
        renderCart();
    }
}

// ===== POPULAR =====
function showPopularItems() {
    const popularSection = document.getElementById('popularSection');
    const popularList = document.getElementById('popularList');
    if (popularOrders.length > 0) {
        popularList.innerHTML = popularOrders.map(item =>
            '<button class="popular-item" onclick="addPopularToCart(\'' + item.name.replace(/'/g, "\\'") + '\')">🔥 ' + item.name + ' (' + item.count + ')</button>'
        ).join('');
        popularSection.style.display = 'block';
    } else { popularSection.style.display = 'none'; }
}

function addPopularToCart(name) {
    const food = foods.find(f => f.name === name);
    if (food) addToCart(food.name, food.price);
}

function updatePopularOrders(orderItems) {
    orderItems.forEach(item => {
        let itemName = item.name.replace(' (İndirimli)', '').replace(' (Kombinasyon)', '');
        const existing = popularOrders.find(p => p.name === itemName);
        if (existing) { existing.count += item.qty; } else { popularOrders.push({ name: itemName, count: item.qty }); }
    });
    popularOrders.sort((a, b) => b.count - a.count);
    popularOrders = popularOrders.slice(0, 5);
    localStorage.setItem('popularOrders', JSON.stringify(popularOrders));
    showPopularItems();
}

// ===== FAVORITES =====
function toggleFavorite(name) {
    if (!currentUser) { alert('Favorilere eklemek için giriş yapmalısınız!'); openModal('login'); return; }
    const index = favorites.indexOf(name);
    if (index === -1) { favorites.push(name); showNotification('❤️ Favorilere eklendi!', 'success'); }
    else { favorites.splice(index, 1); showNotification('Favorilerden çıkarıldı', 'info'); }
    localStorage.setItem('favorites', JSON.stringify(favorites));
    showFavorites();
    filterByCategory(currentCategory);
}

function showFavorites() {
    const favoritesSection = document.getElementById('favoritesSection');
    const favoritesList = document.getElementById('favoritesList');
    if (favorites.length > 0 && currentUser) {
        favoritesList.innerHTML = favorites.map(name =>
            '<span class="favorite-tag" onclick="filterByFavorite(\'' + name.replace(/'/g, "\\'") + '\')">❤️ ' + name + ' <button onclick="event.stopPropagation();removeFromFavorites(\'' + name.replace(/'/g, "\\'") + '\')">×</button></span>'
        ).join('');
        favoritesSection.style.display = 'block';
    } else { favoritesSection.style.display = 'none'; }
}

function filterByFavorite(name) {
    filterByCategory('all');
    document.getElementById('searchFood').value = name;
    searchMenu();
}

function removeFromFavorites(name) {
    favorites = favorites.filter(f => f !== name);
    localStorage.setItem('favorites', JSON.stringify(favorites));
    showFavorites();
    filterByCategory(currentCategory);
}

// ===== SEARCH =====
function searchMenu() {
    const searchTerm = document.getElementById('searchFood').value.toLowerCase().trim();
    if (searchTerm === '') { filterByCategory(currentCategory); return; }
    const filtered = foods.filter(f => f.name.toLowerCase().includes(searchTerm) || f.desc.toLowerCase().includes(searchTerm) || f.categoryName.toLowerCase().includes(searchTerm));
    renderFilteredMenu(filtered);
    document.getElementById('item-count').innerText = filtered.length + ' çeşit';
}

// ===== CART =====
function addToCartWithNote(name, price) {
    if (!currentUser) { alert('Sipariş vermek için önce giriş yapmalısınız!'); openModal('login'); return; }
    const noteId = 'note-' + name.replace(/[^a-zA-Z0-9]/g, '_');
    const noteEl = document.getElementById(noteId);
    const note = noteEl ? noteEl.value : '';
    const item = basket.find(b => b.name === name);
    if (item) { item.qty++; if (note) item.note = note; } else { basket.push({ name, price, qty: 1, note: note || '' }); }
    showNotification('✅ Ürün sepete eklendi!', 'success');
    renderCart();
}

function addToCart(name, price) {
    if (!userEmail) { 
        showToast('Sipariş vermek için önce giriş yapmalısınız!', 'error');
        openModal('login'); 
        return; 
    }

    const item = basket.find(b => b.name === name);
    
    if (item) {
        item.qty = (parseInt(item.qty) || 0) + 1;
    } else {
        basket.push({ 
            name: name, 
            price: parseFloat(price), 
            qty: 1, 
            note: '' 
        });
    }
    
    showToast(`${name} sepete eklendi`, 'success');
    renderCart();
}

function renderCart() {
    const cartList = document.getElementById('cart-list');
    const total = basket.reduce((a, b) => a + (b.price * b.qty), 0);
    const clearCartBtn = document.getElementById('clearCartBtn');
    const confirmBtn = document.getElementById('confirmOrderBtn');
    const t = translations[currentLanguage];
    if (basket.length === 0) {
        cartList.innerHTML = '<div class="empty-cart"><div class="empty-cart-icon">🥩</div><div>' + t.emptyCart + '</div><div style="font-size:12px;margin-top:5px;">' + t.discover + '</div></div>';
        if (clearCartBtn) clearCartBtn.style.display = 'none';
        confirmBtn.disabled = true;
    } else {
        cartList.innerHTML = basket.map(item =>
            '<div class="cart-item"><div class="cart-item-main"><div class="cart-item-info"><div class="cart-item-name">' + item.name + '</div><div class="cart-item-price">' + item.price + ' TL</div></div><div class="cart-item-actions"><div class="cart-item-qty"><button class="qty-btn minus" onclick="updateQuantity(\'' + item.name.replace(/'/g, "\\'") + '\',-1)">−</button><span class="qty-value">' + item.qty + '</span><button class="qty-btn plus" onclick="updateQuantity(\'' + item.name.replace(/'/g, "\\'") + '\',1)">+</button></div><button class="remove-item-btn" onclick="removeFromCart(\'' + item.name.replace(/'/g, "\\'") + '\')">🗑️</button></div></div>' + (item.note ? '<div class="cart-item-note">📝 Not: ' + item.note + '</div>' : '') + '</div>'
        ).join('');
        if (clearCartBtn) clearCartBtn.style.display = 'inline-block';
        confirmBtn.disabled = false;
    }
    document.getElementById('total-price').innerText = total;
}

function updateQuantity(name, change) {
    const item = basket.find(b => b.name === name);
    if (item) { item.qty += change; if (item.qty <= 0) removeFromCart(name); else renderCart(); }
}

function removeFromCart(name) { basket = basket.filter(b => b.name !== name); renderCart(); }

function clearCart() {
    if (basket.length > 0 && confirm('Sepetinizdeki tüm ürünleri silmek istediğinize emin misiniz?')) { basket = []; renderCart(); }
}

async function confirmOrder() {
    if (basket.length === 0) {
        showToast('Sepetiniz boş!', 'error');
        return;
    }

    if (!userEmail || !userName) {
        showToast('Lütfen önce giriş yapınız!', 'error');
        openModal('login');
        return;
    }

    // Sepet özetini oluştur (qty kullanıyoruz)
    const itemsList = basket.map(item => {
        const qty = parseInt(item.qty) || 1;
        let str = `${item.name} x${qty}`;
        if (item.note && item.note.trim() !== '') {
            str += ` (${item.note})`;
        }
        return str;
    }).join(', ');

    // Toplam tutarı hesapla (renderCart ile aynı mantık)
    const totalPrice = basket.reduce((sum, item) => {
        const price = parseFloat(item.price) || 0;
        const qty = parseInt(item.qty) || 1;
        return sum + (price * qty);
    }, 0);

    console.log("%c=== SİPARİŞ GÖNDERİLİYOR ===", "color: orange; font-weight: bold");
    console.log("userEmail:", userEmail);
    console.log("userName:", userName);
    console.log("items:", itemsList);
    console.log("total:", totalPrice);

    if (totalPrice <= 0) {
        showToast('Sepette geçersiz tutar tespit edildi!', 'error');
        return;
    }

    try {
        showToast('Sipariş gönderiliyor...', 'info');

        const response = await fetch('api.php?action=order', {
            method: 'POST',
            headers: { 
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify({
                userEmail: userEmail.trim(),
                userName: userName.trim(),
                items: itemsList,
                total: totalPrice
            })
        });

        const text = await response.text();
        console.log("Ham cevap:", text);

        let data;
        try {
            data = JSON.parse(text);
        } catch (e) {
            console.error("JSON parse hatası:", e);
            data = { success: false, message: "Sunucu geçersiz yanıt verdi" };
        }

        console.log("İşlenmiş cevap:", data);

        if (data.success) {
            showToast(`✅ Siparişiniz alındı! Yeni bakiyeniz: ${data.newBalance} TL`, 'success');
            
            basket = [];
            renderCart();                    // Sepeti temizle

            if (currentUser) {
                currentUser.balance = parseFloat(data.newBalance) || currentUser.balance;
                localStorage.setItem('currentUser', JSON.stringify(currentUser));
            }
        } else {
            showToast('❌ ' + (data.message || 'Sipariş oluşturulamadı'), 'error');
        }
    } catch (error) {
        console.error('Sipariş hatası:', error);
        showToast('❌ Sunucuya bağlanılamadı. Lütfen sayfayı yenileyin.', 'error');
    }
}
// ===== AI ASSISTANT =====
function askAI(type) {
    const aiResponse = document.getElementById('aiResponse');
    const aiResponseTitle = document.getElementById('aiResponseTitle');
    const aiResponseList = document.getElementById('aiResponseList');
    let recommendations = [];
    let title = '';
    switch (type) {
        case 'budget': title = '💰 Bütçe dostu öneriler (500 TL altı)'; recommendations = foods.filter(f => f.price < 500).slice(0, 5); break;
        case 'popular': title = '🔥 En popüler yemekler'; recommendations = popularOrders.length > 0 ? popularOrders.slice(0, 5).map(p => foods.find(f => f.name === p.name)).filter(f => f) : foods.filter(f => f.category === 'izgara' || f.category === 'kebap').slice(0, 5); break;
        case 'light': title = '🥗 Hafif yemekler (500 kalori altı)'; recommendations = foods.filter(f => { const n = nutritionInfo[f.name]; return n && n.calories < 500; }).slice(0, 5); break;
        case 'heavy': title = '🍖 Doyurucu yemekler (800 kalori üstü)'; recommendations = foods.filter(f => { const n = nutritionInfo[f.name]; return n && n.calories > 800; }).slice(0, 5); break;
        case 'romantic': title = '🌹 Romantik akşam için öneriler'; recommendations = foods.filter(f => f.price > 1000 && f.category !== 'corba' && f.category !== 'salata').slice(0, 5); break;
        case 'surprise': title = '🎲 Sürpriz öneri!'; recommendations = [foods[Math.floor(Math.random() * foods.length)]]; break;
    }
    if (recommendations.length === 0) recommendations = foods.slice(0, 5);
    aiResponseTitle.innerText = title;
    aiResponseList.innerHTML = recommendations.map(food =>
        '<div class="ai-response-item"><span class="ai-response-name">' + food.name + '</span><span class="ai-response-price">' + food.price + ' TL</span><button class="ai-add-btn" onclick="addToCart(\'' + food.name.replace(/'/g, "\\'") + '\',' + food.price + ')">➕</button></div>'
    ).join('');
    aiResponse.style.display = 'block';
}

// ===== REVIEWS =====
function initStarRating() {
    document.querySelectorAll('#starRating .star').forEach(star => {
        star.addEventListener('mouseover', function() { highlightStars(this.dataset.rating); });
        star.addEventListener('mouseout', function() { highlightStars(selectedRating); });
        star.addEventListener('click', function() { selectedRating = parseInt(this.dataset.rating); highlightStars(selectedRating); });
    });
    document.querySelectorAll('#editStarRating .star').forEach(star => {
        star.addEventListener('mouseover', function() { highlightEditStars(this.dataset.rating); });
        star.addEventListener('mouseout', function() { highlightEditStars(editSelectedRating); });
        star.addEventListener('click', function() { editSelectedRating = parseInt(this.dataset.rating); highlightEditStars(editSelectedRating); });
    });
}

function highlightStars(rating) {
    document.querySelectorAll('#starRating .star').forEach((star, i) => { star.innerHTML = i < rating ? '★' : '☆'; star.style.color = i < rating ? '#FFD700' : 'var(--border-color)'; });
}

function highlightEditStars(rating) {
    document.querySelectorAll('#editStarRating .star').forEach((star, i) => { star.innerHTML = i < rating ? '★' : '☆'; star.style.color = i < rating ? '#FFD700' : 'var(--border-color)'; });
}

function updateProductSelect() {
    const select = document.getElementById('reviewProduct');
    if (!select) return;
    const t = translations[currentLanguage];
    select.innerHTML = '<option value="">' + t.selectProduct + '</option>' + foods.map(f => '<option value="' + f.name + '">' + f.name + '</option>').join('');
}

function updateEditProductSelect() {
    const select = document.getElementById('editReviewProduct');
    if (!select) return;
    const t = translations[currentLanguage];
    select.innerHTML = '<option value="">' + t.selectProduct + '</option>' + foods.map(f => '<option value="' + f.name + '">' + f.name + '</option>').join('');
}

function submitReview() {
    if (!currentUser) { showReviewModal('Yorum yapmak için giriş yapmalısınız!'); return; }
    const product = document.getElementById('reviewProduct').value;
    const comment = document.getElementById('reviewText').value;
    if (!product) { showReviewModal('Lütfen bir ürün seçin!'); return; }
    if (selectedRating === 0) { showReviewModal('Lütfen puan verin!'); return; }
    if (comment.length < 10) { showReviewModal('Yorumunuz en az 10 karakter olmalıdır!'); return; }
    
    fetch('http://localhost/blackangus/api.php?action=review', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            userName: currentUser,
            rating: selectedRating,
            productName: product,
            comment: comment
        })
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            reviews.push({ id: Date.now(), userName: currentUser, rating: selectedRating, productName: product, comment, date: new Date().toLocaleString('tr-TR'), replies: [] });
            localStorage.setItem('reviews', JSON.stringify(reviews));
            selectedRating = 0; highlightStars(0);
            document.getElementById('reviewProduct').value = '';
            document.getElementById('reviewText').value = '';
            updateReviewsDisplay();
            showReviewModal('Yorumunuz başarıyla gönderildi! Teşekkür ederiz.');
            if (isAdmin) updateAdminPanel();
        } else {
            alert('Yorum gönderilemedi: ' + data.message);
        }
    })
    .catch(error => {
        console.error('Yorum hatası:', error);
        reviews.push({ id: Date.now(), userName: currentUser, rating: selectedRating, productName: product, comment, date: new Date().toLocaleString('tr-TR'), replies: [] });
        localStorage.setItem('reviews', JSON.stringify(reviews));
        selectedRating = 0; highlightStars(0);
        document.getElementById('reviewProduct').value = '';
        document.getElementById('reviewText').value = '';
        updateReviewsDisplay();
        showReviewModal('Yorumunuz kaydedildi! (Çevrimdışı mod)');
        if (isAdmin) updateAdminPanel();
    });
}

function updateReviewsDisplay() {
    const reviewsList = document.getElementById('reviewsList');
    const totalReviews = document.getElementById('totalReviews');
    const avgRating = document.getElementById('avgRating');
    const ratingBars = document.getElementById('ratingBars');
    const t = translations[currentLanguage];
    totalReviews.innerText = reviews.length + ' ' + t.review;
    const avg = reviews.reduce((sum, r) => sum + r.rating, 0) / (reviews.length || 1);
    avgRating.innerText = avg.toFixed(1);
    updateStars('avgStars', avg);
    let barHtml = '';
    for (let i = 5; i >= 1; i--) {
        const count = reviews.filter(r => r.rating === i).length;
        const percentage = reviews.length ? (count / reviews.length * 100) : 0;
        barHtml += '<div class="rating-bar-item"><span class="rating-label">' + i + ' ' + t.stars + '</span><div class="bar-container"><div class="bar-fill" style="width:' + percentage + '%"></div></div><span class="rating-count">' + count + '</span></div>';
    }
    ratingBars.innerHTML = barHtml;
    if (reviews.length === 0) { reviewsList.innerHTML = '<div class="no-reviews">' + t.noReviews + '</div>'; return; }
    reviewsList.innerHTML = reviews.sort((a, b) => new Date(b.date) - new Date(a.date)).map(review =>
        '<div class="review-item"><div class="review-header"><div class="reviewer-info"><span class="reviewer-name ' + (review.userName.includes('Admin') ? 'admin' : '') + '">' + review.userName + '</span><span class="review-date">' + review.date + '</span></div><div class="review-rating">' + Array(5).fill(0).map((_, i) => '<span class="star ' + (i < review.rating ? '' : 'empty') + '">★</span>').join('') + '</div></div><div class="review-text">' + review.comment + '</div><div class="review-product">' + review.productName + '</div>' +
        (review.replies && review.replies.length > 0 ? review.replies.map(reply => '<div class="review-reply"><div class="review-header"><div class="reviewer-info"><span class="reviewer-name admin">' + reply.userName + ' (Admin)</span><span class="review-date">' + reply.date + '</span></div></div><div class="review-text">' + reply.comment + '</div></div>').join('') : '') +
        ((currentUser === review.userName || isAdmin) ? '<div class="review-actions">' + (currentUser === review.userName ? '<button class="edit-btn" onclick="editReview(' + review.id + ')">✏️</button>' : '') + (isAdmin ? '<button class="reply-btn" onclick="openReplyModal(' + review.id + ',\'' + review.userName.replace(/'/g, "\\'") + '\')">💬</button><button class="delete-btn" onclick="deleteReview(' + review.id + ')">🗑️</button>' : '') + '</div>' : '') +
        '</div>'
    ).join('');
}

function updateStars(containerId, rating) {
    const container = document.getElementById(containerId);
    if (!container) return;
    const stars = container.children;
    for (let i = 0; i < 5; i++) { stars[i].className = i < Math.floor(rating) ? 'star' : 'star empty'; }
}

function openReplyModal(reviewId, userName) {
    document.getElementById('replyReviewId').value = reviewId;
    document.getElementById('replyToInfo').innerText = userName + ' cevap ver:';
    document.getElementById('replyText').value = '';
    document.getElementById('replyModal').style.display = 'flex';
}

function submitReply() {
    const reviewId = parseInt(document.getElementById('replyReviewId').value);
    const replyText = document.getElementById('replyText').value;
    if (!replyText || replyText.length < 3) { alert('Lütfen bir cevap yazın!'); return; }
    const review = reviews.find(r => r.id === reviewId);
    if (review) {
        if (!review.replies) review.replies = [];
        review.replies.push({ userName: currentUser || 'Admin', comment: replyText, date: new Date().toLocaleString('tr-TR') });
        localStorage.setItem('reviews', JSON.stringify(reviews));
        updateReviewsDisplay();
        if (isAdmin) updateAdminPanel();
        closeReplyModal();
        showNotification('✅ Cevabınız gönderildi!', 'success');
    }
}

function closeReplyModal() { document.getElementById('replyModal').style.display = 'none'; }

function editReview(id) {
    const review = reviews.find(r => r.id === id);
    if (review && (review.userName === currentUser || isAdmin)) {
        document.getElementById('editReviewId').value = review.id;
        document.getElementById('editReviewProduct').value = review.productName;
        document.getElementById('editReviewText').value = review.comment;
        editSelectedRating = review.rating;
        highlightEditStars(editSelectedRating);
        document.getElementById('editReviewModal').style.display = 'flex';
    }
}

function saveEditedReview() {
    const id = parseInt(document.getElementById('editReviewId').value);
    const product = document.getElementById('editReviewProduct').value;
    const comment = document.getElementById('editReviewText').value;
    if (!product) { alert('Lütfen bir ürün seçin!'); return; }
    if (editSelectedRating === 0) { alert('Lütfen puan verin!'); return; }
    if (comment.length < 10) { alert('Yorumunuz en az 10 karakter olmalıdır!'); return; }
    const review = reviews.find(r => r.id === id);
    if (review) {
        review.productName = product; review.comment = comment; review.rating = editSelectedRating;
        review.date = new Date().toLocaleString('tr-TR') + ' (Düzenlendi)';
        localStorage.setItem('reviews', JSON.stringify(reviews));
        updateReviewsDisplay();
        closeEditModal();
        showNotification('✅ Yorumunuz güncellendi!', 'success');
    }
}

function closeEditModal() { document.getElementById('editReviewModal').style.display = 'none'; }

function deleteReview(id) {
    if (confirm('Bu yorumu silmek istediğinize emin misiniz?')) {
        reviews = reviews.filter(r => r.id !== id);
        localStorage.setItem('reviews', JSON.stringify(reviews));
        updateReviewsDisplay();
        if (isAdmin) updateAdminPanel();
        showNotification('✅ Yorum silindi!', 'success');
    }
}

function showReviewModal(message) { document.getElementById('reviewModalMessage').innerText = message; document.getElementById('reviewModal').style.display = 'flex'; }
function closeReviewModal() { document.getElementById('reviewModal').style.display = 'none'; }
function checkAndShowReviewForm() { document.getElementById('reviewFormContainer').style.display = currentUser ? 'block' : 'none'; }

// ===== AUTH =====
function openModal(m) {
    mode = m;
    document.getElementById('modalOverlay').style.display = 'flex';
    const t = translations[currentLanguage];
    document.getElementById('modalTitle').innerText = m === 'login' ? t.loginTitle : t.registerTitle;
    document.getElementById('authActionBtn').innerText = m === 'login' ? t.login : t.register;
    document.getElementById('auth-name').style.display = m === 'login' ? 'none' : 'block';
}

function closeModal() {
    document.getElementById('modalOverlay').style.display = 'none';
    document.getElementById('auth-name').value = '';
    document.getElementById('auth-email').value = '';
    document.getElementById('auth-pass').value = '';
}

// ====================== AUTH - GİRİŞ / KAYIT ======================
// ====================== GİRİŞ / KAYIT ======================
async function finishAuth() {
    const nameField = document.getElementById('auth-name');
    const emailField = document.getElementById('auth-email');
    const passField = document.getElementById('auth-pass');

    const email = emailField.value.trim();
    const password = passField.value.trim();
    const name = mode === 'register' ? (nameField ? nameField.value.trim() : '') : '';

    if (!email || !password) {
        alert('❌ E-posta ve şifre alanları zorunludur!');
        return;
    }

    if (mode === 'register') {
        if (!name) {
            alert('❌ Kayıt için Ad Soyad zorunludur!');
            return;
        }
        if (password.length < 6) {
            alert('❌ Şifre en az 6 karakter olmalıdır!');
            return;
        }
    }

    const action = mode === 'login' ? 'login' : 'register';
    const apiUrl = `api.php?action=${action}`;

    try {
        const response = await fetch(apiUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(mode === 'register' ? { name, email, password } : { email, password })
        });

        const data = await response.json();

        if (data.success) {
            if (mode === 'login') {
                currentUser = data.user;
                userName = data.user.full_name;
                userEmail = data.user.email;
                isAdmin = !!data.user.isAdmin;

                // Kalıcı oturum için kaydet
                localStorage.setItem('currentUser', JSON.stringify(currentUser));
                localStorage.setItem('userName', userName);
                localStorage.setItem('userEmail', userEmail);
                localStorage.setItem('isAdmin', isAdmin);

                updateUIAfterLogin();
                closeModal();
                showNotification(`✅ Hoş geldin, ${userName.split(' ')[0]}!`, 'success');
            } else {
                closeModal();
                showNotification('✅ Kayıt başarılı! Şimdi giriş yapabilirsiniz.', 'success');
                setTimeout(() => openModal('login'), 800);
            }
        } else {
            alert('❌ ' + (data.message || 'İşlem başarısız oldu.'));
        }
    } catch (error) {
        console.error('Auth hatası:', error);
        alert('❌ Sunucu ile bağlantı kurulamadı. Lütfen tekrar deneyin.');
    }
}

function updateUIAfterLogin() {
    // Giriş yapmış butonları göster
    document.getElementById('loginBtn').style.display = 'none';
    document.getElementById('regBtn').style.display = 'none';
    document.getElementById('logoutBtn').style.display = 'inline-block';
    
    // Hoş geldin mesajı
    document.getElementById('welcome-msg').innerHTML = `Hoş geldin, ${userName.split(' ')[0]}!`;

    // Admin butonu
    const adminBtn = document.getElementById('adminBtn');
    if (isAdmin) {
        adminBtn.style.display = 'inline-block';
    } else {
        adminBtn.style.display = 'none';
    }

    // ========== ÖNEMLİ DEĞİŞİKLİK BURADA ==========
    const myOrdersBtn = document.getElementById('myOrdersBtn');
    if (myOrdersBtn) {
        if (isAdmin) {
            myOrdersBtn.style.display = 'none';        // Admin ise gizle
        } else {
            myOrdersBtn.style.display = 'inline-block'; // Normal kullanıcı ise göster
        }
    }
}

function logout() {
    localStorage.removeItem('currentUser');
    localStorage.removeItem('userName');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('isAdmin');
    
    currentUser = null;
    userEmail = "";
    userName = "";
    isAdmin = false;
    const myOrdersBtn = document.getElementById('myOrdersBtn');
    if (myOrdersBtn) myOrdersBtn.style.display = 'none';
    
    basket = [];
    updateCartDisplay();
    
    document.getElementById('loginBtn').style.display = 'inline-block';
    document.getElementById('regBtn').style.display = 'inline-block';
    document.getElementById('logoutBtn').style.display = 'none';
    document.getElementById('adminBtn').style.display = 'none';
    document.getElementById('welcome-msg').textContent = '';
    
    showToast('Çıkış yapıldı.', 'info');
}

// ===== RESERVATION =====
// ===== RESERVASYON ÇAKIŞMASI KONTROLÜ =====
function isTableReserved(tableNumber, date, time) {
    // Aynı masa için rezervasyonları kontrol et
    const conflictingReservations = reservations.filter(res => 
        res.tableNumber == tableNumber && 
        res.date === date &&
        res.status !== 'İptal' // İptal edilenleri sayma
    );
    
    if (conflictingReservations.length === 0) return false;
    
    // Seçilen saat ile mevcut rezervasyonları karşılaştır
    const selectedTime = time;
    const [selectedHour, selectedMinute] = selectedTime.split(':').map(Number);
    const selectedTotalMinutes = selectedHour * 60 + selectedMinute;
    
    for (let res of conflictingReservations) {
        const [resHour, resMinute] = res.time.split(':').map(Number);
        const resTotalMinutes = resHour * 60 + resMinute;
        
        // Saat farkı 2 saatten az ise çakışma var (yemek süresi ortalama 2 saat)
        const timeDiff = Math.abs(selectedTotalMinutes - resTotalMinutes);
        if (timeDiff < 120) {
            return res; // Çakışan rezervasyonu döndür
        }
    }
    
    return false;
}

// ===== RESERVATION (GÜNCELLENMİŞ - ÇAKIŞMA KONTROLLÜ) =====
function makeReservation() {
    const name = document.getElementById('resName').value;
    const phone = document.getElementById('resPhone').value;
    const email = document.getElementById('resEmail').value;
    const date = document.getElementById('resDate').value;
    const time = document.getElementById('resTime').value;
    const guests = document.getElementById('resGuests').value;
    const notes = document.getElementById('resNotes').value;
    const selectedTableNumber = document.getElementById('selectedTableNumber').value;
    const selectedTableZone = document.getElementById('selectedTableZone').value;
    
    // Boş alan kontrolü
    if (!name || !phone || !email || !date || !time || !guests) {
        showToast('Lütfen tüm alanları doldurun!', 'error');
        return;
    }
    
    // E-posta formatı kontrolü
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showToast('Geçerli bir e-posta adresi girin!', 'error');
        return;
    }
    
    // Telefon kontrolü (basit)
    if (phone.length < 10) {
        showToast('Geçerli bir telefon numarası girin!', 'error');
        return;
    }
    
    // Saat kontrolü (07:00 - 03:00)
    const [hours, minutes] = time.split(':').map(Number);
    const isLateNight = hours >= 0 && hours < 3;
    const isNormalHours = hours >= 7 && hours <= 23;
    
    if (!isLateNight && !isNormalHours) {
        showToast('❌ Rezervasyon saatleri 07:00 - 03:00 arasındadır!', 'error');
        return;
    }
    
    // Tarih kontrolü (geçmiş tarih seçilemez)
    const selectedDate = new Date(date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (selectedDate < today) {
        showToast('❌ Geçmiş bir tarih için rezervasyon yapamazsınız!', 'error');
        return;
    }
    
    if (!selectedTableNumber) {
        showToast('Lütfen bir masa seçin!', 'error');
        return;
    }
    
    // ===== REZERVASYON ÇAKIŞMASI KONTROLÜ =====
    const conflictingRes = isTableReserved(selectedTableNumber, date, time);
    
    if (conflictingRes) {
        // Çakışan rezervasyon var
        const conflictMessage = `⚠️ Masa ${selectedTableNumber} bu tarih ve saatte dolu!\n\n` +
            `📅 Mevcut rezervasyon: ${conflictingRes.time}\n` +
            `👤 Misafir: ${conflictingRes.name}\n` +
            `👥 Kişi sayısı: ${conflictingRes.guests}\n\n` +
            `Lütfen başka bir masa veya saat seçin.`;
        
        showToast(`❌ Masa ${selectedTableNumber} bu saatte dolu!`, 'error');
        alert(conflictMessage);
        return;
    }
    
    // Masa durumunu kontrol et (anlık dolu mu?)
    const table = tables.find(t => t.id == selectedTableNumber);
    if (table && table.status === 'occupied') {
        showToast('❌ Seçtiğiniz masa şu anda dolu! Lütfen başka bir masa seçin.', 'error');
        return;
    }
    
    // Rezervasyonu kaydet
    if (table) table.status = 'occupied';
    
    const reservationData = {
        name, phone, email, date, time, guests, 
        tableNumber: selectedTableNumber, 
        tableZone: selectedTableZone, 
        notes,
        status: 'Onay Bekliyor',
        date_created: new Date().toLocaleString('tr-TR')
    };
    
    fetch('http://localhost/blackangus/api.php?action=reservation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            name, phone, email, date, time, guests, 
            tableNumber: selectedTableNumber, 
            tableZone: selectedTableZone, 
            notes
        })
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            reservations.push({ id: Date.now(), ...reservationData });
            localStorage.setItem('reservations', JSON.stringify(reservations));
            
            // Formu temizle
            document.getElementById('resName').value = '';
            document.getElementById('resPhone').value = '';
            document.getElementById('resEmail').value = '';
            document.getElementById('resDate').value = '';
            document.getElementById('resTime').value = '';
            document.getElementById('resGuests').value = '';
            document.getElementById('resNotes').value = '';
            document.getElementById('selectedTableNumber').value = '';
            document.getElementById('selectedTableZone').value = '';
            selectedTable = null;
            
            renderTableMap();
            showToast(`✅ Masa ${selectedTableNumber} için rezervasyon talebiniz alındı!`, 'success');
            if (isAdmin) updateAdminPanel();
        } else {
            showToast('Rezervasyon gönderilemedi: ' + data.message, 'error');
        }
    })
    .catch(error => {
        console.error('Rezervasyon hatası:', error);
        
        // Çevrimdışı modda da kaydet
        reservations.push({ id: Date.now(), ...reservationData });
        localStorage.setItem('reservations', JSON.stringify(reservations));
        
        document.getElementById('resName').value = '';
        document.getElementById('resPhone').value = '';
        document.getElementById('resEmail').value = '';
        document.getElementById('resDate').value = '';
        document.getElementById('resTime').value = '';
        document.getElementById('resGuests').value = '';
        document.getElementById('resNotes').value = '';
        document.getElementById('selectedTableNumber').value = '';
        document.getElementById('selectedTableZone').value = '';
        selectedTable = null;
        
        renderTableMap();
        showToast(`✅ Masa ${selectedTableNumber} için rezervasyon talebiniz alındı! (Çevrimdışı)`, 'success');
        if (isAdmin) updateAdminPanel();
    });
}

// ===== ADMIN PANEL =====
function checkAdminStatus() {
    if (currentUser && (userEmail === 'admin@blackangus.com' || isAdmin)) {
        document.getElementById('adminBtn').style.display = 'inline-block';
        document.getElementById('adminPanel').style.display = 'block';
        updateAdminPanel();
    } else {
        document.getElementById('adminBtn').style.display = 'none';
        document.getElementById('adminPanel').style.display = 'none';
    }
}

function toggleAdminPanel() {
    const panel = document.getElementById('adminPanel');
    panel.style.display = panel.style.display === 'none' ? 'block' : 'none';
    if (panel.style.display === 'block') {
        updateAdminPanel();
    }
}
function showAdminTab(tabName) {
    // Aktif tab'ı güncelle
    document.querySelectorAll('.admin-tab').forEach(tab => tab.classList.remove('active'));
    const activeTab = event ? event.target : document.querySelector(`.admin-tab[onclick="showAdminTab('${tabName}')"]`);
    if (activeTab) activeTab.classList.add('active');

    // Tüm içerikleri gizle
    document.querySelectorAll('.admin-tab-content').forEach(content => content.style.display = 'none');

    // İstenen tab'ı göster
    const contentId = 'admin' + tabName.charAt(0).toUpperCase() + tabName.slice(1);
    const contentElement = document.getElementById(contentId);
    if (contentElement) {
        contentElement.style.display = 'block';
    }

    // Özel işlemler
    if (tabName === 'orders') {
        loadAdminOrders();        // Siparişleri yükle + dropdown'ları göster
    } 
    else if (tabName === 'users') {
        updateAdminUsers();
    } 
    else if (tabName === 'reservations') {
        // Rezervasyonları yükleme fonksiyonu varsa buraya eklenebilir
    } 
    else if (tabName === 'reviews') {
        // Yorumları yükleme
    } 
    else if (tabName === 'tables') {
        updateAdminTables();
    }

    // Genel admin panel güncellemesi
    updateAdminPanel();
}

function updateAdminPanel() {
    updateAdminStats();
    updateAdminOrders();
    updateAdminReservations();
    updateAdminReviews();
    updateAdminUsers();
    updateAdminTables();
    updateAdminMenu();
}

function updateAdminStats() {
    const t = translations[currentLanguage];
    
    const totalOrders = orders.length;
    const totalRevenue = orders.reduce((sum, order) => sum + (order.total || 0), 0);
    const avgOrder = totalOrders > 0 ? (totalRevenue / totalOrders).toFixed(0) : 0;
    const activeReservations = reservations.filter(r => r.status === 'Onay Bekliyor' || r.status === 'Onaylandı').length;
    
    const productCounts = {};
    orders.forEach(order => {
        if (order.items) {
            const items = order.items.split(', ');
            items.forEach(item => {
                const match = item.match(/(\d+)x (.+?)(?:\s*\(.*\))?$/);
                if (match) {
                    const qty = parseInt(match[1]);
                    const name = match[2].replace(' (İndirimli)', '').replace(' (Kombinasyon)', '');
                    productCounts[name] = (productCounts[name] || 0) + qty;
                }
            });
        }
    });
    
    const popularProducts = Object.entries(productCounts)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5)
        .map(([name, count]) => `${name} (${count})`)
        .join(', ') || 'Henüz veri yok';
    
    const statsHtml = `
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 15px; margin-bottom: 25px;">
            <div style="background: var(--bg-primary); padding: 20px; border-radius: 15px; border-left: 4px solid #3498db;">
                <div style="font-size: 14px; color: var(--text-secondary);">📦 ${t.totalOrders}</div>
                <div style="font-size: 28px; font-weight: 800; color: #3498db;">${totalOrders}</div>
            </div>
            <div style="background: var(--bg-primary); padding: 20px; border-radius: 15px; border-left: 4px solid #27ae60;">
                <div style="font-size: 14px; color: var(--text-secondary);">💰 ${t.totalRevenue}</div>
                <div style="font-size: 28px; font-weight: 800; color: #27ae60;">${totalRevenue} TL</div>
            </div>
            <div style="background: var(--bg-primary); padding: 20px; border-radius: 15px; border-left: 4px solid #f39c12;">
                <div style="font-size: 14px; color: var(--text-secondary);">📊 ${t.avgOrder}</div>
                <div style="font-size: 28px; font-weight: 800; color: #f39c12;">${avgOrder} TL</div>
            </div>
            <div style="background: var(--bg-primary); padding: 20px; border-radius: 15px; border-left: 4px solid #9b59b6;">
                <div style="font-size: 14px; color: var(--text-secondary);">📅 ${t.activeReservations}</div>
                <div style="font-size: 28px; font-weight: 800; color: #9b59b6;">${activeReservations}</div>
            </div>
        </div>
        <div style="background: var(--bg-primary); padding: 15px; border-radius: 10px; margin-bottom: 25px;">
            <div style="font-weight: 600; margin-bottom: 10px;">🔥 ${t.popularProducts}</div>
            <div style="color: var(--text-secondary);">${popularProducts}</div>
        </div>
    `;
    
    const adminOrders = document.getElementById('adminOrders');
    if (!document.getElementById('adminStats')) {
        const statsDiv = document.createElement('div');
        statsDiv.id = 'adminStats';
        statsDiv.innerHTML = statsHtml;
        adminOrders.parentNode.insertBefore(statsDiv, adminOrders);
    } else {
        document.getElementById('adminStats').innerHTML = statsHtml;
    }
}

function updateAdminOrders() {
    const list = document.getElementById('adminOrdersList');
    const t = translations[currentLanguage];
    
    if (orders.length === 0) {
        list.innerHTML = '<tr><td colspan="7" style="text-align: center; padding: 30px;">📭 Henüz sipariş yok</td></tr>';
        return;
    }
    
    list.innerHTML = orders.sort((a, b) => new Date(b.date) - new Date(a.date)).map(order =>
        '<tr>' +
        '<td>#' + order.id + '</td>' +
        '<td>' + (order.userName || 'Misafir') + '</td>' +
        '<td style="max-width: 200px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;" title="' + order.items + '">' + order.items + '</td>' +
        '<td style="font-weight: 700; color: var(--gold);">' + order.total + ' TL</td>' +
        '<td>' + order.date + '</td>' +
        '<td>' +
            '<span class="status-badge ' + (order.status || 'hazırlanıyor').toLowerCase().replace(/ /g, '-') + '">' +
                (order.status || 'Hazırlanıyor') +
            '</span>' +
        '</td>' +
        '<td>' +
            '<select onchange="updateOrderStatus(' + order.id + ', this.value)" style="padding: 5px; border-radius: 5px; background: var(--bg-primary); color: var(--text-primary); border: 1px solid var(--border-color);">' +
                '<option value="Hazırlanıyor" ' + (order.status === 'Hazırlanıyor' ? 'selected' : '') + '>⏳ Hazırlanıyor</option>' +
                '<option value="Pişiyor" ' + (order.status === 'Pişiyor' ? 'selected' : '') + '>🔥 Pişiyor</option>' +
                '<option value="Serviste" ' + (order.status === 'Serviste' ? 'selected' : '') + '>🚗 Serviste</option>' +
                '<option value="Teslim Edildi" ' + (order.status === 'Teslim Edildi' ? 'selected' : '') + '>✅ Teslim Edildi</option>' +
            '</select>' +
            '<button class="admin-btn delete" onclick="deleteOrder(' + order.id + ')" style="margin-left: 5px;">🗑️</button>' +
        '</td>' +
        '</tr>'
    ).join('');
}

function updateOrderStatus(orderId, newStatus) {
    const order = orders.find(o => o.id === orderId);
    if (order) {
        order.status = newStatus;
        localStorage.setItem('orders', JSON.stringify(orders));
        updateAdminOrders();
        showNotification('✅ Sipariş durumu güncellendi!', 'success');
    }
}

function deleteOrder(orderId) {
    if (confirm('Bu siparişi silmek istediğinize emin misiniz?')) {
        orders = orders.filter(o => o.id !== orderId);
        localStorage.setItem('orders', JSON.stringify(orders));
        updateAdminPanel();
        showNotification('✅ Sipariş silindi!', 'success');
    }
}

function updateAdminReservations() {
    const list = document.getElementById('adminReservationsList');
    const t = translations[currentLanguage];
    
    if (reservations.length === 0) {
        list.innerHTML = '<tr><td colspan="10" style="text-align: center; padding: 30px;">📭 Henüz rezervasyon yok</td></tr>';
        return;
    }
    
    // Tarihe göre sırala (en yakın önce)
    const sortedReservations = [...reservations].sort((a, b) => {
        const dateA = new Date(`${a.date} ${a.time}`);
        const dateB = new Date(`${b.date} ${b.time}`);
        return dateA - dateB;
    });
    
    list.innerHTML = sortedReservations.map(res => {
        let zoneText = res.tableZone === 'indoor' ? t.indoor : res.tableZone === 'outdoor' ? t.outdoor : t.private;
        
        // Çakışma uyarısı için (aynı masa, aynı tarih, yakın saat)
        let conflictWarning = '';
        const sameTableRes = reservations.filter(r => 
            r.tableNumber === res.tableNumber && 
            r.date === res.date && 
            r.id !== res.id &&
            r.status !== 'İptal'
        );
        
        if (sameTableRes.length > 0) {
            conflictWarning = '<span style="color: #e74c3c; margin-left: 5px;" title="Bu masa için başka rezervasyon var!">⚠️</span>';
        }
        
        return '<tr>' +
            '<td>#' + res.id + '</td>' +
            '<td>' + res.name + conflictWarning + '</td>' +
            '<td>' + res.phone + '</td>' +
            '<td>' + res.date + '</td>' +
            '<td>' + res.time + '</td>' +
            '<td>' + res.guests + '</td>' +
            '<td><strong>' + (res.tableNumber || '-') + '</strong></td>' +
            '<td>' + zoneText + '</td>' +
            '<td><span class="status-badge ' + (res.status === 'Onaylandı' ? 'onaylandi' : res.status === 'İptal' ? 'iptal' : 'onay-bekliyor') + '">' + (res.status || 'Onay Bekliyor') + '</span></td>' +
            '<td>' +
                '<button class="admin-btn approve" onclick="updateReservationStatus(' + res.id + ', \'Onaylandı\')">✓</button>' +
                '<button class="admin-btn reject" onclick="updateReservationStatus(' + res.id + ', \'İptal\')">✗</button>' +
                '<button class="admin-btn delete" onclick="deleteReservation(' + res.id + ')">🗑️</button>' +
            '</td>' +
            '</tr>';
    }).join('');
}

function updateReservationStatus(id, status) {
    const res = reservations.find(r => r.id === id);
    if (res) {
        res.status = status;
        localStorage.setItem('reservations', JSON.stringify(reservations));
        updateAdminReservations();
        renderTableMap();
        showNotification('✅ Rezervasyon ' + (status === 'Onaylandı' ? 'onaylandı' : 'iptal edildi') + '!', 'success');
    }
}

function deleteReservation(id) {
    if (confirm('Bu rezervasyonu silmek istediğinize emin misiniz?')) {
        reservations = reservations.filter(r => r.id !== id);
        localStorage.setItem('reservations', JSON.stringify(reservations));
        updateAdminReservations();
        renderTableMap();
        showNotification('✅ Rezervasyon silindi!', 'success');
    }
}

function updateAdminReviews() {
    const list = document.getElementById('adminReviewsList');
    const t = translations[currentLanguage];
    
    if (reviews.length === 0) {
        list.innerHTML = '<tr><td colspan="7" style="text-align: center; padding: 30px;">📭 Henüz yorum yok</td></tr>';
        return;
    }
    
    list.innerHTML = reviews.sort((a, b) => new Date(b.date) - new Date(a.date)).map(review =>
        '<tr>' +
        '<td>#' + review.id + '</td>' +
        '<td>' + review.userName + '</td>' +
        '<td>' + review.productName + '</td>' +
        '<td>' + '⭐'.repeat(review.rating) + ' (' + review.rating + ')</td>' +
        '<td style="max-width: 200px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;" title="' + review.comment + '">' + review.comment + '</td>' +
        '<td>' + review.date + '</td>' +
        '<td>' +
            '<button class="admin-btn reply" onclick="openReplyModal(' + review.id + ',\'' + review.userName.replace(/'/g, "\\'") + '\')">💬</button>' +
            '<button class="admin-btn delete" onclick="deleteReview(' + review.id + ')">🗑️</button>' +
        '</td>' +
        '</tr>'
    ).join('');
}

function updateAdminUsers() {
    const list = document.getElementById('adminUsersList');
    const t = translations[currentLanguage];
    
    if (users.length === 0) {
        list.innerHTML = '<tr><td colspan="6" style="text-align: center; padding: 30px;">📭 Henüz kullanıcı yok</td></tr>';
        return;
    }
    
    list.innerHTML = users.map(user =>
        '<tr>' +
        '<td>#' + user.id + '</td>' +
        '<td>' + user.full_name + '</td>' +
        '<td>' + user.email + '</td>' +
        '<td><input type="number" value="' + user.balance + '" onchange="updateUserBalance(' + user.id + ', this.value)" style="width: 80px; padding: 5px; border-radius: 5px; background: var(--bg-primary); color: var(--text-primary); border: 1px solid var(--border-color);"> TL</td>' +
        '<td>' + (user.isAdmin ? '✅ Admin' : '👤 Kullanıcı') + '</td>' +
        '<td>' +
            (user.email !== 'admin@blackangus.com' ? 
                '<button class="admin-btn ' + (user.isAdmin ? 'reject' : 'approve') + '" onclick="toggleUserAdmin(' + user.id + ')">' + (user.isAdmin ? '⬇️ Admin' : '⬆️ Admin') + '</button>' +
                '<button class="admin-btn delete" onclick="deleteUser(' + user.id + ')">🗑️</button>' 
                : '-') +
        '</td>' +
        '</tr>'
    ).join('');
}

function updateUserBalance(userId, newBalance) {
    const user = users.find(u => u.id === userId);
    if (user) {
        user.balance = parseFloat(newBalance) || 0;
        localStorage.setItem('users', JSON.stringify(users));
        showNotification('✅ Bakiye güncellendi!', 'success');
    }
}

function toggleUserAdmin(userId) {
    const user = users.find(u => u.id === userId);
    if (user && user.email !== 'admin@blackangus.com') {
        user.isAdmin = !user.isAdmin;
        localStorage.setItem('users', JSON.stringify(users));
        updateAdminUsers();
        showNotification('✅ Kullanıcı yetkisi güncellendi!', 'success');
    }
}

function deleteUser(id) {
    const user = users.find(u => u.id === id);
    if (user && user.email === 'admin@blackangus.com') {
        alert('Ana admin silinemez!');
        return;
    }
    
    if (confirm('Bu kullanıcıyı silmek istediğinize emin misiniz?')) {
        users = users.filter(u => u.id !== id);
        localStorage.setItem('users', JSON.stringify(users));
        updateAdminUsers();
        showNotification('✅ Kullanıcı silindi!', 'success');
    }
}

function updateAdminTables() {
    const list = document.getElementById('adminTablesList');
    const t = translations[currentLanguage];
    
    list.innerHTML = tables.map(table => {
        let zoneText = table.zone === 'indoor' ? t.indoor : table.zone === 'outdoor' ? t.outdoor : t.private;
        return '<tr>' +
            '<td><strong>' + table.number + '</strong></td>' +
            '<td>' + zoneText + '</td>' +
            '<td><span class="status-badge ' + (table.status === 'free' ? 'onaylandi' : 'iptal') + '">' + (table.status === 'free' ? t.free : t.occupied) + '</span></td>' +
            '<td>' +
                '<button class="admin-btn ' + (table.status === 'free' ? 'reject' : 'approve') + '" onclick="toggleTableStatus(' + table.id + ')">' +
                    (table.status === 'free' ? t.occupied : t.free) +
                '</button>' +
            '</td>' +
            '</tr>';
    }).join('');
}

function toggleTableStatus(id) {
    const table = tables.find(t => t.id === id);
    if (table) {
        table.status = table.status === 'free' ? 'occupied' : 'free';
        updateAdminTables();
        renderTableMap();
        showNotification('✅ Masa durumu güncellendi!', 'success');
    }
}

function updateAdminMenu() {
    const list = document.getElementById('adminMenuList');
    if (!list) return;
    
    const t = translations[currentLanguage];
    
    if (!document.getElementById('adminMenu')) {
        const adminTabs = document.querySelector('.admin-tabs');
        const menuTab = document.createElement('button');
        menuTab.className = 'admin-tab';
        menuTab.setAttribute('onclick', "showAdminTab('menu')");
        menuTab.innerText = '🍽️ ' + t.menuItems;
        adminTabs.appendChild(menuTab);
        
        const adminContent = document.querySelector('.admin-panel');
        const menuContent = document.createElement('div');
        menuContent.className = 'admin-tab-content';
        menuContent.id = 'adminMenu';
        menuContent.style.display = 'none';
        menuContent.innerHTML = `
            <div style="margin-bottom: 20px;">
                <button class="admin-btn approve" onclick="showAddMenuItemModal()">➕ ${t.addNew}</button>
            </div>
            <table class="admin-table">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Fotoğraf</th>
                        <th>Ürün Adı</th>
                        <th>Kategori</th>
                        <th>Fiyat</th>
                        <th>Açıklama</th>
                        <th>İşlem</th>
                    </tr>
                </thead>
                <tbody id="adminMenuList"></tbody>
            </table>
        `;
        adminContent.appendChild(menuContent);
    }
    
    const menuList = document.getElementById('adminMenuList');
    if (!menuList) return;
    
    menuList.innerHTML = foods.map((food, index) =>
        '<tr>' +
        '<td>#' + (index + 1) + '</td>' +
        '<td><img src="' + food.img + '" style="width: 50px; height: 50px; object-fit: cover; border-radius: 5px;" onerror="this.src=\'https://images.pexels.com/photos/1251208/pexels-photo-1251208.jpeg?auto=compress&cs=tinysrgb&w=400\'"></td>' +
        '<td><strong>' + food.name + '</strong></td>' +
        '<td><span style="background-color:' + food.categoryColor + '; color: white; padding: 3px 8px; border-radius: 50px; font-size: 11px;">' + food.categoryName + '</span></td>' +
        '<td style="color: var(--gold); font-weight: 700;">' + food.price + ' TL</td>' +
        '<td style="max-width: 200px; font-size: 12px;">' + food.desc + '</td>' +
        '<td>' +
            '<button class="admin-btn edit" onclick="editMenuItem(' + index + ')">✏️</button>' +
            '<button class="admin-btn delete" onclick="deleteMenuItem(' + index + ')">🗑️</button>' +
        '</td>' +
        '</tr>'
    ).join('');
}

function showAddMenuItemModal() {
    const t = translations[currentLanguage];
    const name = prompt('Ürün adı:');
    if (!name) return;
    
    const price = prompt('Fiyat (TL):');
    if (!price || isNaN(price)) return;
    
    const category = prompt('Kategori (izgara, kebap, burger, corba, salata, tatli, icecek, alkol):');
    if (!category) return;
    
    const desc = prompt('Açıklama:');
    if (!desc) return;
    
    const img = prompt('Fotoğraf yolu (örn: resimler/urun.jpg):') || 'https://images.pexels.com/photos/1251208/pexels-photo-1251208.jpeg?auto=compress&cs=tinysrgb&w=400';
    
    const categoryNames = {
        izgara: 'Izgara',
        kebap: 'Kebap',
        burger: 'Burger',
        corba: 'Çorba',
        salata: 'Salata',
        tatli: 'Tatlı',
        icecek: 'İçecek',
        alkol: 'Alkollü'
    };
    
    const categoryColors = {
        izgara: '#8B0000',
        kebap: '#CD5C5C',
        burger: '#8B4513',
        corba: '#DAA520',
        salata: '#2E8B57',
        tatli: '#C71585',
        icecek: '#4682B4',
        alkol: '#4B0082'
    };
    
    foods.push({
        name: name,
        price: parseInt(price),
        category: category,
        categoryName: categoryNames[category] || category,
        categoryColor: categoryColors[category] || '#8B0000',
        desc: desc,
        img: img
    });
    
    loadMenu();
    updateAdminMenu();
    showNotification('✅ Ürün eklendi!', 'success');
}

function editMenuItem(index) {
    const food = foods[index];
    const t = translations[currentLanguage];
    
    const newName = prompt('Ürün adı:', food.name);
    if (!newName) return;
    
    const newPrice = prompt('Fiyat (TL):', food.price);
    if (!newPrice || isNaN(newPrice)) return;
    
    const newCategory = prompt('Kategori (izgara, kebap, burger, corba, salata, tatli, icecek, alkol):', food.category);
    if (!newCategory) return;
    
    const newDesc = prompt('Açıklama:', food.desc);
    if (!newDesc) return;
    
    const newImg = prompt('Fotoğraf yolu:', food.img) || food.img;
    
    const categoryNames = {
        izgara: 'Izgara',
        kebap: 'Kebap',
        burger: 'Burger',
        corba: 'Çorba',
        salata: 'Salata',
        tatli: 'Tatlı',
        icecek: 'İçecek',
        alkol: 'Alkollü'
    };
    
    const categoryColors = {
        izgara: '#8B0000',
        kebap: '#CD5C5C',
        burger: '#8B4513',
        corba: '#DAA520',
        salata: '#2E8B57',
        tatli: '#C71585',
        icecek: '#4682B4',
        alkol: '#4B0082'
    };
    
    foods[index] = {
        ...food,
        name: newName,
        price: parseInt(newPrice),
        category: newCategory,
        categoryName: categoryNames[newCategory] || newCategory,
        categoryColor: categoryColors[newCategory] || '#8B0000',
        desc: newDesc,
        img: newImg
    };
    
    loadMenu();
    updateAdminMenu();
    showNotification('✅ Ürün güncellendi!', 'success');
}

function deleteMenuItem(index) {
    const t = translations[currentLanguage];
    if (confirm(t.confirmDelete)) {
        foods.splice(index, 1);
        loadMenu();
        updateAdminMenu();
        showNotification('✅ Ürün silindi!', 'success');
    }
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', function() {
    // ====================== TEMA YÜKLEME ======================
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) themeToggle.innerHTML = '☀️';
        
        const moonLogo = document.querySelector('.moon-logo');
        if (moonLogo) moonLogo.innerHTML = '☀️';
    }

    // ====================== DİL DROPDOWN KAPATMA ======================
    document.addEventListener('click', function(e) {
        const dropdown = document.getElementById('langDropdown');
        const langBtn = document.querySelector('.lang-main-btn');
        if (langBtn && !langBtn.contains(e.target) && dropdown && !dropdown.contains(e.target)) {
            dropdown.classList.remove('show');
        }
    });

    // ====================== OTOMATİK GİRİŞ KONTROLÜ (EN ÖNEMLİ KISIM) ======================
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        try {
            currentUser = JSON.parse(savedUser);
            userName = localStorage.getItem('userName') || currentUser.full_name || currentUser;
            userEmail = localStorage.getItem('userEmail') || currentUser.email || '';
            isAdmin = localStorage.getItem('isAdmin') === 'true' || 
                     (currentUser.isAdmin === true) || false;

            updateUIAfterLogin();
        } catch (e) {
            console.error("Kayıtlı kullanıcı yüklenirken hata:", e);
            localStorage.clear(); // Bozuk veri varsa temizle
        }
    }

    // ====================== DİĞER BAŞLANGIÇ İŞLEMLERİ ======================
    renderTableMap();
    loadMenu();
    updateReviewsDisplay();
    checkAdminStatus();        // Eski fonksiyon varsa bırak, yoksa kaldırabilirsin

    // Favori ve popüler bölümleri göster (opsiyonel)
    showFavorites();
});

    renderTableMap();
    loadMenu();
    updateReviewsDisplay();
    checkAdminStatus();

// ===== SESLİ ARAMA =====
function voiceSearch() {
    // Web Speech API kontrolü
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
        alert('😕 Tarayıcınız sesli aramayı desteklemiyor. Lütfen Chrome veya Edge kullanın.');
        return;
    }
    
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    
    // Türkçe dil ayarı
    recognition.lang = currentLanguage === 'tr' ? 'tr-TR' : 
                       currentLanguage === 'en' ? 'en-US' : 
                       currentLanguage === 'de' ? 'de-DE' : 'tr-TR';
    
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    
    // Dinleme başladığında
    recognition.onstart = function() {
        showNotification('🎤 Dinliyorum... Konuşun!', 'info');
        const voiceBtn = document.querySelector('.voice-search-btn');
        if (voiceBtn) voiceBtn.style.animation = 'pulse 1s infinite';
    };
    
    // Sonuç geldiğinde
    recognition.onresult = function(event) {
        const voiceText = event.results[0][0].transcript;
        const searchInput = document.getElementById('searchFood');
        searchInput.value = voiceText;
        searchMenu();
        showNotification(`🔍 "${voiceText}" aranıyor...`, 'success');
        
        // Animasyonu durdur
        const voiceBtn = document.querySelector('.voice-search-btn');
        if (voiceBtn) voiceBtn.style.animation = '';
    };
    
    // Hata durumunda
    recognition.onerror = function(event) {
        console.error('Sesli arama hatası:', event.error);
        if (event.error === 'not-allowed') {
            showNotification('❌ Mikrofon izni verilmedi!', 'error');
        } else {
            showNotification('❌ Anlaşılamadı, tekrar deneyin', 'error');
        }
        const voiceBtn = document.querySelector('.voice-search-btn');
        if (voiceBtn) voiceBtn.style.animation = '';
    };
    
    recognition.onend = function() {
        const voiceBtn = document.querySelector('.voice-search-btn');
        if (voiceBtn) voiceBtn.style.animation = '';
    };
    
    // Başlat
    recognition.start();
}// ====================== NOTIFICATION (Bildirim) ======================
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    
    let bgColor = type === 'success' ? '#27ae60' : 
                  type === 'error' ? '#e74c3c' : '#3498db';

    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 15px 25px;
        background: ${bgColor};
        color: white;
        border-radius: 10px;
        z-index: 9999;
        box-shadow: 0 5px 15px rgba(0,0,0,0.3);
        font-family: 'Poppins', sans-serif;
        font-size: 14px;
        animation: slideIn 0.3s ease forwards;
        max-width: 300px;
    `;
    
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.opacity = '0';
        setTimeout(() => notification.remove(), 300);
    }, 2500);
}
// ====================== GÜÇLÜ ŞİFRE FONKSİYONU (GÜNCELLENMİŞ) ======================
function validatePassword(password) {
    let errors = [];
    
    // Uzunluk kontrolü
    if (password.length < 8) {
        errors.push('• En az 8 karakter olmalı');
    }
    
    // Büyük harf kontrolü
    if (!/[A-Z]/.test(password)) {
        errors.push('• En az bir BÜYÜK harf içermeli (A-Z)');
    }
    
    // Küçük harf kontrolü
    if (!/[a-z]/.test(password)) {
        errors.push('• En az bir küçük harf içermeli (a-z)');
    }
    
    // Rakam kontrolü
    if (!/[0-9]/.test(password)) {
        errors.push('• En az bir rakam içermeli (0-9)');
    }
    
    // Özel karakter kontrolü
    if (!/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) {
        errors.push('• En az bir özel karakter içermeli (!@#$%^&* vb.)');
    }
    
    // Yaygın zayıf şifre kontrolü
    const weakPasswords = ['123456', 'password', '12345678', 'qwerty', 'abc123', 'password123', 'admin123', '123456789', '111111', '123123'];
    if (weakPasswords.includes(password.toLowerCase())) {
        errors.push('• Çok yaygın bir şifre, lütfen daha güvenli bir şifre seçin');
    }
    
    // Ardışık karakter kontrolü (abcd, 1234 gibi)
    if (/(?:abc|bcd|cde|def|efg|fgh|ghi|hij|ijk|jkl|klm|lmn|mno|nop|opq|pqr|qrs|rst|stu|tuv|uvw|vwx|wxy|xyz|1234|2345|3456|4567|5678|6789)/i.test(password)) {
        errors.push('• Ardışık karakterler içermemeli (abcd, 1234 gibi)');
    }
    
    // Tekrar eden karakter kontrolü (aaaa, 1111 gibi)
    if (/(.)\1{2,}/.test(password)) {
        errors.push('• Aynı karakteri 3 kez üst üste kullanmayın (aaa, 111 gibi)');
    }
    
    // Klavye sırası kontrolü (qwerty, asdfgh gibi)
    const keyboardPatterns = ['qwerty', 'asdfgh', 'zxcvbn', 'qwertyui', 'asdfghj', 'zxcvbnm'];
    if (keyboardPatterns.some(pattern => password.toLowerCase().includes(pattern))) {
        errors.push('• Klavye sırası şeklinde şifre kullanmayın (qwerty, asdfgh gibi)');
    }
    
    if (errors.length > 0) {
        return { 
            valid: false, 
            message: '❌ Şifre yeterince güçlü değil:\n' + errors.join('\n'),
            errors: errors
        };
    }
    
    // Şifre gücünü değerlendir
    let strength = 0;
    if (password.length >= 12) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[a-z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) strength++;
    
    let strengthText = '';
    let strengthColor = '';
    if (strength <= 2) {
        strengthText = 'Zayıf';
        strengthColor = '#e74c3c';
    } else if (strength <= 3) {
        strengthText = 'Orta';
        strengthColor = '#f39c12';
    } else if (strength <= 4) {
        strengthText = 'İyi';
        strengthColor = '#3498db';
    } else {
        strengthText = 'Güçlü';
        strengthColor = '#27ae60';
    }
    
    return { 
        valid: true, 
        message: '✅ Şifre güçlü! (' + strengthText + ')',
        strength: strength,
        strengthText: strengthText,
        strengthColor: strengthColor
    };
}

// ====================== ŞİFRE GÖSTER/GİZLE ======================
function togglePasswordVisibility(inputId, iconId) {
    const input = document.getElementById(inputId);
    const icon = document.getElementById(iconId);
    
    if (input.type === 'password') {
        input.type = 'text';
        icon.textContent = '🙈';
        icon.style.opacity = '1';
    } else {
        input.type = 'password';
        icon.textContent = '👁️';
        icon.style.opacity = '0.7';
    }
}

// ====================== ŞİFRE GÜCÜ GÖSTERGESİ (YUKARIDAN MESAJ + ALTTAN ÇUBUK) ======================
function updatePasswordStrength() {
    const password = document.getElementById('auth-pass').value;
    const strengthContainer = document.getElementById('passwordStrength');
    
    if (!strengthContainer) return;
    
    if (password.length === 0) {
        strengthContainer.style.display = 'none';
        return;
    }
    
    const result = validatePassword(password);
    strengthContainer.style.display = 'block';
    
    let strengthPercent = 0;
    let strengthColor = '#e74c3c';
    let strengthText = '';
    let message = '';
    
    if (result.valid) {
        strengthPercent = (result.strength / 5) * 100;
        strengthColor = result.strengthColor;
        strengthText = result.strengthText;
        message = `✅ Şifre güçlü! (${strengthText})`;
        showToast(message, 'success');
    } else {
        // Zayıf şifre için yüzde hesapla
        let validCount = 0;
        if (password.length >= 8) validCount++;
        if (/[A-Z]/.test(password)) validCount++;
        if (/[a-z]/.test(password)) validCount++;
        if (/[0-9]/.test(password)) validCount++;
        if (/[!@#$%^&*]/.test(password)) validCount++;
        strengthPercent = (validCount / 5) * 100;
        strengthColor = '#e74c3c';
        strengthText = 'Zayıf';
        
        // İlk hatayı göster
        if (result.errors && result.errors.length > 0) {
            message = `⚠️ ${result.errors[0]}`;
            showToast(message, 'error');
        }
    }
    
    // Sadece çubuk göster (yazı yok)
    strengthContainer.innerHTML = `
        <div class="strength-bar-container">
            <div class="strength-bar-fill" style="width: ${strengthPercent}%; background: ${strengthColor};"></div>
        </div>
    `;
}

// ====================== TOAST BİLDİRİM (YUKARIDAN DÜŞEN) ======================
function showToast(message, type = 'info') {
    // Eski toast'ları temizle
    const oldToasts = document.querySelectorAll('.toast-notification');
    oldToasts.forEach(toast => toast.remove());
    
    const toast = document.createElement('div');
    toast.className = `toast-notification toast-${type}`;
    
    let icon = 'ℹ️';
    if (type === 'success') icon = '✅';
    if (type === 'error') icon = '❌';
    if (type === 'warning') icon = '⚠️';
    
    toast.innerHTML = `
        <div class="toast-content">
            <span class="toast-icon">${icon}</span>
            <span class="toast-message">${message}</span>
            <button class="toast-close" onclick="this.parentElement.parentElement.remove()">×</button>
        </div>
        <div class="toast-progress"></div>
    `;
    
    document.body.appendChild(toast);
    
    // Animasyon için timeout
    setTimeout(() => {
        toast.classList.add('show');
    }, 10);
    
    // 3 saniye sonra kaybol
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// ====================== KAYIT KONTROLÜ (GÜNCELLENMİŞ) ======================
async function finishAuth() {
    const nameField = document.getElementById('auth-name');
    const emailField = document.getElementById('auth-email');
    const passField = document.getElementById('auth-pass');

    const email = emailField.value.trim();
    const password = passField.value.trim();
    const name = mode === 'register' ? (nameField ? nameField.value.trim() : '') : '';

    if (!email || !password) {
        showToast('E-posta ve şifre alanları zorunludur!', 'error');
        return;
    }

    if (mode === 'register') {
        if (!name) {
            showToast('Kayıt için Ad Soyad zorunludur!', 'error');
            return;
        }
        
        // Güçlü şifre kontrolü
        const passwordValidation = validatePassword(password);
        if (!passwordValidation.valid) {
            showToast(passwordValidation.message, 'error');
            return;
        }
    }

    const action = mode === 'login' ? 'login' : 'register';
    const apiUrl = `api.php?action=${action}`;

    try {
        const response = await fetch(apiUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(mode === 'register' ? { name, email, password } : { email, password })
        });

        const data = await response.json();

        if (data.success) {
            if (mode === 'login') {
                currentUser = data.user;
                userName = data.user.full_name;
                userEmail = data.user.email;
                isAdmin = !!data.user.isAdmin;

                localStorage.setItem('currentUser', JSON.stringify(currentUser));
                localStorage.setItem('userName', userName);
                localStorage.setItem('userEmail', userEmail);
                localStorage.setItem('isAdmin', isAdmin);

                updateUIAfterLogin();
                closeModal();
                showToast(`✅ Hoş geldin, ${userName.split(' ')[0]}!`, 'success');
            } else {
                closeModal();
                showToast('✅ Kayıt başarılı! Şimdi giriş yapabilirsiniz.', 'success');
                setTimeout(() => openModal('login'), 800);
            }
        } else {
            showToast('❌ ' + (data.message || 'İşlem başarısız oldu.'), 'error');
        }
    } catch (error) {
        console.error('Auth hatası:', error);
        showToast('❌ Sunucu ile bağlantı kurulamadı. Lütfen tekrar deneyin.', 'error');
    }
}
// ====================== BENİM SİPARİŞLERİM ======================
async function showMyOrders() {
    if (!userEmail) {
        showToast('Lütfen önce giriş yapın!', 'error');
        return;
    }

    const t = translations[currentLanguage];

    // Basit bir modal oluştur
    let html = `
        <div class="modal-overlay" id="myOrdersModal" style="display:flex;">
            <div class="auth-box" style="width: 700px; max-width: 95%;">
                <h3>📋 Benim Siparişlerim</h3>
                <div id="myOrdersList" style="max-height: 500px; overflow-y: auto;"></div>
                <button class="close-btn" onclick="closeMyOrdersModal()">Kapat</button>
            </div>
        </div>
    `;

    document.body.insertAdjacentHTML('beforeend', html);

    try {
        const response = await fetch(`api.php?action=myorders&email=${encodeURIComponent(userEmail)}`);
        const orders = await response.json();

        const listDiv = document.getElementById('myOrdersList');
        
        if (orders.length === 0) {
            listDiv.innerHTML = `<p style="text-align:center; padding:40px; color:#888;">Henüz siparişiniz bulunmuyor.</p>`;
            return;
        }

        let orderHTML = '<table class="admin-table" style="width:100%;"><thead><tr><th>Tarih</th><th>Ürünler</th><th>Tutar</th><th>Durum</th></tr></thead><tbody>';

        orders.forEach(order => {
            const date = new Date(order.order_date).toLocaleString('tr-TR');
            const statusClass = getStatusClass(order.status);
            
            orderHTML += `
                <tr>
                    <td>${date}</td>
                    <td style="font-size:13px;">${order.items}</td>
                    <td><strong>${order.total_price} TL</strong></td>
                    <td><span class="status-badge ${statusClass}">${order.status}</span></td>
                </tr>`;
        });

        orderHTML += '</tbody></table>';
        listDiv.innerHTML = orderHTML;

    } catch (e) {
        document.getElementById('myOrdersList').innerHTML = `<p style="color:red;">Siparişler yüklenirken hata oluştu.</p>`;
    }
}

function closeMyOrdersModal() {
    const modal = document.getElementById('myOrdersModal');
    if (modal) modal.remove();
}

function getStatusClass(status) {
    if (status === 'Hazırlanıyor') return 'onay-bekliyor';
    if (status === 'Pişiyor') return 'hazırlanıyor';
    if (status === 'Serviste') return 'serviste';
    if (status === 'Tamamlandı') return 'onaylandi';
    if (status === 'İptal') return 'iptal';
    return 'onay-bekliyor';
}
// ====================== ADMIN - SİPARİŞ DURUMU DEĞİŞTİRME ======================
function updateOrderStatus(orderId, newStatus) {
    if (!confirm(`Sipariş durumunu "${newStatus}" olarak değiştirmek istediğinize emin misiniz?`)) {
        return;
    }

    fetch('api.php?action=updateOrderStatus', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            orderId: orderId,
            status: newStatus
        })
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            showToast('✅ Sipariş durumu güncellendi!', 'success');
            loadAdminOrders();   // Listeyi yenile
        } else {
            showToast('❌ ' + (data.message || 'Güncelleme başarısız'), 'error');
        }
    })
    .catch(() => {
        showToast('❌ Bağlantı hatası', 'error');
    });
}

// Admin siparişleri yükleme fonksiyonunu iyileştirelim
function loadAdminOrders() {
    fetch('api.php?action=orders')
        .then(res => res.json())
        .then(orders => {
            const tbody = document.getElementById('adminOrdersList');
            if (!tbody) return;

            let html = '';
            orders.forEach(order => {
                const date = new Date(order.order_date).toLocaleString('tr-TR');
                const statusClass = getStatusClass(order.status || 'Hazırlanıyor');

                html += `
                    <tr>
                        <td>#${order.id}</td>
                        <td>${order.user_name}</td>
                        <td style="font-size:13px;">${order.items}</td>
                        <td style="font-weight:700; color:var(--gold);">${order.total_price} TL</td>
                        <td>${date}</td>
                        <td><span class="status-badge ${statusClass}">${order.status || 'Hazırlanıyor'}</span></td>
                        <td>
                            <select onchange="updateOrderStatus(${order.id}, this.value)" style="padding:5px; border-radius:5px; font-size:12px;">
                                <option value="Hazırlanıyor" ${order.status === 'Hazırlanıyor' ? 'selected' : ''}>Hazırlanıyor</option>
                                <option value="Pişiyor" ${order.status === 'Pişiyor' ? 'selected' : ''}>Pişiyor</option>
                                <option value="Serviste" ${order.status === 'Serviste' ? 'selected' : ''}>Serviste</option>
                                <option value="Tamamlandı" ${order.status === 'Tamamlandı' ? 'selected' : ''}>Tamamlandı</option>
                                <option value="İptal" ${order.status === 'İptal' ? 'selected' : ''}>İptal</option>
                            </select>
                        </td>
                    </tr>`;
            });
            tbody.innerHTML = html;
        });
}
// ====================== SAYFA İÇİ GEÇİŞLER (Hakkımızda / İletişim) ======================
let originalContent = null; // Orijinal içeriği sakla

// Orijinal içeriği kaydet (ilk yüklemede)
function saveOriginalContent() {
    const menuColumn = document.querySelector('.menu-column');
    const cartWrapper = document.querySelector('.cart-wrapper');
    if (menuColumn && cartWrapper && !originalContent) {
        originalContent = {
            menuColumn: menuColumn.cloneNode(true),
            cartWrapper: cartWrapper.cloneNode(true)
        };
    }
}

// Ana menüyü geri getir
function showMainMenu() {
    const menuColumn = document.querySelector('.menu-column');
    const cartWrapper = document.querySelector('.cart-wrapper');
    const pageContent = document.getElementById('dynamic-page-content');
    
    if (originalContent && menuColumn && cartWrapper) {
        // Dinamik sayfa içeriğini kaldır
        if (pageContent) pageContent.remove();
        
        // Orijinal içeriği geri yükle
        menuColumn.style.display = '';
        cartWrapper.style.display = '';
        
        // Orijinal DOM yapısını restore et (clone ile üzerine yaz)
        const newMenu = originalContent.menuColumn.cloneNode(true);
        const newCart = originalContent.cartWrapper.cloneNode(true);
        menuColumn.parentNode.replaceChild(newMenu, menuColumn);
        cartWrapper.parentNode.replaceChild(newCart, cartWrapper);
        
        // Event listener'ları yeniden bağla (çünkü clone ile gitti)
        rebindEvents();
    }
}

// Dinamik sayfa göster (Hakkımızda veya İletişim)
function showInfoPage(type) {
    saveOriginalContent(); // İlk kez çağrıldığında kaydet
    
    const menuColumn = document.querySelector('.menu-column');
    const cartWrapper = document.querySelector('.cart-wrapper');
    if (!menuColumn || !cartWrapper) return;
    
    // Mevcut içeriği gizle
    menuColumn.style.display = 'none';
    cartWrapper.style.display = 'none';
    
    // Daha önce eklenmiş dinamik sayfa varsa kaldır
    const existingPage = document.getElementById('dynamic-page-content');
    if (existingPage) existingPage.remove();
    
    // Yeni içerik div'i oluştur
    const pageDiv = document.createElement('div');
    pageDiv.id = 'dynamic-page-content';
    pageDiv.style.gridColumn = '1 / -1'; // Tüm genişliği kapla
    pageDiv.style.padding = '20px';
    pageDiv.style.background = 'var(--bg-card)';
    pageDiv.style.borderRadius = '25px';
    pageDiv.style.margin = '20px 0';
    
    const t = translations[currentLanguage] || translations.tr;
    
    if (type === 'about') {
        pageDiv.innerHTML = `
            <div style="max-width: 800px; margin: 0 auto;">
                <h1 style="color: var(--gold); font-family: 'Playfair Display', serif;">🏰 ${t.about || 'Hakkımızda'}</h1>
                <p><strong>BlackAngus Steakhouse</strong>, 2010 yılından bu yana İstanbul’un kalbinde, et ve lezzeti buluşturan özel bir mekandır. USDA sertifikalı Black Angus etlerini, geleneksel ızgara teknikleriyle harmanlayarak unutulmaz bir deneyim sunuyoruz.</p>
                <p>Misyonumuz, en taze ve en kaliteli malzemeleri, şeflerimizin uzmanlığıyla birleştirerek misafirlerimize eşsiz bir akşam yemeği keyfi yaşatmaktır. Her bir tabağımızda tutku ve maharet vardır.</p>
                <h2 style="color: var(--brand);">🌟 Vizyonumuz</h2>
                <p>Dünya mutfağında premium steakhouse denince akla gelen ilk adres olmak. Sürdürülebilir tarım ve hayvancılığı destekleyerek, yerel üreticilerle güçlü bağlar kurmak.</p>
                <h2 style="color: var(--brand);">👨‍🍳 Şefimiz</h2>
                <p>Şef <strong>Mehmet Yılmaz</strong>, 20 yıllık uluslararası deneyimiyle eti sanata dönüştürüyor. Michelin rehberinde önerilen restoranlarda çalışmış olan şefimiz, her gün özel marinasyonlar ve yaratıcı sunumlarla sizleri şaşırtıyor.</p>
                <div style="margin-top: 30px; text-align: center;">
                    <button onclick="showMainMenu()" style="background: var(--gold); border: none; padding: 10px 25px; border-radius: 50px; cursor: pointer;">🍽️ Menüye Dön</button>
                </div>
            </div>
        `;
    } else if (type === 'contact') {
        pageDiv.innerHTML = `
            <div style="max-width: 800px; margin: 0 auto;">
                <h1 style="color: var(--gold); font-family: 'Playfair Display', serif;">📞 ${t.contact || 'İletişim'}</h1>
                <div style="background: var(--bg-primary); padding: 20px; border-radius: 20px; margin: 20px 0;">
                    <p><strong>📍 Adres:</strong> Vişnezade Mah. Süleyman Seba Cad. No:48, Beşiktaş/İstanbul</p>
                    <p><strong>📞 Telefon:</strong> <a href="tel:+902123334455" style="color: var(--gold);">+90 212 333 44 55</a></p>
                    <p><strong>✉️ E-posta:</strong> <a href="mailto:info@blackangus.com.tr" style="color: var(--gold);">info@blackangus.com.tr</a></p>
                    <p><strong>🕒 Çalışma Saatleri:</strong> Hergün 07:00 - 03:00</p>
                </div>
                <h2 style="color: var(--brand);">🚗 Ulaşım</h2>
                <p>Metro ve otobüs duraklarına 5 dakika yürüme mesafesinde. Özel otoparkımız mevcuttur.</p>
                <h2 style="color: var(--brand);">📱 Sosyal Medya</h2>
                <p>Instagram: @blackangus_steakhouse &nbsp;|&nbsp; Facebook: BlackAngus TR</p>
                <div style="margin-top: 30px; text-align: center;">
                    <button onclick="showMainMenu()" style="background: var(--gold); border: none; padding: 10px 25px; border-radius: 50px; cursor: pointer;">🍽️ Menüye Dön</button>
                </div>
            </div>
        `;
    }
    
    // Container'ın içine ekle (menu-column ve cart-wrapper'ın parent'ı .container)
    const container = document.querySelector('.container');
    container.appendChild(pageDiv);
}

// Kayıp eventleri yeniden bağla (clone sonrası)
function rebindEvents() {
    // Örneğin: kategori tıklamaları, sepete ekleme vs.
    // Aslında mevcut init fonksiyonları zaten çalışacak ama emniyet için:
    if (typeof loadMenu === 'function') loadMenu();
    if (typeof renderTableMap === 'function') renderTableMap();
    if (typeof renderCart === 'function') renderCart();
    if (typeof updateReviewsDisplay === 'function') updateReviewsDisplay();
    // Ayrıca footer linklerini yeniden bağla
    const aboutLink = document.getElementById('footerAbout');
    const contactLink = document.getElementById('footerContact');
    if (aboutLink) {
        aboutLink.removeEventListener('click', window._aboutHandler);
        window._aboutHandler = (e) => { e.preventDefault(); showInfoPage('about'); };
        aboutLink.addEventListener('click', window._aboutHandler);
    }
    if (contactLink) {
        contactLink.removeEventListener('click', window._contactHandler);
        window._contactHandler = (e) => { e.preventDefault(); showInfoPage('contact'); };
        contactLink.addEventListener('click', window._contactHandler);
    }
    // Logo'ya tıklayınca ana menüye dön
    const logo = document.querySelector('.logo');
    if (logo && !logo.hasAttribute('data-listener')) {
        logo.setAttribute('data-listener', 'true');
        logo.style.cursor = 'pointer';
        logo.addEventListener('click', () => showMainMenu());
    }
}

// Sayfa yüklendiğinde footer linklerini ve logo'yu bağla
document.addEventListener('DOMContentLoaded', function() {
    const aboutLink = document.getElementById('footerAbout');
    const contactLink = document.getElementById('footerContact');
    
    if (aboutLink) {
        aboutLink.addEventListener('click', function(e) {
            e.preventDefault();
            showInfoPage('about');
        });
    }
    if (contactLink) {
        contactLink.addEventListener('click', function(e) {
            e.preventDefault();
            showInfoPage('contact');
        });
    }
    
    const logo = document.querySelector('.logo');
    if (logo) {
        logo.style.cursor = 'pointer';
        logo.addEventListener('click', () => showMainMenu());
    }
});
// ====================== FOOTER LİNKLERİNİ DÜZELT ======================
function fixFooterLinks() {
    const reservationLink = document.getElementById('footerReservation');
    const menuLink = document.getElementById('footerMenu');
    const chefLink = document.getElementById('footerChef');

    if (reservationLink) {
        reservationLink.addEventListener('click', function(e) {
            e.preventDefault();
            showMainMenu(); // Ana menüyü göster
            setTimeout(() => {
                const reservationSection = document.querySelector('.reservation-section');
                if (reservationSection) {
                    reservationSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                } else {
                    // Eğer hala bulunamazsa sayfayı yenile (güvenlik)
                    location.reload();
                }
            }, 200);
        });
    }

    if (menuLink) {
        menuLink.addEventListener('click', function(e) {
            e.preventDefault();
            showMainMenu();
            setTimeout(() => {
                const menuGrid = document.querySelector('.menu-grid');
                if (menuGrid) {
                    menuGrid.scrollIntoView({ behavior: 'smooth', block: 'start' });
                } else {
                    location.reload();
                }
            }, 200);
        });
    }

    if (chefLink) {
        chefLink.addEventListener('click', function(e) {
            e.preventDefault();
            showMainMenu();
            setTimeout(() => {
                // Şefin tavsiyesi olarak AI asistanı veya popüler ürünler bölümüne kaydır
                const chefSection = document.querySelector('.ai-assistant') || document.querySelector('.popular-section');
                if (chefSection) {
                    chefSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                } else {
                    location.reload();
                }
            }, 200);
        });
    }
}

// Mevcut DOMContentLoaded’a ekle veya ayrıca çağır
document.addEventListener('DOMContentLoaded', function() {
    fixFooterLinks();
});

// rebindEvents fonksiyonunuz varsa içine şunu ekleyin:
// if (typeof fixFooterLinks === 'function') fixFooterLinks();