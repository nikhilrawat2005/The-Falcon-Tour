<?php
// Block direct browser access
if (basename($_SERVER['PHP_SELF'] ?? '') === 'mail-config.php') {
    http_response_code(403);
    exit('Forbidden');
}

// ============================================================
// The Falcon Tour — Gmail SMTP Notification Configuration
// ============================================================
// 1. Go to Google Account (thefalcontour@gmail.com) -> Security -> 2-Step Verification (enable if off).
// 2. Go to App Passwords -> Create a new App Password (select "Mail" / "Other: Hostinger").
// 3. Paste the 16-character App Password (without spaces) below.
// ============================================================
define('SMTP_HOST', 'smtp.gmail.com');
define('SMTP_PORT', 587);
define('SMTP_USER', 'thefalcontour@gmail.com');
define('SMTP_PASS', ''); // <-- PASTE YOUR 16-CHAR GMAIL APP PASSWORD HERE

define('MAIL_FROM', 'thefalcontour@gmail.com');
define('MAIL_FROM_NAME', 'The Falcon Tour');
define('MAIL_TO', 'manishrawat@thefalcontour.com');
