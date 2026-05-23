<?php

include '../koneksi.php';

$data = json_decode(file_get_contents("php://input"), true);

$id = $data['id'];
$nama = $data['nama_sepatu'];

$edit = [
    'nama_sepatu' => $nama
];

$response = supabase_request(
    'alternatif?id=eq.' . $id,
    'PATCH',
    $edit
);

echo json_encode($response);

?>