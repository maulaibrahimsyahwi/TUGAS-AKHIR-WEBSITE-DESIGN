<?php

include("C:/xampp/htdocs/Skilpan/database/database.php");
session_start();

if(isset($_POST["masuk"])){
    $email = $_POST["email1"];
    $password = $_POST["password1"];
    $hasspassword = hash("sha256", $password);
    $sql = "SELECT * FROM  users WHERE email = '$email' AND password = '$hasspassword' ";

    $result = $db->query($sql);

    if($result->num_rows > 0){
        $row = $result->fetch_assoc();
        
        header("location: ../../Main Page/index.php");
    }else{
        echo "ggal";
    }
}
?>