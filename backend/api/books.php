<?php
require_once "../db/connection.php";

$data = json_decode(file_get_contents("php://input"), true);

$title = $data["title"];
$author = $data["author"];
$seller_id = $data["seller_id"];

$sql = "INSERT INTO books (title, author, seller_id) VALUES ('$title', '$author', '$seller_id')";
if ($conn->query($sql) === TRUE) {
    echo json_encode(["message" => "Book added successfully"]);
} else {
    echo json_encode(["message" => "Error: " . $conn->error]);
}
$conn->close();
?>