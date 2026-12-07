// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract Assurance {

    // Variables
    address public admin;
    uint public prime;
    bool public sinistreDeclenche;

    // Liste des assurés
    address[] public assures;

    // Savoir si quelqu'un est déjà assuré
    mapping(address => bool) public estAssure;
    mapping(address => uint) public montantPaye;

    // Événements (pour l'historique)
    event NouvelAssure(address assure, uint montant);

    // Au déploiement : définir l'admin et le montant de la prime
    constructor(uint _prime) {
        admin = msg.sender;
        prime = _prime;
        sinistreDeclenche = false;
    }

    // Fonction 1 : Souscrire à l'assurance
    function souscrire() public payable {
        require(msg.value == prime, "Montant incorrect");
        require(!estAssure[msg.sender], "Deja assure");
        require(!sinistreDeclenche, "Sinistre deja declenche");

        estAssure[msg.sender] = true;
        montantPaye[msg.sender] = msg.value;
        assures.push(msg.sender);

        emit NouvelAssure(msg.sender, msg.value);
    }

    // Fonction 3 : Voir tous les assurés
    function getAssures() public view returns (address[] memory) {
        return assures;
    }

    // Fonction 4 : Voir le solde du contrat
    function getSolde() public view returns (uint) {
        return address(this).balance;
    }
}
