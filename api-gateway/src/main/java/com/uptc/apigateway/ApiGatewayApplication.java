package com.uptc.apigateway;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.client.discovery.EnableDiscoveryClient;
import org.springframework.cloud.gateway.route.RouteLocator;
import org.springframework.cloud.gateway.route.builder.RouteLocatorBuilder;
import org.springframework.context.annotation.Bean;
import org.springframework.http.HttpMethod;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.reactive.CorsWebFilter;
import org.springframework.web.cors.reactive.UrlBasedCorsConfigurationSource;
import io.github.resilience4j.circuitbreaker.CircuitBreakerConfig;
import io.github.resilience4j.timelimiter.TimeLimiterConfig;
import org.springframework.cloud.circuitbreaker.resilience4j.ReactiveResilience4JCircuitBreakerFactory;
import org.springframework.cloud.circuitbreaker.resilience4j.Resilience4JConfigBuilder;
import org.springframework.cloud.client.circuitbreaker.Customizer;
import java.time.Duration;

@SpringBootApplication
@EnableDiscoveryClient
public class ApiGatewayApplication {

    public static void main(String[] args) {
        SpringApplication.run(ApiGatewayApplication.class, args);
    }

    @Bean
    public RouteLocator customRouteLocator(RouteLocatorBuilder builder) {
        return builder.routes()
                .route("login-create", r -> r
                        .path("/login/createuser")
                        .and()
                        .method(HttpMethod.POST, HttpMethod.OPTIONS)
                        .filters(f -> f
                                .circuitBreaker(c -> c
                                        .setName("loginCB")
                                        .setFallbackUri("forward:/fallback/login"))
                                .retry(config -> config
                                        .setRetries(3)
                                        .setStatuses(org.springframework.http.HttpStatus.INTERNAL_SERVER_ERROR)
                                        .setMethods(HttpMethod.POST)))
                        .uri("lb://LOGIN-SERVICE"))

                .route("login-auth", r -> r
                        .path("/login/authuser")
                        .and()
                        .method(HttpMethod.POST, HttpMethod.OPTIONS)
                        .filters(f -> f
                                .circuitBreaker(c -> c
                                        .setName("loginCB")
                                        .setFallbackUri("forward:/fallback/login"))
                                .retry(config -> config
                                        .setRetries(3)
                                        .setStatuses(org.springframework.http.HttpStatus.INTERNAL_SERVER_ERROR)
                                        .setMethods(HttpMethod.POST)))
                        .uri("lb://LOGIN-SERVICE"))

                .route("customer-create", r -> r
                        .path("/customer/createcustomer")
                        .and()
                        .method(HttpMethod.POST, HttpMethod.OPTIONS)
                        .filters(f -> f
                                .circuitBreaker(c -> c
                                        .setName("customerCB")
                                        .setFallbackUri("forward:/fallback/customer"))
                                .retry(config -> config
                                        .setRetries(3)
                                        .setStatuses(org.springframework.http.HttpStatus.INTERNAL_SERVER_ERROR)
                                        .setMethods(HttpMethod.POST)))
                        .uri("lb://USER-MANAGEMENT-SERVICE"))

                .route("customer-find", r -> r
                        .path("/customer/findcustomerbyid")
                        .and()
                        .method(HttpMethod.GET, HttpMethod.OPTIONS)
                        .filters(f -> f
                                .circuitBreaker(c -> c
                                        .setName("customerCB")
                                        .setFallbackUri("forward:/fallback/customer"))
                                .retry(config -> config
                                        .setRetries(3)
                                        .setStatuses(org.springframework.http.HttpStatus.INTERNAL_SERVER_ERROR)
                                        .setMethods(HttpMethod.GET)))
                        .uri("lb://USER-MANAGEMENT-SERVICE"))

                .route("order-create", r -> r
                        .path("/order/createorder")
                        .and()
                        .method(HttpMethod.POST, HttpMethod.OPTIONS)
                        .filters(f -> f
                                .circuitBreaker(c -> c
                                        .setName("orderCB")
                                        .setFallbackUri("forward:/fallback/order"))
                                .retry(config -> config
                                        .setRetries(3)
                                        .setStatuses(org.springframework.http.HttpStatus.INTERNAL_SERVER_ERROR)
                                        .setMethods(HttpMethod.POST)))
                        .uri("lb://ORDER-MANAGEMENT-SERVICE"))

                .route("order-update", r -> r
                        .path("/order/updateorderstatus")
                        .and()
                        .method(HttpMethod.PUT, HttpMethod.OPTIONS)
                        .filters(f -> f
                                .circuitBreaker(c -> c
                                        .setName("orderCB")
                                        .setFallbackUri("forward:/fallback/order"))
                                .retry(config -> config
                                        .setRetries(3)
                                        .setStatuses(org.springframework.http.HttpStatus.INTERNAL_SERVER_ERROR)
                                        .setMethods(HttpMethod.PUT)))
                        .uri("lb://ORDER-MANAGEMENT-SERVICE"))

                .route("order-find", r -> r
                        .path("/order/findorderbycustomerid")
                        .and()
                        .method(HttpMethod.GET, HttpMethod.OPTIONS)
                        .filters(f -> f
                                .circuitBreaker(c -> c
                                        .setName("orderCB")
                                        .setFallbackUri("forward:/fallback/order"))
                                .retry(config -> config
                                        .setRetries(3)
                                        .setStatuses(org.springframework.http.HttpStatus.INTERNAL_SERVER_ERROR)
                                        .setMethods(HttpMethod.GET)))
                        .uri("lb://ORDER-MANAGEMENT-SERVICE"))
                .build();
    }

    @Bean
    public Customizer<ReactiveResilience4JCircuitBreakerFactory> defaultCustomizer() {
        return factory -> factory.configureDefault(id -> new Resilience4JConfigBuilder(id)
                .circuitBreakerConfig(CircuitBreakerConfig.custom()
                        .slidingWindowSize(10)
                        .permittedNumberOfCallsInHalfOpenState(3)
                        .failureRateThreshold(50.0f)
                        .waitDurationInOpenState(Duration.ofSeconds(30))
                        .build())
                .timeLimiterConfig(TimeLimiterConfig.custom()
                        .timeoutDuration(Duration.ofSeconds(10))
                        .build())
                .build());
    }

    @Bean
    public CorsWebFilter corsWebFilter() {
        CorsConfiguration corsConfig = new CorsConfiguration();

        corsConfig.addAllowedOrigin("http://localhost:3000");

        corsConfig.addAllowedMethod("GET");
        corsConfig.addAllowedMethod("POST");
        corsConfig.addAllowedMethod("PUT");
        corsConfig.addAllowedMethod("DELETE");
        corsConfig.addAllowedMethod("OPTIONS");

        corsConfig.addAllowedHeader("*");
        corsConfig.setAllowCredentials(true);
        corsConfig.setMaxAge(3600L);

        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", corsConfig);

        return new CorsWebFilter(source);
    }
}