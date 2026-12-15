<?php
require_once "../db/connection.php";

$data = json_decode(file_get_contents("php://input"), true);

$book_id = $data["book_id"];
$rating = $data["rating"];
$comment = $data["comment"];

$sql = "INSERT INTO reviews (book_id, rating, comment) VALUES ('$book_id', '$rating', '$comment')";
if ($conn->query($sql) === TRUE) {
    echo json_encode(["message" => "Review submitted successfully"]);
} else {
    echo json_encode(["message" => "Error: " . $conn->error]);
}
$conn->close();
?>