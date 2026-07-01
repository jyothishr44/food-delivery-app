package com.jyothish.OnlineFoodOrderingSystem.controller;

import com.jyothish.OnlineFoodOrderingSystem.entities.Payment;
import com.jyothish.OnlineFoodOrderingSystem.service.PaymentService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/payments")
@RequiredArgsConstructor
public class PaymentController {

    private final PaymentService paymentService;

    @PostMapping("/pay/{orderId}")
    public ResponseEntity<Payment> makePayment(
            @PathVariable Long orderId,
            @RequestParam String paymentMethod,
            @RequestParam double amount) {

        return ResponseEntity.ok(
                paymentService.makePayment(
                        orderId,
                        paymentMethod,
                        amount
                )
        );
    }
}