<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Method not allowed']);
    exit;
}

require_once __DIR__ . '/mail-config.php';

$raw = file_get_contents('php://input');
$data = json_decode($raw ?: '', true);
if (!is_array($data)) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Invalid JSON payload']);
    exit;
}

$name = trim((string)($data['name'] ?? ''));
$phone = trim((string)($data['phone'] ?? ''));
$email = trim((string)($data['email'] ?? ''));
$destination = trim((string)($data['destination'] ?? ''));
$travelDate = trim((string)($data['travelDate'] ?? ''));
$travellers = $data['numTravellers'] ?? '';
$message = trim((string)($data['message'] ?? ''));

if ($name === '' || $phone === '') {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Name and phone are required']);
    exit;
}

date_default_timezone_set('Asia/Kolkata');
$submittedAt = date('d M Y, h:i A') . ' IST';

$safe = static fn(string $v): string => htmlspecialchars($v !== '' ? $v : '—', ENT_QUOTES | ENT_HTML5, 'UTF-8');

$subject = 'New Trip Inquiry: ' . $name . ($destination !== '' ? " ({$destination})" : '');

$htmlBody = '
<div style="font-family:Arial,sans-serif;background:#0a0a0a;color:#f5f5f4;padding:24px;border-radius:8px;max-width:600px;">
  <h2 style="color:#d4af37;margin:0 0 8px;">New Trip Inquiry Received</h2>
  <p style="color:#9ca3af;font-size:13px;margin:0 0 20px;">Submitted on ' . $safe($submittedAt) . '</p>
  <table style="width:100%;border-collapse:collapse;font-size:14px;">
    <tr><td style="padding:8px 10px;border-bottom:1px solid #222;color:#9ca3af;width:150px;">Client Name</td><td style="padding:8px 10px;border-bottom:1px solid #222;color:#fff;font-weight:bold;">' . $safe($name) . '</td></tr>
    <tr><td style="padding:8px 10px;border-bottom:1px solid #222;color:#9ca3af;">Phone Number</td><td style="padding:8px 10px;border-bottom:1px solid #222;color:#fff;font-weight:bold;">' . $safe($phone) . '</td></tr>
    <tr><td style="padding:8px 10px;border-bottom:1px solid #222;color:#9ca3af;">Email</td><td style="padding:8px 10px;border-bottom:1px solid #222;color:#fff;">' . $safe($email) . '</td></tr>
    <tr><td style="padding:8px 10px;border-bottom:1px solid #222;color:#9ca3af;">Destination</td><td style="padding:8px 10px;border-bottom:1px solid #222;color:#d4af37;font-weight:bold;">' . $safe($destination) . '</td></tr>
    <tr><td style="padding:8px 10px;border-bottom:1px solid #222;color:#9ca3af;">Travel Date</td><td style="padding:8px 10px;border-bottom:1px solid #222;color:#fff;">' . $safe($travelDate) . '</td></tr>
    <tr><td style="padding:8px 10px;border-bottom:1px solid #222;color:#9ca3af;">Travellers</td><td style="padding:8px 10px;border-bottom:1px solid #222;color:#fff;">' . $safe((string)$travellers) . '</td></tr>
    <tr><td style="padding:8px 10px;color:#9ca3af;vertical-align:top;">Message</td><td style="padding:8px 10px;color:#fff;">' . nl2br($safe($message)) . '</td></tr>
  </table>
</div>';

/**
 * Lightweight zero-dependency SMTP STARTTLS client for Gmail.
 */
function sendViaGmailSmtp(string $host, int $port, string $user, string $pass, string $from, string $fromName, string $to, string $subject, string $html, string $replyTo = ''): array {
    $ctx = stream_context_create(['ssl' => ['verify_peer' => true, 'verify_peer_name' => true]]);
    $fp = @stream_socket_client("tcp://{$host}:{$port}", $errno, $errstr, 15, STREAM_CLIENT_CONNECT, $ctx);
    if (!$fp) {
        return [false, "SMTP connect failed: {$errstr} ({$errno})"];
    }
    stream_set_timeout($fp, 15);

    $read = static function () use ($fp): string {
        $resp = '';
        while (($line = fgets($fp, 515)) !== false) {
            $resp .= $line;
            if (isset($line[3]) && $line[3] === ' ') break;
        }
        return $resp;
    };
    $cmd = static function (string $c, string $expectCode) use ($fp, $read): array {
        fwrite($fp, $c . "\r\n");
        $r = $read();
        return [strpos($r, $expectCode) === 0, $r];
    };

    $greet = $read();
    if (strpos($greet, '220') !== 0) {
        fclose($fp);
        return [false, "SMTP greeting error: {$greet}"];
    }

    [$ok, $r] = $cmd('EHLO thefalcontour.com', '250');
    if (!$ok) { fclose($fp); return [false, "EHLO error: {$r}"]; }

    [$ok, $r] = $cmd('STARTTLS', '220');
    if (!$ok) { fclose($fp); return [false, "STARTTLS error: {$r}"]; }

    if (!@stream_socket_enable_crypto($fp, true, STREAM_CRYPTO_METHOD_TLSv1_2_CLIENT | STREAM_CRYPTO_METHOD_TLSv1_3_CLIENT)) {
        fclose($fp);
        return [false, 'TLS handshake failed'];
    }

    [$ok, $r] = $cmd('EHLO thefalcontour.com', '250');
    if (!$ok) { fclose($fp); return [false, "EHLO TLS error: {$r}"]; }

    [$ok, $r] = $cmd('AUTH LOGIN', '334');
    if (!$ok) { fclose($fp); return [false, "AUTH error: {$r}"]; }

    [$ok, $r] = $cmd(base64_encode($user), '334');
    if (!$ok) { fclose($fp); return [false, "USER error: {$r}"]; }

    [$ok, $r] = $cmd(base64_encode($pass), '235');
    if (!$ok) { fclose($fp); return [false, "AUTH PASS error: {$r}"]; }

    [$ok, $r] = $cmd("MAIL FROM:<{$from}>", '250');
    if (!$ok) { fclose($fp); return [false, "MAIL FROM error: {$r}"]; }

    [$ok, $r] = $cmd("RCPT TO:<{$to}>", '250');
    if (!$ok) { fclose($fp); return [false, "RCPT TO error: {$r}"]; }

    [$ok, $r] = $cmd('DATA', '354');
    if (!$ok) { fclose($fp); return [false, "DATA error: {$r}"]; }

    $headers = [
        'Date: ' . date('r'),
        'From: ' . $fromName . " <{$from}>",
        "To: <{$to}>",
        'Subject: =?UTF-8?B?' . base64_encode($subject) . '?=',
        'MIME-Version: 1.0',
        'Content-Type: text/html; charset=UTF-8',
        'Content-Transfer-Encoding: base64',
    ];
    if ($replyTo !== '' && filter_var($replyTo, FILTER_VALIDATE_EMAIL)) {
        $headers[] = "Reply-To: <{$replyTo}>";
    }

    $body = implode("\r\n", $headers) . "\r\n\r\n" . chunk_split(base64_encode($html)) . "\r\n.";
    [$ok, $r] = $cmd($body, '250');
    $cmd('QUIT', '221');
    fclose($fp);

    return $ok ? [true, 'sent'] : [false, "Send error: {$r}"];
}

if (defined('SMTP_PASS') && SMTP_PASS !== '') {
    [$sent, $detail] = sendViaGmailSmtp(
        SMTP_HOST,
        SMTP_PORT,
        SMTP_USER,
        SMTP_PASS,
        MAIL_FROM,
        MAIL_FROM_NAME,
        MAIL_TO,
        $subject,
        $htmlBody,
        $email
    );
    echo json_encode(['ok' => $sent, 'method' => 'gmail_smtp', 'detail' => $detail]);
    exit;
}

// Fallback to PHP mail() if Gmail App Password is not yet configured
$headers = "MIME-Version: 1.0\r\n"
    . "Content-Type: text/html; charset=UTF-8\r\n"
    . 'From: ' . MAIL_FROM_NAME . ' <' . MAIL_FROM . ">\r\n";
if ($email !== '' && filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $headers .= "Reply-To: {$email}\r\n";
}
$sent = @mail(MAIL_TO, $subject, $htmlBody, $headers);
echo json_encode([
    'ok' => $sent,
    'method' => 'php_mail_fallback',
    'note' => 'Set SMTP_PASS in api/mail-config.php for reliable Gmail SMTP delivery.'
]);
