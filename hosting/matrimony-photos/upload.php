<?php
/*
 * Keeps the profile photos of the matrimony pages. Only our own website can use
 * it: every request needs the key from config.php. See lib/matrimony/README.md.
 */
declare(strict_types=1);

const FOLDER = __DIR__ . '/images';
const MAX_BYTES = 3 * 1024 * 1024;
const FILE_NAME = '/^[a-f0-9]{32}\.jpg$/D';

function answer(int $status, array $data): never
{
    http_response_code($status);
    header('Content-Type: application/json');
    header('Cache-Control: no-store');
    echo json_encode($data);
    exit;
}

$config = is_file(__DIR__ . '/config.php') ? require __DIR__ . '/config.php' : null;
$key = is_array($config) ? (string) ($config['key'] ?? '') : '';
if (strlen($key) < 32) {
    answer(500, ['success' => false, 'error' => 'config.php is missing or its key is too short']);
}
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    answer(405, ['success' => false, 'error' => 'Not allowed']);
}
if (!hash_equals($key, (string) ($_SERVER['HTTP_X_UPLOAD_KEY'] ?? ''))) {
    answer(403, ['success' => false, 'error' => 'Not allowed']);
}

// Removes a photo that a member deleted.
if (isset($_POST['remove'])) {
    $name = is_string($_POST['remove']) ? $_POST['remove'] : '';
    if (!preg_match(FILE_NAME, $name)) {
        answer(400, ['success' => false, 'error' => 'Unknown file']);
    }
    $file = FOLDER . '/' . $name;
    answer(200, ['success' => !is_file($file) || unlink($file)]);
}

// Adds a photo. The website has already resized it and removed hidden data.
$photo = $_FILES['coverImage'] ?? null;
if (!is_array($photo) || !is_string($photo['tmp_name']) || $photo['error'] !== UPLOAD_ERR_OK || !is_uploaded_file($photo['tmp_name'])) {
    answer(400, ['success' => false, 'error' => 'No photo received']);
}
if ($photo['size'] > MAX_BYTES) {
    answer(413, ['success' => false, 'error' => 'The photo is too large']);
}
$size = @getimagesize($photo['tmp_name']);
if (!$size || $size[2] !== IMAGETYPE_JPEG) {
    answer(415, ['success' => false, 'error' => 'Only JPG photos are accepted']);
}

// The name is always our own, so nobody can choose what a file is called.
$name = bin2hex(random_bytes(16)) . '.jpg';
if (!is_dir(FOLDER) && !mkdir(FOLDER, 0755)) {
    answer(500, ['success' => false, 'error' => 'The images folder is missing']);
}
if (!move_uploaded_file($photo['tmp_name'], FOLDER . '/' . $name)) {
    answer(500, ['success' => false, 'error' => 'The photo could not be saved']);
}
chmod(FOLDER . '/' . $name, 0644);
answer(200, ['success' => true, 'filePath' => $name]);
