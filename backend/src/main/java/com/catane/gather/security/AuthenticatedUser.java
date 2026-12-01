package com.catane.gather.security;

import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.userdetails.User;

import java.time.LocalDateTime;
import java.util.Collection;

/**
 * Custom UserDetails carrying database identity and profile metadata
 * so controllers avoid redundant user lookups on every authenticated request.
 */
public class AuthenticatedUser extends User {

    private final Long id;
    private final String name;
    private final int creditsBalance;
    private final LocalDateTime createdAt;

    public AuthenticatedUser(Long id,
                             String name,
                             String email,
                             String password,
                             int creditsBalance,
                             LocalDateTime createdAt,
                             Collection<? extends GrantedAuthority> authorities) {
        super(email, password, authorities);
        this.id = id;
        this.name = name;
        this.creditsBalance = creditsBalance;
        this.createdAt = createdAt;
    }

    public Long getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public int getCreditsBalance() {
        return creditsBalance;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }
}
