package com.catane.gather.security;

import com.catane.gather.repository.UserRepository;
import org.springframework.security.core.userdetails.UserDetails;

/**
 * Shared security helper to resolve the authenticated user's database ID
 * without triggering duplicate SELECT queries when AuthenticatedUser is present.
 */
public final class SecurityUtils {

    private SecurityUtils() {}

    public static Long resolveUserId(UserDetails userDetails, UserRepository userRepository) {
        if (userDetails instanceof AuthenticatedUser authUser) {
            return authUser.getId();
        }
        return userRepository.findByEmail(userDetails.getUsername())
                .orElseThrow(() -> new IllegalArgumentException("Authenticated user not found"))
                .getId();
    }
}
