package com.jyothish.OnlineFoodOrderingSystem.service;

import com.jyothish.OnlineFoodOrderingSystem.entities.*;
import com.jyothish.OnlineFoodOrderingSystem.repository.OrderRepository;
import com.jyothish.OnlineFoodOrderingSystem.repository.PaymentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class PaymentService {

    private final PaymentRepository paymentRepository;
    private final OrderRepository orderRepository;

    public Payment makePayment(Long orderId,
                               String paymentMethod,
                               double amount) {

        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found"));

        Payment payment = new Payment();
        payment.setOrder(order);
        payment.setAmount(amount);
        payment.setPaymentMethod(paymentMethod);
        payment.setPaymentStatus("SUCCESS");

        order.setPaymentStatus("PAID");
        orderRepository.save(order);

        return paymentRepository.save(payment);
    }
}
