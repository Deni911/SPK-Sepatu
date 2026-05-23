<?php

include '../koneksi.php';

$data = json_decode(file_get_contents("php://input"), true);

$nama = $data['nama_kriteria'];
$tipe = $data['tipe'];
$bobot = $data['bobot'];

$insert = [
    'nama_kriteria' => $nama,
    'tipe' => $tipe,
    'bobot' => $bobot
];

$response = supabase_request(
    'kriteria',
    'POST',
    $insert
);

echo json_encode($response);

?>
