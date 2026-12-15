<?php
$conn = new mysqli("localhost", "root", "mohanram1234", "book_review_hub", 3306);
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}
echo "Connected successfully!";
?>