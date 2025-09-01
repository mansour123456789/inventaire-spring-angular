package com.example.service;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.dto.InventaireDto;
import com.example.model.EspaceWarehouse;
import com.example.model.Inventaire;
import com.example.model.User;
import com.example.repository.EspaceWarehouseRepository;
import com.example.repository.InventaireRepository;
import com.example.repository.UserRepository;
import com.example.repository.ProduitWarehouseRepository;
import com.example.repository.ProduitInventaireRepository;
import com.example.model.ProduitWarehouse;
import com.example.model.ProduitInventaire;
import com.example.dto.LancerInventaireResponse;

@Service
public class InventaireService {
    
    @Autowired
    private InventaireRepository inventaireRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private EspaceWarehouseRepository espaceRepository;

    @Autowired
    private ProduitWarehouseRepository produitWarehouseRepository;
    @Autowired
    private ProduitInventaireRepository produitInventaireRepository;

    public Inventaire createInventaire(Inventaire inventaire, List<Long> userIds, List<Long> espaceIds) {
        // Toujours lier l'inventaire à au moins un user et un espace si possible
        List<User> users = userIds != null && !userIds.isEmpty() ? userRepository.findAllById(userIds) : new java.util.ArrayList<>();
        List<EspaceWarehouse> espaces = espaceIds != null && !espaceIds.isEmpty() ? espaceRepository.findAllById(espaceIds) : new java.util.ArrayList<>();

        // Si aucun user/espace transmis, essayer de récupérer depuis l'objet inventaire (si possible)
        if (users.isEmpty() && inventaire.getUtilisateurs() != null) {
            users = inventaire.getUtilisateurs();
        }
        if (espaces.isEmpty() && inventaire.getEspaces() != null) {
            espaces = inventaire.getEspaces();
        }

        inventaire.setUtilisateurs(users);
        inventaire.setEspaces(espaces);

        return inventaireRepository.save(inventaire);
    }

    public List<InventaireDto> getAllInventaires() {
        return inventaireRepository.findAll().stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
    }

    public InventaireDto getInventaireById(Long id) {
        Inventaire inventaire = inventaireRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Inventaire not found with id: " + id));
        return convertToDto(inventaire);
    }
    
    private InventaireDto convertToDto(Inventaire inventaire) {
        List<Long> userIds = inventaire.getUtilisateurs().stream()
                .map(User::getId)
                .collect(Collectors.toList());
        List<String> userNames = inventaire.getUtilisateurs().stream()
                .map(User::getNom)
                .collect(Collectors.toList());
        List<Long> espaceIds = inventaire.getEspaces().stream()
                .map(EspaceWarehouse::getId)
                .collect(Collectors.toList());
        List<String> espaceNames = inventaire.getEspaces().stream()
                .map(EspaceWarehouse::getIdTag) // Assuming getIdTag() gives a representative name
                .collect(Collectors.toList());

        return new InventaireDto(
                inventaire.getId(),
                inventaire.getDate(),
                inventaire.getNom(),
                inventaire.getNbInventaire(),
                inventaire.getDescription(),
                inventaire.getValidation(),
                espaceIds,
                userIds,
                userNames,
                espaceNames
        );
    }

    public Inventaire updateInventaire(Long id, Inventaire inventaireDetails) {
        Inventaire inventaire = inventaireRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Inventaire not found with id: " + id));
        inventaire.setDate(inventaireDetails.getDate());
        inventaire.setNom(inventaireDetails.getNom());
        inventaire.setNbInventaire(inventaireDetails.getNbInventaire());
        inventaire.setDescription(inventaireDetails.getDescription());
        return inventaireRepository.save(inventaire);
    }

    public void deleteInventaire(Long id) {
        inventaireRepository.deleteById(id);
    }

    public LancerInventaireResponse lancerInventaire(Long espaceId, List<String> rfidTags, Long userId) {
        Inventaire inventaire = new Inventaire();
        inventaire.setDate(new java.sql.Date(System.currentTimeMillis()));
        EspaceWarehouse espace = espaceRepository.findById(espaceId).orElse(null);
        if (espace != null) {
            inventaire.setNom(espace.getIdTag());
        } else {
            inventaire.setNom("Espace inconnu");
        }
        inventaire.setNbInventaire(rfidTags.size());
         List<EspaceWarehouse> EspaceWarehouse = new java.util.ArrayList<>();
                EspaceWarehouse.add(espace);
        inventaire.setEspaces(EspaceWarehouse );
        // Ajout de l'utilisateur courant à l'inventaire
        if (userId != null) {
            User user = userRepository.findById(userId).orElse(null);
            if (user != null) {
                List<User> utilisateurs = new java.util.ArrayList<>();
                utilisateurs.add(user);
                inventaire.setUtilisateurs(utilisateurs);
            }
        }
        inventaire = inventaireRepository.save(inventaire);

        List<ProduitInventaire> produitsInventaire = new java.util.ArrayList<>();
        for (String tag : rfidTags) {
            ProduitWarehouse produitWarehouse = produitWarehouseRepository.findByEspace_Id(espaceId)
                .stream().filter(pw -> tag.equals(pw.getRfidTag())).findFirst().orElse(null);
            ProduitInventaire produitInventaire = new ProduitInventaire();
            if (produitWarehouse != null) {
                produitInventaire.setNomProduit(produitWarehouse.getNomProduit());
                produitInventaire.setRfidTag(tag);
                produitInventaire.setValidation(true);
            } else {
                produitInventaire.setNomProduit("Inconnu");
                produitInventaire.setRfidTag(tag);
                produitInventaire.setValidation(false);
            }
            produitInventaire.setInventaire(inventaire);
            produitsInventaire.add(produitInventaire);
        }
        produitInventaireRepository.saveAll(produitsInventaire);

        List<ProduitWarehouse> produitsAttendus = produitWarehouseRepository.findByEspace_Id(espaceId);
        java.util.Set<String> tagsAttendus = new java.util.HashSet<>();
        for (ProduitWarehouse pw : produitsAttendus) {
            tagsAttendus.add(pw.getRfidTag());
        }
        java.util.Set<String> tagsScannes = new java.util.HashSet<>(rfidTags);
        java.util.Set<String> manquants = new java.util.HashSet<>(tagsAttendus);
        manquants.removeAll(tagsScannes);
        java.util.Set<String> enTrop = new java.util.HashSet<>(tagsScannes);
        enTrop.removeAll(tagsAttendus);
        if (manquants.isEmpty() && enTrop.isEmpty()) {
            inventaire.setValidation(1); // Cas 1: Correspondance exacte
        } else if (manquants.isEmpty() && !enTrop.isEmpty()) {
            inventaire.setValidation(2); // Cas 2: Produits en trop, mais aucun manquant
        } else {
            inventaire.setValidation(0); // Cas 0: Des produits sont manquants
        }
        StringBuilder desc = new StringBuilder();
        desc.append("Manquants: ").append(manquants).append("\n");
        desc.append("En trop: ").append(enTrop).append("\n");
        desc.append("Total scannés: ").append(rfidTags.size());
        inventaire.setDescription(desc.toString());
        inventaireRepository.save(inventaire);

        // Construire la réponse détaillée
        com.example.dto.LancerInventaireResponse response = new com.example.dto.LancerInventaireResponse();
        response.setDescription(desc.toString());
        response.setManquants(manquants);
        response.setEnTrop(enTrop);
        response.setTotalScannes(rfidTags.size());
        // Remplir les infos utilisateur et espace sous forme de Map
        if (userId != null) {
        	
            com.example.model.User userObj = userRepository.findById(userId).orElse(null);
            if (userObj != null) {
                java.util.Map<String, Object> userMap = new java.util.HashMap<>();
                userMap.put("id", userObj.getId());
                userMap.put("nom", userObj.getNom());
                userMap.put("email", userObj.getEmail());
                userMap.put("tel", userObj.getTel());
                response.setUser(userMap);
                System.out.println(userObj.getId());
            }
        }
        if (espace != null) {
            java.util.Map<String, Object> espaceMap = new java.util.HashMap<>();
            espaceMap.put("id", espace.getId());
            espaceMap.put("idTag", espace.getIdTag());
            espaceMap.put("nomResponsable", espace.getNomResponsable());
            espaceMap.put("mailResp", espace.getMailResp());
            espaceMap.put("telResp", espace.getTelResp());
            response.setEspace(espaceMap);
            System.out.println(espace.getId()+"jhjhbjhbjhbjh");
            System.out.println(userId+"ffffffffff");
        }
        return response;
    }
}
