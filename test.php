<?php

include 'koneksi.php';

$data = supabase_request('kriteria');

echo '<pre>';
print_r($data);
echo '</pre>';

?>