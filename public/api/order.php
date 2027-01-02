<?php
/**
 * Приём заявок с сайта: проверяет данные и отправляет письмо владельцу по SMTP.
 * Требования: PHP 7.4+, расширения mbstring и openssl, библиотека PHPMailer (папка phpmailer/).
 * Настройки (почта, пароль) лежат в config.php, которого нет в репозитории (см. config.sample.php).
 */
declare(strict_types=1);

use PHPMailer\PHPMailer\Exception;
use PHPMailer\PHPMailer\PHPMailer;

date_default_timezone_set('Europe/Rome');
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

function respond(int $code, array $data)
{
    http_response_code($code);
    echo json_encode($data, JSON_UNESCAPED_UNICODE);
    exit;
}

// Убираем управляющие символы (в том числе переводы строк: защита от подмены заголовков письма) и обрезаем длину
function clean($value, int $max): string
{
    $s = is_string($value) ? $value : '';
    $s = preg_replace('/[\x00-\x1F\x7F]+/u', ' ', $s);
    return mb_substr(trim((string) $s), 0, $max);
}

function hoursIt(float $h): string
{
    return str_replace('.', ',', (string) $h) . ' h';
}

if (!is_file(__DIR__ . '/config.php')) {
    error_log('[order] config.php не найден');
    respond(500, ['ok' => false, 'error' => 'config']);
}
$config = require __DIR__ . '/config.php';

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    respond(405, ['ok' => false, 'error' => 'method']);
}

// Принимаем запросы только с нашего сайта
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '') {
    $host = (string) parse_url($origin, PHP_URL_HOST);
    if (!in_array($host, $config['allowed_hosts'], true)) {
        respond(403, ['ok' => false, 'error' => 'origin']);
    }
}

$raw = file_get_contents('php://input', false, null, 0, 65536);
$d = json_decode(is_string($raw) ? $raw : '', true);
if (!is_array($d)) {
    respond(400, ['ok' => false, 'error' => 'json']);
}

// Скрытое поле-ловушка: человек его не заполняет
if (!empty($d['botcheck'])) {
    respond(200, ['ok' => true]);
}

$name = clean($d['name'] ?? '', 100);
$phone = clean($d['phone'] ?? '', 30);
$email = clean($d['email'] ?? '', 120);
$date = clean($d['date'] ?? '', 10);
$time = clean($d['time'] ?? '', 5);
$lang = in_array($d['lang'] ?? '', ['it', 'en', 'uk'], true) ? (string) $d['lang'] : 'it';
$isDay = !empty($d['day']);
$consent = !empty($d['consent']);

$errors = [];
if (!preg_match('/\S+\s+\S+/u', $name)) {
    $errors[] = 'name';
}
$digits = (string) preg_replace('/\D/', '', $phone);
if (!preg_match('/^\+?[0-9\s().-]{7,20}$/', $phone) || strlen($digits) < 7) {
    $errors[] = 'phone';
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $errors[] = 'email';
}
$tz = new DateTimeZone('Europe/Rome');
$today = new DateTimeImmutable('today', $tz);
$day = DateTimeImmutable::createFromFormat('!Y-m-d', $date, $tz);
if (!$day || $day->format('Y-m-d') !== $date || $day < $today || $day > $today->modify('+2 years')) {
    $errors[] = 'date';
}
if (!preg_match('/^([01]\d|2[0-3]):[0-5]\d$/', $time)) {
    $errors[] = 'time';
}
if (!$consent) {
    $errors[] = 'consent';
}

$items = [];
$rawItems = isset($d['items']) && is_array($d['items']) ? array_slice($d['items'], 0, 8) : [];
foreach ($rawItems as $it) {
    if (!is_array($it)) {
        continue;
    }
    $item = [
        'name' => clean($it['name'] ?? '', 80),
        'variant' => clean($it['variant'] ?? '', 80),
        'people' => (int) ($it['people'] ?? 0),
        'hours' => round((float) ($it['hours'] ?? 0), 1),
        'price' => (int) round((float) ($it['price'] ?? 0)),
    ];
    if (
        $item['name'] === '' || $item['people'] < 2 || $item['people'] > 25 ||
        $item['hours'] <= 0 || $item['hours'] > 12 || $item['price'] < 0 || $item['price'] > 5000
    ) {
        $errors[] = 'items';
        break;
    }
    $items[] = $item;
}
if (!$items && !in_array('items', $errors, true)) {
    $errors[] = 'items';
}

if ($errors) {
    respond(422, ['ok' => false, 'error' => 'validation', 'fields' => $errors]);
}

// Ограничение частоты: не больше N заявок в час с одного адреса (IP хранится только как хеш)
$ip = (string) ($_SERVER['REMOTE_ADDR'] ?? '0');
$rlFile = sys_get_temp_dir() . '/dtour_rl_' . hash('sha256', $ip . (string) $config['salt']);
$now = time();
$hits = [];
if (is_file($rlFile)) {
    $saved = json_decode((string) file_get_contents($rlFile), true);
    $hits = is_array($saved) ? $saved : [];
}
$hits = array_values(array_filter($hits, function ($t) use ($now) {
    return is_int($t) && $t > $now - 3600;
}));
if (count($hits) >= (int) $config['rate_limit_per_hour']) {
    respond(429, ['ok' => false, 'error' => 'rate']);
}
$hits[] = $now;
@file_put_contents($rlFile, json_encode($hits), LOCK_EX);

// Письмо владельцу (всегда на итальянском)
$total = 0;
$lines = [
    'Nuova richiesta dal sito (lingua del sito: ' . $lang . ')',
    '',
    'Cliente: ' . $name,
    'Telefono: ' . $phone,
    'Email: ' . $email,
    ($isDay ? 'Inizio: ' : 'Data: ') . $date . ' alle ' . $time,
    '',
    $isDay ? 'Giornata richiesta:' : 'Tour richiesto:',
];
foreach ($items as $i => $it) {
    $total += $it['price'];
    $lines[] = ($i + 1) . '. ' . $it['name'] . ' — ' . ($it['variant'] !== '' ? $it['variant'] . ' — ' : '')
        . $it['people'] . ' persone — ' . hoursIt($it['hours']) . ' — €' . $it['price'];
}
$lines[] = '';
$lines[] = 'Totale indicato dal sito: €' . $total;
$lines[] = '(l’utente ha dichiarato di aver letto l’informativa privacy)';

$subject = $isDay
    ? 'Nuova richiesta: giornata (' . count($items) . ' tour)'
    : 'Nuova richiesta: ' . $items[0]['name'];

require __DIR__ . '/phpmailer/Exception.php';
require __DIR__ . '/phpmailer/PHPMailer.php';
require __DIR__ . '/phpmailer/SMTP.php';

$mail = new PHPMailer(true);
try {
    $mail->isSMTP();
    $mail->Host = (string) $config['smtp_host'];
    $mail->SMTPAuth = true;
    $mail->Username = (string) $config['smtp_user'];
    $mail->Password = (string) $config['smtp_pass'];
    $mail->SMTPSecure = (string) $config['smtp_secure']; // 'ssl' (порт 465) или 'tls' (порт 587)
    $mail->Port = (int) $config['smtp_port'];
    $mail->CharSet = 'UTF-8';
    $mail->setFrom((string) $config['from_email'], (string) $config['from_name']);
    foreach ($config['to'] as $to) {
        $mail->addAddress((string) $to);
    }
    $mail->addReplyTo($email, $name);
    $mail->Subject = clean($subject, 150);
    $mail->Body = implode("\n", $lines);
    $mail->send();
} catch (Exception $e) {
    error_log('[order] ' . $mail->ErrorInfo);
    respond(500, ['ok' => false, 'error' => 'send']);
}

respond(200, ['ok' => true]);
