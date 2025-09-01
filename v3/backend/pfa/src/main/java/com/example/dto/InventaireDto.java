package com.example.dto;

import java.sql.Date;
import java.util.List;

public class InventaireDto {
    private Long id;
    private Date date;
    private String nom;
    private Integer nbInventaire;
    private String description;
    private int validation;
    private List<Long> espacesIds;
    private List<Long> usersIds;
    private List<String> userNames;
    private List<String> espaceNames;

    // Constructors
    public InventaireDto() {
    }

    public InventaireDto(Long id, Date date, String nom, Integer nbInventaire, String description, int validation, List<Long> espacesIds, List<Long> usersIds, List<String> userNames, List<String> espaceNames) {
        this.id = id;
        this.date = date;
        this.nom = nom;
        this.nbInventaire = nbInventaire;
        this.description = description;
        this.validation = validation;
        this.espacesIds = espacesIds;
        this.usersIds = usersIds;
        this.userNames = userNames;
        this.espaceNames = espaceNames;
    }


    // Getters and Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Date getDate() {
        return date;
    }

    public void setDate(Date date) {
        this.date = date;
    }

    public String getNom() {
        return nom;
    }

    public void setNom(String nom) {
        this.nom = nom;
    }

    public Integer getNbInventaire() {
        return nbInventaire;
    }

    public void setNbInventaire(Integer nbInventaire) {
        this.nbInventaire = nbInventaire;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public int getValidation() {
        return validation;
    }

    public void setValidation(int validation) {
        this.validation = validation;
    }

    public List<Long> getEspacesIds() {
        return espacesIds;
    }

    public void setEspacesIds(List<Long> espacesIds) {
        this.espacesIds = espacesIds;
    }

    public List<Long> getUsersIds() {
        return usersIds;
    }

    public void setUsersIds(List<Long> usersIds) {
        this.usersIds = usersIds;
    }

    public List<String> getUserNames() {
        return userNames;
    }

    public void setUserNames(List<String> userNames) {
        this.userNames = userNames;
    }

    public List<String> getEspaceNames() {
        return espaceNames;
    }

    public void setEspaceNames(List<String> espaceNames) {
        this.espaceNames = espaceNames;
    }
}
