package com.work.ftjub.config;

import com.work.ftjub.constant.SecurityConstant;
import com.work.ftjub.filter.JWTAccessDeniedHandler;
import com.work.ftjub.filter.JWTAuthorizationFilter;
import com.work.ftjub.filter.JWTForbiddenEntryPoint;
import com.work.ftjub.service.UserDetailsService;
import lombok.RequiredArgsConstructor;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.AuthenticationProvider;
import org.springframework.security.authentication.ProviderManager;
import org.springframework.security.authentication.dao.DaoAuthenticationProvider;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

import java.util.List;


@Configuration
@EnableWebSecurity
@RequiredArgsConstructor
public class SecurityConfig {

    private final UserDetailsService userDetailsService;
    private final JWTAuthorizationFilter jwtAuthorizationFilter;
    private final JWTForbiddenEntryPoint jwtForbiddenEntryPoint;
    private final JWTAccessDeniedHandler jwtAccessDeniedHandler;
    private final PasswordEncoder passwordEncoder;

    @Bean
    public AuthenticationProvider authenticationProvider() {
        DaoAuthenticationProvider authenticationProvider = new DaoAuthenticationProvider();
        authenticationProvider.setUserDetailsService(userDetailsService);
        authenticationProvider.setPasswordEncoder(passwordEncoder);

        return authenticationProvider;
    }

    @Bean
    public AuthenticationManager authenticationManager() {
        return new ProviderManager(List.of(authenticationProvider()));
    }

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http
//                .requiresChannel(channelRequestMatcherRegistry -> channelRequestMatcherRegistry.anyRequest().requiresSecure())
                .csrf(AbstractHttpConfigurer::disable)
                .cors(AbstractHttpConfigurer::disable)
                .cors(httpSecurityCorsConfigurer -> httpSecurityCorsConfigurer.configure(http))
                .sessionManagement(sm -> sm.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
                .authorizeHttpRequests((authorizeHttpRequests) -> authorizeHttpRequests
                        .requestMatchers(SecurityConstant.PUBLIC_URLS).permitAll()
                        .requestMatchers("/v3/api-docs/**", "/swagger-ui/**", "/swagger-ui.html").permitAll()
                        .requestMatchers(HttpMethod.GET, "/images/**").permitAll()
                        .requestMatchers(HttpMethod.POST, "/api/v1/comment/add/**").hasAnyAuthority("USER", "EDITOR", "ADMIN")
                        .requestMatchers(HttpMethod.POST, "/api/v1/post/create").hasAnyAuthority("USER", "EDITOR", "ADMIN")
                        .requestMatchers(HttpMethod.POST, "/api/v1/mail/send").hasAnyAuthority("USER", "EDITOR", "ADMIN")
                        .requestMatchers(HttpMethod.DELETE, "/api/v1/post/delete").hasAuthority("ADMIN")
                        .requestMatchers(HttpMethod.PUT, "/api/v1/post/block").hasAuthority("ADMIN")
                        .requestMatchers(HttpMethod.POST, "/api/v1/about/set").hasAuthority("ADMIN")
                        .requestMatchers(HttpMethod.POST, "/api/v1/user").hasAuthority("ADMIN")
                        .requestMatchers(HttpMethod.GET, "/api/v1/user/confirm").hasAnyAuthority("USER", "EDITOR", "ADMIN")
                        .requestMatchers(HttpMethod.DELETE, "/api/v1/user/**").hasAuthority("ADMIN")
                        .requestMatchers(HttpMethod.PUT, "/api/v1/user/**").hasAnyAuthority("ADMIN", "EDITOR")
                        .requestMatchers(HttpMethod.POST, "/api/v1/news/add").hasAuthority("ADMIN")
                        .requestMatchers(HttpMethod.POST, "/api/v1/image/add").hasAuthority("ADMIN")
                        .anyRequest().authenticated())
                .exceptionHandling((exceptionHandling) ->
                        exceptionHandling
                                .authenticationEntryPoint(jwtForbiddenEntryPoint)
                                .accessDeniedHandler(jwtAccessDeniedHandler))
                .authenticationProvider(authenticationProvider())
                .authenticationManager(authenticationManager())
                .addFilterBefore(jwtAuthorizationFilter, UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }
}
