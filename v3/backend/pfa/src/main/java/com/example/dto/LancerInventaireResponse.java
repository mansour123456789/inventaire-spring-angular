package com.example.dto;

import java.util.Set;

import java.util.Map;

public class LancerInventaireResponse {
    private String description;
    private Set<String> manquants;
    private Set<String> enTrop;
    private int totalScannes;
    private Map<String, Object> user;
    private Map<String, Object> espace;

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public Set<String> getManquants() { return manquants; }
    public void setManquants(Set<String> manquants) { this.manquants = manquants; }
    public Set<String> getEnTrop() { return enTrop; }
    public void setEnTrop(Set<String> enTrop) { this.enTrop = enTrop; }
    public int getTotalScannes() { return totalScannes; }
    public void setTotalScannes(int totalScannes) { this.totalScannes = totalScannes; }
    public Map<String, Object> getUser() { return user; }
    public void setUser(Map<String, Object> user) { this.user = user; }
    public Map<String, Object> getEspace() { return espace; }
    public void setEspace(Map<String, Object> espace) { this.espace = espace; }
}