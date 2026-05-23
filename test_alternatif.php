<?php

include 'koneksi.php';

$data = supabase_request('alternatif');

echo '<pre>';
print_r($data);
echo '</pre>';

?>