<?php
header("Content-Type: application/json; charset=UTF-8");

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    echo json_encode([
        "success" => false,
        "message" => "Nieprawidłowe żądanie."
    ]);
    exit;
}

$name = trim($_POST["name"] ?? "");
$email = trim($_POST["email"] ?? "");
$message = trim($_POST["message"] ?? "");

if ($name === "" || $email === "" || $message === "" || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    echo json_encode([
        "success" => false,
        "message" => "Uzupełnij poprawnie wszystkie pola."
    ]);
    exit;
}

$to = "kontakt@dapodesign.pl";
$subject = "Nowe zapytanie ze strony DAPOdesign";

$content = "Imię i nazwisko: " . htmlspecialchars($name) . "\n";
$content .= "E-mail: " . htmlspecialchars($email) . "\n\n";
$content .= "Wiadomość:\n" . htmlspecialchars($message);

$headers = "From: kontakt@dapodesign.pl\r\n";
$headers .= "Reply-To: " . $email . "\r\n";
$headers .= "Content-Type: text/plain; charset=UTF-8\r\n";

if (mail($to, $subject, $content, $headers)) {
    echo json_encode([
        "success" => true,
        "message" => "Wiadomość została wysłana."
    ]);
} else {
    echo json_encode([
        "success" => false,
        "message" => "Nie udało się wysłać wiadomości. Spróbuj ponownie później."
    ]);
}
?>