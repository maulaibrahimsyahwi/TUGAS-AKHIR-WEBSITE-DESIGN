<?php

include("C:/xampp/htdocs/Skilpan/database/database.php");


if(isset($_POST["daftar"])){
    $firstname = $_POST["firstname1"];
    $lastname = $_POST["lastname1"];
    $email = $_POST["email1"];
    $number = $_POST["number1"];
    $password = $_POST["password1"];
    $hasspassword = hash('sha256', $password);

    $sql = "INSERT INTO users (firsname,lastname,email,password,number) VALUES('$firstname','$lastname','$email','$hasspassword','$number')";

    if($db->query($sql)){
        header("location: done.php");
    }else{
        echo "daftar akun gagal";
    }
}

?>