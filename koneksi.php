<?php

define('SUPABASE_URL', 'https://iutxadfggohfziqrsqwa.supabase.co/rest/v1/');
define('SUPABASE_KEY', 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Iml1dHhhZGZnZ29oZnppcXJzcXdhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzc4MTU1OTksImV4cCI6MjA5MzM5MTU5OX0.oMgD52zzQ01un4Xq1iWtWv2LoPixo_9wah6vihiysIw');

function supabase_request($endpoint, $method = 'GET', $data = null)
{
    $url = SUPABASE_URL . $endpoint;

    $headers = [
        'Content-Type: application/json',
        'apikey: ' . SUPABASE_KEY,
        'Authorization: Bearer ' . SUPABASE_KEY
    ];

    $ch = curl_init();

    curl_setopt($ch, CURLOPT_URL, $url);
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($ch, CURLOPT_CUSTOMREQUEST, $method);

    if ($data) {
        curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($data));
    }

    curl_setopt($ch, CURLOPT_HTTPHEADER, $headers);

    $response = curl_exec($ch);

    curl_close($ch);

    return json_decode($response, true);
}
?>