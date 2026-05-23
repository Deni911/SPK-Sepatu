<?php

include '../koneksi.php';

$data = json_decode(file_get_contents("php://input"), true);

$nama = $data['nama_sepatu'];

$insert = [
    'nama_sepatu' => $nama
];

$response = supabase_request(
    'alternatif',
    'POST',
    $insert
);

echo json_encode($response);

?>