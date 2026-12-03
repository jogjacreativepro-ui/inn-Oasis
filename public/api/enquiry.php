<?php
// Penerima form website Inn Oasis (situs statis di hosting Rumahweb).
// Dipanggil oleh src/lib/send-form.ts dengan POST multipart: form = "enquiry" | "interest".
// Mengirim email ke admin; tidak ada database. Jawaban JSON: {"ok":true} atau {"ok":false,"error":"..."}.
declare(strict_types=1);

// Alamat tujuan = email kontak di src/lib/site.ts. Ubah keduanya bersamaan.
const MAIL_TO = 'innoasis01@gmail.com';
// Pengirim harus beralamat di domain hosting supaya lolos SPF.
const MAIL_FROM = 'website@innoasisstay.com';
// Fungsi mail() dimatikan di hosting Rumahweb, jadi email dikirim lewat SMTP server email hosting sendiri (Exim lokal).
// Bila server meminta login, isi SMTP_USER/SMTP_PASS dengan akun email cPanel (dikirim lewat port 465 terenkripsi).
const SMTP_HOSTNAME = 'haruman.iixcp.rumahweb.net';
const SMTP_USER = '';
const SMTP_PASS = '';
const ALLOWED_HOSTS = ['innoasisstay.com', 'www.innoasisstay.com'];
// Batas kirim per IP: 5 pesan per 10 menit
const RATE_MAX = 5;
const RATE_WINDOW = 600;

header('Content-Type: application/json; charset=utf-8');
header('X-Robots-Tag: noindex');
header('Cache-Control: no-store');

function respond(int $code, array $body): void
{
    http_response_code($code);
    echo json_encode($body);
    exit;
}

/** Satu baris tanpa CR/LF (mencegah header injection) dan dipotong ke panjang maksimum. */
function field(string $key, int $max): string
{
    $value = trim((string) ($_POST[$key] ?? ''));
    $value = str_replace(["\r", "\n", "\0"], ' ', $value);
    return mb_substr($value, 0, $max);
}

/** Baca jawaban SMTP (bisa beberapa baris "250-..."), pastikan kodenya sesuai harapan. */
function smtp_expect($socket, array $codes): string
{
    $reply = '';
    while (($line = fgets($socket, 1024)) !== false) {
        $reply .= $line;
        if (strlen($line) < 4 || $line[3] !== '-') {
            break;
        }
    }
    if (!in_array((int) substr($reply, 0, 3), $codes, true)) {
        throw new RuntimeException('SMTP: ' . trim($reply));
    }
    return $reply;
}

function smtp_command($socket, string $command, array $codes): string
{
    fwrite($socket, $command . "\r\n");
    return smtp_expect($socket, $codes);
}

/** Kirim satu email teks UTF-8 lewat server email hosting (Exim). Melempar exception bila ditolak. */
function smtp_send(string $to, string $subject, string $body, string $replyTo): void
{
    $auth = SMTP_USER !== '';
    // Tanpa login: Exim lokal (port 25, tidak keluar dari server). Dengan login: port 465 terenkripsi, sertifikat diverifikasi.
    $target = $auth ? 'ssl://127.0.0.1:465' : 'tcp://127.0.0.1:25';
    $context = stream_context_create(['ssl' => ['peer_name' => SMTP_HOSTNAME, 'verify_peer' => true, 'verify_peer_name' => true]]);
    $socket = stream_socket_client($target, $errno, $error, 15, STREAM_CLIENT_CONNECT, $context);
    if (!$socket) {
        throw new RuntimeException("SMTP: tidak bisa terhubung ($errno $error)");
    }
    // Verifikasi penerima luar (Gmail) di server hosting butuh ~30 detik
    stream_set_timeout($socket, 75);
    try {
        smtp_expect($socket, [220]);
        smtp_command($socket, 'EHLO innoasisstay.com', [250]);
        if ($auth) {
            smtp_command($socket, 'AUTH LOGIN', [334]);
            smtp_command($socket, base64_encode(SMTP_USER), [334]);
            smtp_command($socket, base64_encode(SMTP_PASS), [235]);
        }
        smtp_command($socket, 'MAIL FROM:<' . MAIL_FROM . '>', [250]);
        smtp_command($socket, 'RCPT TO:<' . $to . '>', [250, 251]);
        smtp_command($socket, 'DATA', [354]);

        $headers = [
            'Date: ' . date(DATE_RFC2822),
            'From: Inn Oasis Website <' . MAIL_FROM . '>',
            'To: <' . $to . '>',
            'Reply-To: <' . $replyTo . '>',
            'Subject: =?UTF-8?B?' . base64_encode($subject) . '?=',
            'Message-ID: <' . bin2hex(random_bytes(12)) . '@innoasisstay.com>',
            'MIME-Version: 1.0',
            'Content-Type: text/plain; charset=UTF-8',
            'Content-Transfer-Encoding: base64',
            'X-Mailer: InnOasis-Website',
        ];
        // Isi base64 (baris 76 karakter): aman untuk semua karakter, tanpa perlu dot-stuffing
        $message = implode("\r\n", $headers) . "\r\n\r\n" . rtrim(chunk_split(base64_encode($body), 76, "\r\n")) . "\r\n.";
        smtp_command($socket, $message, [250]);
        // Pesan sudah diterima server; jawaban QUIT tidak perlu ditunggu
        @fwrite($socket, "QUIT\r\n");
    } finally {
        fclose($socket);
    }
}

/** Teks multi-baris (pesan), CR dinormalkan, karakter kontrol lain dibuang. */
function text(string $key, int $max): string
{
    $value = str_replace("\r\n", "\n", trim((string) ($_POST[$key] ?? '')));
    $value = preg_replace('/[^\P{C}\n\t]/u', '', $value) ?? '';
    return mb_substr($value, 0, $max);
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    respond(405, ['ok' => false, 'error' => 'method']);
}

// Hanya dari halaman situs sendiri
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '' && !in_array(parse_url($origin, PHP_URL_HOST), ALLOWED_HOSTS, true)) {
    respond(403, ['ok' => false, 'error' => 'origin']);
}

// Honeypot: field tersembunyi yang hanya diisi bot. Pura-pura berhasil.
if (field('company', 200) !== '') {
    respond(200, ['ok' => true]);
}

// Pembatas laju per IP, disimpan di luar public_html bila bisa
$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$home = dirname(__DIR__, 2);
$rateDir = (is_dir($home) && is_writable($home) ? $home : sys_get_temp_dir()) . '/.innoasis-rate';
if (!is_dir($rateDir)) {
    @mkdir($rateDir, 0700, true);
}
$rateFile = $rateDir . '/' . hash('sha256', $ip) . '.json';
$now = time();
$hits = is_file($rateFile) ? (json_decode((string) file_get_contents($rateFile), true) ?: []) : [];
$hits = array_values(array_filter($hits, static fn($t) => is_int($t) && $now - $t < RATE_WINDOW));
if (count($hits) >= RATE_MAX) {
    respond(429, ['ok' => false, 'error' => 'rate_limited']);
}

$form = field('form', 20);
$lang = field('lang', 2) === 'id' ? 'id' : 'en';
$email = field('email', 200);
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    respond(422, ['ok' => false, 'error' => 'invalid']);
}

$langLabel = $lang === 'id' ? 'Indonesian' : 'English';
$page = field('page', 500);

if ($form === 'interest') {
    $subject = '[Inn Oasis] Yogyakarta interest: ' . $email;
    $lines = [
        'Someone wants to know when rooms open in Yogyakarta.',
        '',
        'Email: ' . $email,
        'Site language: ' . $langLabel,
        'Page: ' . $page,
    ];
} elseif ($form === 'enquiry') {
    $kind = field('kind', 20) === 'INSPECTION' ? 'INSPECTION' : 'QUESTION';
    $name = field('name', 120);
    $phone = field('phone', 40);
    $property = field('property', 200);
    $moveIn = field('moveInDate', 10);
    $stay = field('stayLength', 60);
    $message = text('message', 2000);
    $consent = field('consent', 5);

    if (mb_strlen($name) < 2 || mb_strlen($message) < 5 || $consent !== 'on'
        || ($moveIn !== '' && !preg_match('/^\d{4}-\d{2}-\d{2}$/', $moveIn))) {
        respond(422, ['ok' => false, 'error' => 'invalid']);
    }

    $kindLabel = $kind === 'INSPECTION' ? 'Viewing request' : 'Question';
    $subject = '[Inn Oasis] ' . $kindLabel . ($property !== '' ? ': ' . $property : '') . ' - ' . $name;
    $lines = [
        $kindLabel . ' from the Inn Oasis website. Reply to this email to answer ' . $name . ' directly.',
        '',
        'Name: ' . $name,
        'Email: ' . $email,
        'WhatsApp/phone: ' . ($phone !== '' ? $phone : '-'),
        'Home: ' . ($property !== '' ? $property : 'Not sure yet'),
        'Move-in date: ' . ($moveIn !== '' ? $moveIn : '-'),
        'Length of stay: ' . ($stay !== '' ? $stay : '-'),
        'Site language: ' . $langLabel,
        '',
        'Message:',
        $message,
        '',
        '---',
        'Page: ' . $page,
    ];
} else {
    respond(422, ['ok' => false, 'error' => 'invalid']);
}

$hits[] = $now;
@file_put_contents($rateFile, json_encode($hits), LOCK_EX);
$body = implode("\n", $lines) . "\n";

// Server email hosting baru menerima penerima luar (Gmail) setelah ~30 detik (verifikasi penerima).
// Supaya pengunjung tidak menunggu, jawaban "berhasil" dikirim dulu, lalu email diteruskan di latar belakang.
// Bila gagal, salinan pesan disimpan di luar public_html (~/.innoasis-failed/) supaya tidak ada enquiry yang hilang.
$finish = function_exists('litespeed_finish_request') ? 'litespeed_finish_request'
    : (function_exists('fastcgi_finish_request') ? 'fastcgi_finish_request' : null);
ignore_user_abort(true);
set_time_limit(120);

if ($finish !== null) {
    http_response_code(200);
    echo json_encode(['ok' => true]);
    $finish();
}

try {
    smtp_send(MAIL_TO, $subject, $body, $email);
} catch (Throwable $e) {
    error_log('Inn Oasis: email gagal untuk form ' . $form . ': ' . $e->getMessage());
    $failedDir = (is_dir($home) && is_writable($home) ? $home : sys_get_temp_dir()) . '/.innoasis-failed';
    if (!is_dir($failedDir)) {
        @mkdir($failedDir, 0700, true);
    }
    @file_put_contents($failedDir . '/' . date('Ymd-His') . '-' . bin2hex(random_bytes(3)) . '.txt',
        'Subject: ' . $subject . "\nReply-To: " . $email . "\nError: " . $e->getMessage() . "\n\n" . $body);
    if ($finish === null) {
        respond(500, ['ok' => false, 'error' => 'mail']);
    }
    exit;
}

if ($finish === null) {
    respond(200, ['ok' => true]);
}
