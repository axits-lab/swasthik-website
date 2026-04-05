<?php
// Simple extraction script - called by GitHub Actions after FTP upload
// Secured with a secret key to prevent unauthorized access

$key = $_GET['key'] ?? '';
$expectedKey = 'swasthik-deploy-2024-secure';

if ($key !== $expectedKey) {
    http_response_code(403);
    echo 'Forbidden';
    exit;
}

$zip = new ZipArchive;
$zipFile = __DIR__ . '/archive.zip';

if (!file_exists($zipFile)) {
    http_response_code(404);
    echo 'No archive found';
    exit;
}

if ($zip->open($zipFile) === TRUE) {
    $zip->extractTo(__DIR__);
    $zip->close();

    // Clean up
    unlink($zipFile);
    unlink(__FILE__);

    echo 'OK';
} else {
    http_response_code(500);
    echo 'Extraction failed';
}
