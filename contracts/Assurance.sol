// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract Assurance {

    // Variables
    address public admin;
    uint public prime;
    bool public sinistreDeclenche;

    // Au déploiement : définir l'admin et le montant de la prime
    constructor(uint _prime) {
        admin = msg.sender;
        prime = _prime;
        sinistreDeclenche = false;
    }
}
