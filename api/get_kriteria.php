<?php

include '../koneksi.php';

$data = supabase_request('kriteria');

header('Content-Type: application/json');

echo json_encode($data);

?>