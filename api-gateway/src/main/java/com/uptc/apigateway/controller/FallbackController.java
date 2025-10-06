package com.uptc.apigateway.controller;

import org.springframework.web.bind.annotation.*;
import reactor.core.publisher.Mono;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/fallback")
@CrossOrigin(origins = {"http://localhost:3000", "http://frontend:3000"},
        methods = {RequestMethod.GET, RequestMethod.POST, RequestMethod.PUT, RequestMethod.DELETE, RequestMethod.OPTIONS})
public class FallbackController {

    @RequestMapping(value = "/login", method = {RequestMethod.GET, RequestMethod.POST, RequestMethod.OPTIONS})
    public Mono<ResponseEntity<Map<String, Object>>> loginFallback() {
        Map<String, Object> response = new HashMap<>();
        response.put("message", "Login service is temporarily unavailable. Please try again later.");
        response.put("status", "SERVICE_UNAVAILABLE");
        response.put("code", HttpStatus.SERVICE_UNAVAILABLE.value());
        response.put("userCreated", false);
        return Mono.just(ResponseEntity.status(HttpStatus.SERVICE_UNAVAILABLE).body(response));
    }

    @RequestMapping(value = "/customer", method = {RequestMethod.GET, RequestMethod.POST, RequestMethod.OPTIONS})
    public Mono<ResponseEntity<Map<String, Object>>> customerFallback() {
        Map<String, Object> response = new HashMap<>();
        response.put("message", "Customer service is temporarily unavailable. Please try again later.");
        response.put("status", "SERVICE_UNAVAILABLE");
        response.put("code", HttpStatus.SERVICE_UNAVAILABLE.value());
        response.put("createCustomerValid", false);
        return Mono.just(ResponseEntity.status(HttpStatus.SERVICE_UNAVAILABLE).body(response));
    }

    @RequestMapping(value = "/order", method = {RequestMethod.GET, RequestMethod.POST, RequestMethod.PUT, RequestMethod.OPTIONS})
    public Mono<ResponseEntity<Map<String, Object>>> orderFallback() {
        Map<String, Object> response = new HashMap<>();
        response.put("message", "Order service is temporarily unavailable. Please try again later.");
        response.put("status", "SERVICE_UNAVAILABLE");
        response.put("code", HttpStatus.SERVICE_UNAVAILABLE.value());
        response.put("orderCreated", false);
        response.put("orderStatusUpdated", false);
        return Mono.just(ResponseEntity.status(HttpStatus.SERVICE_UNAVAILABLE).body(response));
    }

    @GetMapping("/health")
    public Mono<ResponseEntity<Map<String, Object>>> health() {
        Map<String, Object> response = new HashMap<>();
        response.put("status", "UP");
        response.put("service", "API Gateway");
        response.put("timestamp", System.currentTimeMillis());
        return Mono.just(ResponseEntity.ok(response));
    }
}