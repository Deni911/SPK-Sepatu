<?php

include '../koneksi.php';

$data = json_decode(file_get_contents("php://input"), true);

$id = $data['id'];
$nama = $data['nama_kriteria'];
$tipe = $data['tipe'];
$bobot = $data['bobot'];

$update = [
    'nama_kriteria' => $nama,
    'tipe' => $tipe,
    'bobot' => $bobot
];

$response = supabase_request(
    'kriteria?id=eq.' . $id,
    'PATCH',
    $update
);

echo json_encode($response);

?>
