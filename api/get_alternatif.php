<?php

include '../koneksi.php';

$data = supabase_request('alternatif');

header('Content-Type: application/json');

echo json_encode($data);

?>