package com.example.dto;

import java.util.List;

public class LancerInventaireRequest {
    private Long espaceId;
    private List<String> rfidTags;
    private Long userId;

    public Long getEspaceId() { return espaceId; }
    public void setEspaceId(Long espaceId) { this.espaceId = espaceId; }

    public List<String> getRfidTags() { return rfidTags; }
    public void setRfidTags(List<String> rfidTags) { this.rfidTags = rfidTags; }

    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }
} 