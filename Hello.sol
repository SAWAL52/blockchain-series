pragma solidity ^0.8.20;

contract Hello{
    string public message="Namaste, blockchain! "

    function setMessage(string memory newMessage)public{
        message=newMessage;
    }
}