<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: POST, GET");
header("Access-Control-Allow-Headers: Content-Type");

$host = 'localhost';
$dbname = 'blackangusidb';
$username = 'root';
$password = '';

try {
    $db = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8mb4", $username, $password);
    $db->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch(PDOException $e) {
    echo json_encode(['success' => false, 'message' => 'Veritabanı bağlantı hatası']);
    exit;
}

$method = $_SERVER['REQUEST_METHOD'];
$action = isset($_GET['action']) ? $_GET['action'] : '';

// ====================== ŞİFRE GÜCÜ KONTROL FONKSİYONU ======================
function validatePasswordStrength($password) {
    $errors = [];
    
    // Uzunluk kontrolü
    if (strlen($password) < 8) {
        $errors[] = 'En az 8 karakter olmalı';
    }
    
    // Büyük harf kontrolü
    if (!preg_match('/[A-Z]/', $password)) {
        $errors[] = 'En az bir BÜYÜK harf içermeli (A-Z)';
    }
    
    // Küçük harf kontrolü
    if (!preg_match('/[a-z]/', $password)) {
        $errors[] = 'En az bir küçük harf içermeli (a-z)';
    }
    
    // Rakam kontrolü
    if (!preg_match('/[0-9]/', $password)) {
        $errors[] = 'En az bir rakam içermeli (0-9)';
    }
    
    // Özel karakter kontrolü
    if (!preg_match('/[!@#$%^&*()_+\-=\[\]{};":\\|,.<>\/?]/', $password)) {
        $errors[] = 'En az bir özel karakter içermeli (!@#$%^&* vb.)';
    }
    
    // Zayıf şifre kontrolü
    $weakPasswords = ['123456', 'password', '12345678', 'qwerty', 'abc123', 'password123', 'admin123', '123456789', '111111', '123123'];
    if (in_array(strtolower($password), $weakPasswords)) {
        $errors[] = 'Çok yaygın bir şifre, lütfen daha güvenli bir şifre seçin';
    }
    
    // Ardışık karakter kontrolü
    if (preg_match('/(?:abc|bcd|cde|def|efg|fgh|ghi|hij|ijk|jkl|klm|lmn|mno|nop|opq|pqr|qrs|rst|stu|tuv|uvw|vwx|wxy|xyz|1234|2345|3456|4567|5678|6789)/i', $password)) {
        $errors[] = 'Ardışık karakterler içermemeli (abcd, 1234 gibi)';
    }
    
    // Tekrar eden karakter kontrolü
    if (preg_match('/(.)\1{2,}/', $password)) {
        $errors[] = 'Aynı karakteri 3 kez üst üste kullanmayın (aaa, 111 gibi)';
    }
    
    // Klavye sırası kontrolü
    $keyboardPatterns = ['qwerty', 'asdfgh', 'zxcvbn', 'qwertyui', 'asdfghj', 'zxcvbnm'];
    foreach ($keyboardPatterns as $pattern) {
        if (stripos($password, $pattern) !== false) {
            $errors[] = 'Klavye sırası şeklinde şifre kullanmayın (qwerty, asdfgh gibi)';
            break;
        }
    }
    
    if (count($errors) > 0) {
        return ['valid' => false, 'errors' => $errors];
    }
    
    // Şifre gücünü hesapla
    $strength = 0;
    if (strlen($password) >= 12) $strength++;
    if (preg_match('/[A-Z]/', $password)) $strength++;
    if (preg_match('/[a-z]/', $password)) $strength++;
    if (preg_match('/[0-9]/', $password)) $strength++;
    if (preg_match('/[!@#$%^&*()_+\-=\[\]{};":\\|,.<>\/?]/', $password)) $strength++;
    
    $strengthText = '';
    if ($strength <= 2) $strengthText = 'Zayıf';
    elseif ($strength <= 3) $strengthText = 'Orta';
    elseif ($strength <= 4) $strengthText = 'İyi';
    else $strengthText = 'Güçlü';
    
    return [
        'valid' => true,
        'strength' => $strength,
        'strengthText' => $strengthText
    ];
}

// ====================== KAYIT (GÜÇLÜ ŞİFRE KONTROLLÜ) ======================
if ($method == 'POST' && $action == 'register') {
    $data = json_decode(file_get_contents("php://input"), true);
    $name = trim($data['name'] ?? '');
    $email = trim($data['email'] ?? '');
    $password = $data['password'] ?? '';

    // Temel kontroller
    if (empty($name) || empty($email) || empty($password)) {
        echo json_encode(['success' => false, 'message' => 'Tüm alanları doldurun!']);
        exit;
    }
    
    // Email formatı kontrolü
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        echo json_encode(['success' => false, 'message' => 'Geçerli bir e-posta adresi girin!']);
        exit;
    }
    
    // İsim uzunluğu kontrolü
    if (strlen($name) < 2 || strlen($name) > 50) {
        echo json_encode(['success' => false, 'message' => 'Ad Soyad 2-50 karakter arasında olmalıdır!']);
        exit;
    }
    
    // ===== GÜÇLÜ ŞİFRE KONTROLÜ =====
    $passwordCheck = validatePasswordStrength($password);
    if (!$passwordCheck['valid']) {
        echo json_encode([
            'success' => false, 
            'message' => 'Şifre yeterince güçlü değil!', 
            'errors' => $passwordCheck['errors']
        ]);
        exit;
    }

    // Email benzersizlik kontrolü
    $check = $db->prepare("SELECT id FROM users WHERE email = ?");
    $check->execute([$email]);
    if ($check->fetch()) {
        echo json_encode(['success' => false, 'message' => 'Bu e-posta zaten kayıtlı!']);
        exit;
    }

    // Şifreyi hash'le (bcrypt ile)
    $hash = password_hash($password, PASSWORD_DEFAULT);

    // Kullanıcıyı kaydet
    $stmt = $db->prepare("INSERT INTO users (full_name, email, password_hash, balance, isAdmin) VALUES (?, ?, ?, 10000, 0)");
    $stmt->execute([$name, $email, $hash]);

    echo json_encode([
        'success' => true, 
        'message' => 'Kayıt başarılı! Giriş yapabilirsiniz.',
        'strength' => $passwordCheck['strengthText']
    ]);
}

// ====================== GİRİŞ ======================
elseif ($method == 'POST' && $action == 'login') {
    $data = json_decode(file_get_contents("php://input"), true);
    $email = trim($data['email'] ?? '');
    $password = $data['password'] ?? '';

    if (empty($email) || empty($password)) {
        echo json_encode(['success' => false, 'message' => 'E-posta ve şifre giriniz!']);
        exit;
    }

    $stmt = $db->prepare("SELECT id, full_name, email, password_hash, balance, isAdmin FROM users WHERE email = ?");
    $stmt->execute([$email]);
    $user = $stmt->fetch(PDO::FETCH_ASSOC);

    if ($user && password_verify($password, $user['password_hash'])) {
        // Şifre hash'i eskiyse yenile (opsiyonel)
        if (password_needs_rehash($user['password_hash'], PASSWORD_DEFAULT)) {
            $newHash = password_hash($password, PASSWORD_DEFAULT);
            $update = $db->prepare("UPDATE users SET password_hash = ? WHERE id = ?");
            $update->execute([$newHash, $user['id']]);
        }
        
        $token = bin2hex(random_bytes(32));

        echo json_encode([
            'success' => true,
            'token' => $token,
            'user' => [
                'id' => $user['id'],
                'full_name' => $user['full_name'],
                'email' => $user['email'],
                'balance' => (float)$user['balance'],
                'isAdmin' => (bool)$user['isAdmin']
            ]
        ]);
    } else {
        echo json_encode(['success' => false, 'message' => 'E-posta veya şifre hatalı!']);
    }
}

// ====================== SİPARİŞ ======================
// ====================== SİPARİŞ ======================
elseif ($method == 'POST' && $action == 'order') {
    $data = json_decode(file_get_contents("php://input"), true);
    
    $userEmail = trim($data['userEmail'] ?? '');
    $userName  = trim($data['userName'] ?? '');
    $items     = trim($data['items'] ?? '');
    $total     = floatval($data['total'] ?? 0);

    if (empty($userEmail) || empty($items) || $total <= 0) {
        echo json_encode(['success' => false, 'message' => 'Eksik sipariş bilgisi!']);
        exit;
    }

    // Kullanıcı bakiye kontrolü
    $stmt = $db->prepare("SELECT balance FROM users WHERE email = ?");
    $stmt->execute([$userEmail]);
    $user = $stmt->fetch(PDO::FETCH_ASSOC);

    if (!$user) {
        echo json_encode(['success' => false, 'message' => 'Kullanıcı bulunamadı!']);
        exit;
    }

    if ($user['balance'] < $total) {
        echo json_encode(['success' => false, 'message' => 'Yetersiz bakiye!']);
        exit;
    }

    // Bakiyeyi düş
    $newBalance = $user['balance'] - $total;
    $update = $db->prepare("UPDATE users SET balance = ? WHERE email = ?");
    $update->execute([$newBalance, $userEmail]);

    // Siparişi kaydet (tarih ve status otomatik)
    $stmt = $db->prepare("INSERT INTO orders (user_name, user_email, items, total_price, status) 
                          VALUES (?, ?, ?, ?, 'Hazırlanıyor')");
    $stmt->execute([$userName, $userEmail, $items, $total]);

    echo json_encode([
        'success'    => true,
        'message'    => 'Siparişiniz alındı!',
        'newBalance' => round($newBalance, 2)
    ]);
}
// ====================== REZERVASYON ======================
elseif ($method == 'POST' && $action == 'reservation') {
    $data = json_decode(file_get_contents("php://input"), true);
    
    $stmt = $db->prepare("INSERT INTO reservations (full_name, phone, email, reservation_date, reservation_time, guests, table_number, table_zone, notes, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'Onay Bekliyor')");
    $stmt->execute([
        $data['name'], $data['phone'], $data['email'], $data['date'], 
        $data['time'], $data['guests'], $data['tableNumber'], $data['tableZone'], $data['notes'] ?? ''
    ]);
    
    echo json_encode(['success' => true, 'message' => 'Rezervasyon talebiniz alındı!']);
}

// ====================== YORUM ======================
elseif ($method == 'POST' && $action == 'review') {
    $data = json_decode(file_get_contents("php://input"), true);
    
    $stmt = $db->prepare("INSERT INTO reviews (user_name, rating, product_name, comment) VALUES (?, ?, ?, ?)");
    $stmt->execute([$data['userName'], $data['rating'], $data['productName'], $data['comment']]);
    
    echo json_encode(['success' => true, 'message' => 'Yorumunuz eklendi!']);
}

// ====================== ADMIN ENDPOINTLERİ ======================
elseif ($method == 'GET' && $action == 'users') {
    $stmt = $db->query("SELECT id, full_name, email, balance, isAdmin FROM users");
    echo json_encode($stmt->fetchAll(PDO::FETCH_ASSOC));
}

elseif ($method == 'GET' && $action == 'orders') {
    $stmt = $db->query("SELECT * FROM orders ORDER BY order_date DESC");
    echo json_encode($stmt->fetchAll(PDO::FETCH_ASSOC));
}

elseif ($method == 'GET' && $action == 'reservations') {
    $stmt = $db->query("SELECT * FROM reservations ORDER BY created_date DESC");
    echo json_encode($stmt->fetchAll(PDO::FETCH_ASSOC));
}

elseif ($method == 'GET' && $action == 'reviews') {
    $stmt = $db->query("SELECT * FROM reviews ORDER BY review_date DESC");
    echo json_encode($stmt->fetchAll(PDO::FETCH_ASSOC));
}
// ====================== KULLANICININ SİPARİŞLERİNİ GETİR ======================
elseif ($method == 'GET' && $action == 'myorders') {
    $email = $_GET['email'] ?? '';
    
    if (empty($email)) {
        echo json_encode([]);
        exit;
    }

    $stmt = $db->prepare("SELECT id, items, total_price, status, order_date 
                          FROM orders 
                          WHERE user_email = ? 
                          ORDER BY order_date DESC");
    $stmt->execute([$email]);
    
    echo json_encode($stmt->fetchAll(PDO::FETCH_ASSOC));
}
// ====================== SİPARİŞ DURUMUNU GÜNCELLE (ADMIN) ======================
elseif ($method == 'POST' && $action == 'updateOrderStatus') {
    $data = json_decode(file_get_contents("php://input"), true);
    
    $orderId = intval($data['orderId'] ?? 0);
    $newStatus = trim($data['status'] ?? '');

    $allowedStatuses = ['Hazırlanıyor', 'Pişiyor', 'Serviste', 'Tamamlandı', 'İptal'];

    if ($orderId <= 0 || !in_array($newStatus, $allowedStatuses)) {
        echo json_encode(['success' => false, 'message' => 'Geçersiz veri!']);
        exit;
    }

    $stmt = $db->prepare("UPDATE orders SET status = ? WHERE id = ?");
    $stmt->execute([$newStatus, $orderId]);

    echo json_encode(['success' => true, 'message' => 'Sipariş durumu güncellendi!']);
}
else {
    echo json_encode(['success' => false, 'message' => 'Geçersiz istek']);
}
?>