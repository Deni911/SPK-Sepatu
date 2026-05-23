<?php

include '../koneksi.php';

$data = json_decode(file_get_contents("php://input"), true);

$id = $data['id'];

$response = supabase_request(
    'alternatif?id=eq.' . $id,
    'DELETE'
);

echo json_encode($response);

?>