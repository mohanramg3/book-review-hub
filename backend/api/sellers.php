<?php
require_once "../db/connections.php";

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $result = $conn->query("SELECT seller_id, name FROM sellers");
    $sellers = [];
    while($row = $result->fetch_assoc()) {
        $sellers[] = $row;
    }
    echo json_encode($sellers);
} elseif ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents("php://input"), true);
    $name = $data["name"];
    $contact = $data["contact"];

    $sql = "INSERT INTO sellers (name, contact) VALUES ('$name', '$contact')";
    if ($conn->query($sql) === TRUE) {
        echo json_encode(["message" => "Seller added successfully"]);
    } else {
        echo json_encode(["message" => "Error: " . $conn->error]);
    }
}

$conn->close();
?>