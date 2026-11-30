<?php
// Instant page-view counter for the footer (src/components/layout/ViewCounter.jsx).
// POST = count this page load and return the new total; GET = read the total only.
// The total lives in a small JSON file OUTSIDE the web root (next to public_html), so a redeploy, which
// replaces public_html, never resets it. No database, no cookies, nothing personal is stored.

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, max-age=0');
header('X-Content-Type-Options: nosniff');

// starting value: the visits GoatCounter had recorded when this counter replaced its public number (30 Nov 2026)
const START = 7;
$file = dirname(__DIR__, 2) . '/sabsn-views.json';

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
if ($method !== 'GET' && $method !== 'POST') {
  http_response_code(405);
  echo '{"error":"method not allowed"}';
  exit;
}

// crawlers and link previews are not visitors
$ua = $_SERVER['HTTP_USER_AGENT'] ?? '';
$isBot = $ua === '' || preg_match('/bot|crawl|spider|slurp|preview|headless|lighthouse|curl|wget|python|httpclient/i', $ua);

$fh = @fopen($file, 'c+');
if (!$fh) {
  http_response_code(500);
  echo '{"error":"storage unavailable"}';
  exit;
}
flock($fh, LOCK_EX);
$data = json_decode(stream_get_contents($fh) ?: '', true);
$count = is_array($data) && isset($data['count']) ? (int) $data['count'] : START;

if ($method === 'POST' && !$isBot) {
  $count++;
  ftruncate($fh, 0);
  rewind($fh);
  fwrite($fh, json_encode(['count' => $count, 'updated' => gmdate('c')]));
  fflush($fh);
}
flock($fh, LOCK_UN);
fclose($fh);

echo json_encode(['count' => $count]);
